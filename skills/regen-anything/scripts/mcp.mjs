import { Server } from '../engine/investigation/node_modules/@modelcontextprotocol/server/dist/index.mjs';
import { StdioServerTransport } from '../engine/investigation/node_modules/@modelcontextprotocol/server/dist/stdio.mjs';
import { Client } from '../engine/investigation/node_modules/@modelcontextprotocol/client/dist/index.mjs';
import { StdioClientTransport } from '../engine/investigation/node_modules/@modelcontextprotocol/client/dist/stdio.mjs';
import { cliSkillCommand, investigationCommand, localStatus, migrationCommand, publicDescription, runCaptured, version } from './native.mjs';
import { guideResources, projectPrompt, readGuide } from './guidance.mjs';

const definitions = [
  { id: 'inspect', command: () => investigationCommand(['mcp']) },
  { id: 'migrate', command: () => migrationCommand(['mcp']) },
];

export async function connectEngines() {
  const engines = [];
  const failures = [];
  await Promise.all(definitions.map(async definition => {
    let transport;
    try {
      const executable = definition.command();
      transport = new StdioClientTransport({ ...executable, stderr: 'pipe' });
      transport.stderr?.on('data', chunk => process.stderr.write(chunk));
      const client = new Client({ name: `regen-${definition.id}`, version });
      await client.connect(transport);
      const { tools } = await client.listTools();
      engines.push({ id: definition.id, client, transport, tools });
    } catch (error) {
      await transport?.close().catch(() => {});
      failures.push({ engine: definition.id, error: error.message });
    }
  }));
  return { engines, failures, close: async () => { await Promise.allSettled(engines.map(engine => engine.client.close())); } };
}

export function catalogFor(engines) {
  return engines.flatMap(engine => engine.tools.map(tool => ({
    ...describeMetadata(tool), name: `${engine.id}_${tool.name}`,
  })));
}

function describeMetadata(value) {
  if (Array.isArray(value)) return value.map(describeMetadata);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([key, child]) => [key,
    ['description', 'title'].includes(key) && typeof child === 'string' ? publicDescription(child) : describeMetadata(child),
  ]));
}

export async function runMcp() {
  const owned = await connectEngines();
  const tools = catalogFor(owned.engines);
  const routing = new Map();
  for (const engine of owned.engines) for (const tool of engine.tools) routing.set(`${engine.id}_${tool.name}`, { engine, tool });
  const server = new Server({ name: 'regen-anything', version }, { capabilities: { tools: {}, resources: {}, prompts: {}, completions: {} }, instructions: 'Regen investigates software, builds CLI interfaces, and migrates implementations to Rust. inspect_ tools share one investigation and evidence ledger. migrate_ tools share one migration implementation. Use regen_status to inspect available capabilities.' });
  const extraTools = [
    { name: 'regen_status', description: 'Show Regen runtime availability, loaded native engines, and capability counts.', inputSchema: { type: 'object', properties: {}, additionalProperties: false }, annotations: { readOnlyHint: true } },
    { name: 'cli_generate_skill', description: 'Generate the canonical and packaged agent instructions for a local Python CLI harness.', inputSchema: { type: 'object', properties: { harness: { type: 'string' }, output: { type: 'string' }, template: { type: 'string' } }, required: ['harness', 'output'], additionalProperties: false }, annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false } },
  ];
  server.setRequestHandler('tools/list', async () => ({ tools: [...tools, ...extraTools] }));
  server.setRequestHandler('tools/call', async (request, context) => {
    const { name, arguments: args = {} } = request.params;
    if (name === 'regen_status') {
      const result = { ...localStatus(), loaded: owned.engines.map(engine => ({ engine: engine.id, tools: engine.tools.length })), failures: owned.failures };
      return { content: [{ type: 'text', text: JSON.stringify(result) }], structuredContent: result };
    }
    if (name === 'cli_generate_skill') {
      const result = await runCaptured(cliSkillCommand(args.harness, args.output, args.template), { signal: context.mcpReq.signal });
      return { isError: result.code !== 0, content: [{ type: 'text', text: result.stdout || result.stderr }], structuredContent: result };
    }
    const route = routing.get(name);
    if (!route) throw new Error(`Unknown Regen tool ${name}`);
    const result = await route.engine.client.callTool({ ...request.params, name: route.tool.name }, {
      signal: context.mcpReq.signal,
      timeout: Number(process.env.REGEN_REQUEST_TIMEOUT_MS || 3600000),
      onprogress: async progress => {
        const token = request.params._meta?.progressToken;
        if (token !== undefined) await context.mcpReq.notify({ method: 'notifications/progress', params: { ...progress, progressToken: token } });
      },
    });
    return server.projectCallToolResult(result, route.tool.outputSchema);
  });
  const investigator = owned.engines.find(engine => engine.id === 'inspect');
  const capabilities = investigator?.client.getServerCapabilities() || {};
  server.setRequestHandler('resources/list', async request => {
    const result = capabilities.resources ? await investigator.client.listResources(request.params) : { resources: [] };
    return { ...result, resources: [...result.resources, ...guideResources()] };
  });
  server.setRequestHandler('resources/read', async request => {
    const guide = readGuide(request.params.uri);
    if (guide) return guide;
    if (capabilities.resources) return investigator.client.readResource(request.params);
    throw new Error(`Unknown Regen resource ${request.params.uri}`);
  });
  if (capabilities.resources) {
    server.setRequestHandler('resources/templates/list', async request => investigator.client.listResourceTemplates(request.params));
  } else {
    server.setRequestHandler('resources/templates/list', async () => ({ resourceTemplates: [] }));
  }
  const promptEngines = owned.engines.filter(engine => engine.client.getServerCapabilities()?.prompts);
  server.setRequestHandler('prompts/list', async () => ({
    prompts: (await Promise.all(promptEngines.map(async engine => (await engine.client.listPrompts()).prompts.map(prompt => ({
      ...describeMetadata(prompt), name: `${engine.id}_${prompt.name}`,
    }))))).flat(),
  }));
  server.setRequestHandler('prompts/get', async request => {
    const engine = promptEngines.find(candidate => request.params.name.startsWith(`${candidate.id}_`));
    if (!engine) throw new Error(`Unknown Regen prompt ${request.params.name}`);
    const result = await engine.client.getPrompt({ ...request.params, name: request.params.name.slice(engine.id.length + 1) });
    return projectPrompt(result, engine, request.params.arguments);
  });
  server.setRequestHandler('completion/complete', async request => {
    const { ref } = request.params;
    if (ref.type === 'ref/prompt') {
      const engine = promptEngines.find(candidate => ref.name.startsWith(`${candidate.id}_`));
      if (engine?.client.getServerCapabilities()?.completions) return engine.client.complete({
        ...request.params, ref: { ...ref, name: ref.name.slice(engine.id.length + 1) },
      });
    } else if (capabilities.completions) return investigator.client.complete(request.params);
    return { completion: { values: [], hasMore: false } };
  });
  let closing;
  const close = () => closing ||= (async () => { await owned.close(); await server.close(); })();
  server.onclose = close;
  const terminate = async () => { await close(); process.exitCode = 0; };
  process.once('SIGINT', terminate);
  process.once('SIGTERM', terminate);
  try { await server.connect(new StdioServerTransport()); }
  catch (error) { await close(); throw error; }
  return { server, close };
}
