#!/usr/bin/env node
import { join } from 'node:path';
import { cliSkillCommand, investigationCommand, localStatus, migrationCommand, publicDescription, root, runCaptured, runInherited, version } from './native.mjs';

const help = `Regen Anything ${version}

Usage: regen <command> [arguments]

  inspect <command>        Investigate artifacts, binaries, applications, and runtime behavior
  migrate <command>        Plan, record, port, compare, benchmark, and gate Rust migrations
  cli-skill <harness> --output <path>
                           Generate canonical and packaged CLI skill instructions
  mcp                     Serve all native capabilities through one MCP connection
  capabilities [--json]   List the complete available native tool catalog
  doctor [--json]         Check the bundled implementation and current platform
  build-migration         Compile the bundled migration source with Cargo

Use "regen inspect --help" or "regen migrate --help" for component commands.
Node.js and Python are runtime prerequisites. Rust builds need the Rust toolchain.
Native analysis providers and target applications remain task-specific prerequisites.
`;

async function main([command, ...args]) {
  if (!command || ['help', '--help', '-h'].includes(command)) { process.stdout.write(help); return 0; }
  if (['--version', '-V'].includes(command)) { console.log(`Regen Anything ${version}`); return 0; }
  if (command === 'mcp') { const { runMcp } = await import('./mcp.mjs'); await runMcp(); return; }
  if (command === 'doctor') { console.log(JSON.stringify(localStatus(), null, args.includes('--json') ? 0 : 2)); return 0; }
  if (command === 'capabilities') {
    const { connectEngines, catalogFor } = await import('./mcp.mjs');
    const owned = await connectEngines();
    try {
      const tools = catalogFor(owned.engines);
      console.log(JSON.stringify({ name: 'Regen Anything', version, tools, failures: owned.failures }, null, args.includes('--json') ? 0 : 2));
      return owned.failures.length ? 1 : 0;
    } finally { await owned.close(); }
  }
  if (command === 'cli-skill') {
    const outputAt = args.indexOf('--output');
    const templateAt = args.indexOf('--template');
    return runInherited(cliSkillCommand(args[0], args[outputAt + 1] && outputAt >= 0 ? args[outputAt + 1] : undefined, templateAt >= 0 ? args[templateAt + 1] : undefined));
  }
  if (command === 'build-migration') return runInherited({ command: process.env.CARGO || 'cargo', args: ['build', '--release', '--locked', '--manifest-path', join(root, 'engine/migration/Cargo.toml')] });
  if (command === 'inspect' || command === 'migrate') {
    if (args.includes('--version') || args.includes('-V')) {
      const component = command === 'inspect' ? 'investigation' : 'migration';
      const { manifest } = await import('./native.mjs');
      console.log(`Regen ${component} ${manifest.components[component].version}`);
      return 0;
    }
    if (['setup', 'update', 'uninstall'].includes(args[0])) throw new Error('Manage Regen through its own installation and MCP registration. Bundled implementation management commands are not used to install or update another tool.');
    const invocation = command === 'inspect' ? investigationCommand(args) : migrationCommand(args);
    if (!args.length || args.includes('--help') || args.includes('-h')) {
      const result = await runCaptured(invocation);
      process.stdout.write(publicDescription(result.stdout));
      process.stderr.write(publicDescription(result.stderr));
      return result.code;
    }
    return runInherited(invocation);
  }
  throw new Error(`Unknown Regen command ${command}. Run "regen --help".`);
}

try { const code = await main(process.argv.slice(2)); if (code !== undefined) process.exitCode = code; }
catch (error) { console.error(`Regen: ${error.message}`); process.exitCode = 1; }
