import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { Client } from '../engine/investigation/node_modules/@modelcontextprotocol/client/dist/index.mjs';
import { StdioClientTransport } from '../engine/investigation/node_modules/@modelcontextprotocol/client/dist/stdio.mjs';
import { catalogFor, connectEngines } from '../scripts/mcp.mjs';
import { localStatus, root, runCaptured } from '../scripts/native.mjs';

test('all native implementations are inside the Regen folder', () => {
  const status = localStatus();
  assert.equal(status.investigation.available, true);
  assert.equal(status.migration.available, true);
  assert(status.investigation.entry.startsWith(root));
  assert(status.migration.executable.startsWith(root));
  assert(!JSON.stringify(status).includes('.codex\\tools\\anything'));
});

test('the combined catalog preserves every native tool and its schema', async () => {
  const owned = await connectEngines();
  try {
    assert.deepEqual(owned.failures, []);
    const combined = catalogFor(owned.engines);
    assert.equal(combined.length, owned.engines.reduce((count, engine) => count + engine.tools.length, 0));
    assert.equal(new Set(combined.map(tool => tool.name)).size, combined.length);
    for (const engine of owned.engines) {
      for (const original of engine.tools) {
        const exposed = combined.find(tool => tool.name === `${engine.id}_${original.name}`);
        assert(exposed);
        const shape = schema => schema === undefined ? undefined : JSON.parse(JSON.stringify(schema, (key, value) => ['description', 'title'].includes(key) ? undefined : value));
        assert.deepEqual(shape(exposed.inputSchema), shape(original.inputSchema));
        assert.deepEqual(shape(exposed.outputSchema), shape(original.outputSchema));
        assert.deepEqual(exposed.annotations, original.annotations);
      }
    }
  } finally { await owned.close(); }
});

test('Regen MCP investigates, retains evidence, plans migration, and generates CLI instructions', { timeout: 120000 }, async () => {
  const work = await mkdtemp(join(tmpdir(), 'regen-native-test-'));
  const app = join(work, 'application');
  await mkdir(app);
  await writeFile(join(app, 'package.json'), JSON.stringify({ name: 'native-fixture', version: '1.0.0', type: 'module', main: 'index.js' }));
  await writeFile(join(app, 'index.js'), 'export function total(items) { return items.reduce((sum, value) => sum + value, 0); }\n');
  const env = { ...process.env };
  delete env.NODE_PATH;
  const transport = new StdioClientTransport({ command: process.execPath, args: [join(root, 'scripts/regen.mjs'), 'mcp'], env, stderr: 'pipe' });
  let stderr = '';
  transport.stderr?.on('data', chunk => { stderr += chunk; });
  const client = new Client({ name: 'regen-integration-test', version: '1.0.0' });
  try {
    await client.connect(transport);
    const catalog = await client.listTools();
    assert.equal(catalog.tools.length, 325);
    const call = async (name, args) => {
      const result = await client.callTool({ name, arguments: args }, { timeout: 90000 });
      assert.notEqual(result.isError, true, JSON.stringify(result));
      return result;
    };
    const status = await call('regen_status', {});
    assert.equal(status.structuredContent.failures.length, 0);
    const analysis = await call('inspect_analyze_javascript_application', { input_path: app, detail: 'summary' });
    assert(analysis.structuredContent || analysis.content.length);
    const evidence = await call('inspect_get_evidence_bundle', { detail: 'summary' });
    assert(JSON.stringify(evidence).includes('ev_'));
    const plan = await call('migrate_analyze', { root: app, lang: 'ts' });
    assert(JSON.stringify(plan).includes('total') || JSON.stringify(plan).includes('units'));
    const project = join(work, 'Project With Spaces');
    const harness = join(project, 'agent-harness');
    const pkg = join(harness, 'regen_cli', 'fixture');
    await mkdir(pkg, { recursive: true });
    await writeFile(join(pkg, '__init__.py'), '');
    await writeFile(join(pkg, 'README.md'), '# Fixture\n\nInspect "quoted" fixture data.\n');
    await writeFile(join(pkg, 'fixture_cli.py'), 'import click\n\n@click.group()\ndef cli():\n    pass\n\n@cli.command()\ndef inspect():\n    """Inspect data."""\n');
    const output = join(project, 'skills/regen-cli-fixture/SKILL.md');
    await call('cli_generate_skill', { harness, output });
    assert.equal(await readFile(output, 'utf8'), await readFile(join(pkg, 'skills/SKILL.md'), 'utf8'));
    const generated = await readFile(output, 'utf8');
    assert(generated.includes('regen-cli-'));
    assert(!generated.includes('project new'));
    assert(!generated.includes('50 levels'));
    const resources = await client.listResources();
    assert(resources.resources.some(resource => resource.uri === 'regen://guides/SKILL.md'));
    const languageGuide = await client.readResource({ uri: 'regen://guides/references/languages/python.md' });
    assert(languageGuide.contents[0].text.includes('Floor division'));
    const prompts = await client.listPrompts();
    assert.equal(prompts.prompts.length, 8);
    const inspectionPrompt = await client.getPrompt({ name: 'inspect_investigate_feature', arguments: { feature: 'open_binary in REA fixture' } });
    const investigationText = JSON.stringify(inspectionPrompt);
    assert(investigationText.includes('inspect_analyze_javascript_application'));
    assert(investigationText.includes('open_binary in REA fixture'));
    assert(!investigationText.includes('Use REA tools'));
    const migrationPrompt = await client.getPrompt({ name: 'migrate_port_unit', arguments: { path: app, language: 'python' } });
    assert(JSON.stringify(migrationPrompt).includes('Floor division'));
    assert(!JSON.stringify(migrationPrompt).includes('cargo install rust-anything'));
    const appPrompt = await client.getPrompt({ name: 'migrate_port_whole_app', arguments: { path: app } });
    assert(JSON.stringify(appPrompt).includes('Replace an application with a standalone Rust build'));
    assert(!JSON.stringify(appPrompt).includes('github.com/erkamyaman'));
    const completion = await client.complete({ ref: { type: 'ref/prompt', name: 'inspect_investigate_feature' }, argument: { name: 'procedure', value: '' } });
    assert(Array.isArray(completion.completion.values));
  } finally {
    await client.close();
  }
  assert(!stderr.includes('Cannot find module'), stderr);
});

test('the native CLI preserves JSON output and a failure status', async () => {
  const doctor = await runCaptured({ command: process.execPath, args: [join(root, 'scripts/regen.mjs'), 'doctor', '--json'] });
  assert.equal(doctor.code, 0);
  assert.equal(JSON.parse(doctor.stdout).name, 'Regen Anything');
  const help = await runCaptured({ command: process.execPath, args: [join(root, 'scripts/regen.mjs'), 'migrate', 'analyze', '--help'] });
  assert.equal(help.code, 0);
  assert(help.stdout.includes('regen migrate'));
  assert(!help.stdout.includes('rust-anything'));
  const failed = await runCaptured({ command: process.execPath, args: [join(root, 'scripts/regen.mjs'), 'not-a-command'] });
  assert.notEqual(failed.code, 0);
  assert(failed.stderr.includes('Unknown Regen command'));
});
