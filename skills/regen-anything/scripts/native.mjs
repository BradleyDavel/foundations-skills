import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const manifest = JSON.parse(readFileSync(join(root, 'engine/components.json'), 'utf8'));
export const version = manifest.version;

export function investigationCommand(args = []) {
  return { command: process.execPath, args: [join(root, 'engine/investigation', manifest.components.investigation.entry), ...args] };
}

export function migrationCommand(args = []) {
  const component = manifest.components.migration;
  const platform = `${process.platform}-${process.arch}`;
  const build = component.platforms[platform];
  const compiled = join(root, 'engine/migration/target/release', process.platform === 'win32' ? 'rust-anything.exe' : 'rust-anything');
  const localBuild = existsSync(compiled);
  const executable = localBuild ? compiled : build ? join(root, 'engine/migration', build.binary) : compiled;
  if (!existsSync(executable)) throw new Error(`Regen's migration engine is not built for ${platform}. Run "regen build-migration" with the Rust toolchain installed.`);
  if (build && !localBuild) {
    const actual = createHash('sha256').update(readFileSync(executable)).digest('hex');
    if (actual !== build.sha256) throw new Error('The bundled Regen migration binary does not match its recorded SHA-256. Restore the bundled binary or rebuild from source.');
  }
  return { command: executable, args };
}

export function pythonCommand(args = []) {
  return { command: process.env.REGEN_PYTHON || 'python', args };
}

export function cliSkillCommand(harness, output, template) {
  if (!harness || !output) throw new Error('Usage: regen cli-skill <harness> --output <canonical-SKILL.md>');
  return pythonCommand([join(root, 'scripts/skill_generator.py'), resolve(harness), '--output', resolve(output), ...(template ? ['--template', resolve(template)] : [])]);
}

export function runInherited({ command, args }, options = {}) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(command, args, { stdio: 'inherit', windowsHide: true, ...options });
    const interrupt = () => child.kill('SIGINT');
    const terminate = () => child.kill('SIGTERM');
    process.on('SIGINT', interrupt);
    process.on('SIGTERM', terminate);
    const release = () => { process.off('SIGINT', interrupt); process.off('SIGTERM', terminate); };
    child.once('error', error => { release(); reject(error); });
    child.once('exit', (code, signal) => { release(); resolvePromise(code ?? (signal === 'SIGINT' ? 130 : 1)); });
  });
}

export function runCaptured({ command, args }, { signal } = {}) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true, signal });
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8').on('data', chunk => { stdout += chunk; });
    child.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk; });
    child.once('error', reject);
    child.once('exit', (code, exitSignal) => resolvePromise({ code: code ?? (exitSignal ? 1 : 0), stdout, stderr }));
  });
}

export function publicDescription(text = '') {
  return text.replace(/\brust-anything\b/g, 'regen migrate').replace(/\bcli-anything\b/g, 'Regen CLI').replace(/\bREA\b/g, 'Regen').replace(/\brea(?=\s|`|$)/g, 'regen inspect');
}

export function localStatus() {
  let migration;
  try { migration = { available: true, executable: migrationCommand().command }; }
  catch (error) { migration = { available: false, error: error.message }; }
  const investigation = investigationCommand();
  return {
    name: 'Regen Anything', version, platform: `${process.platform}-${process.arch}`,
    root, investigation: { available: existsSync(investigation.args[0]) && existsSync(join(root, 'engine/investigation/node_modules')), entry: investigation.args[0] },
    migration, cli: { available: existsSync(join(root, 'scripts/skill_generator.py')), python: pythonCommand().command },
    source: { investigation: 'engine/investigation/src', migration: 'engine/migration/src' },
  };
}
