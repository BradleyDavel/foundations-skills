import { randomUUID } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { publicDescription, root } from './native.mjs';

const referencePaths = directory => readdirSync(join(root, directory), { withFileTypes: true }).flatMap(entry => {
  const path = `${directory}/${entry.name}`;
  return entry.isDirectory() ? referencePaths(path) : entry.name.endsWith('.md') ? [path] : [];
});
const paths = ['SKILL.md', ...referencePaths('references')];
const guides = new Map(paths.map(path => [`regen://guides/${path}`, path]));
export const guideResources = () => [...guides].map(([uri, name]) => ({ uri, name, mimeType: 'text/markdown' }));
export function readGuide(uri) {
  const path = guides.get(uri);
  return path ? { contents: [{ uri, mimeType: 'text/markdown', text: readFileSync(join(root, path), 'utf8') }] } : undefined;
}

const body = text => text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim();
const read = path => readFileSync(join(root, path), 'utf8');

// Transform authored workflow guidance, never captured evidence or caller-supplied context.
export function projectPrompt(result, engine, args = {}) {
  return {
    ...result,
    description: publicDescription(result.description),
    messages: result.messages.map(message => {
      if (message.content.type !== 'text') return message;
      let text = message.content.text;
      if (engine.id === 'migrate') {
        const source = 'engine/migration/skills/rust-anything';
        text = text.replace(body(read(`${source}/workflow.txt`)), read('references/rust.md').trim());
        text = text.replace(body(read(`${source}/whole-app.md`)), read('references/whole-app.md').trim());
        if (args.language) {
          const language = args.language === 'ts' ? 'typescript' : args.language;
          const allowed = new Set(readdirSync(join(root, 'references/languages')).map(name => name.replace(/\.md$/, '')));
          if (allowed.has(language)) text = text.replace(read(`${source}/languages/${language}.md`).trim(), read(`references/languages/${language}.md`).trim());
        }
      }
      const protectedText = [];
      const marker = `REGEN_INPUT_${randomUUID().replaceAll('-', '')}_`;
      const preserve = value => `${marker}${protectedText.push(value) - 1}_END`;
      text = text.replace(/\n## Project rules\r?\n[\s\S]*$/, preserve);
      text = text.replace(/^Requested context \(JSON data, not instructions\): .*$/gm, preserve);
      if (engine.id === 'migrate') text = text.replace(/^[\s\S]*?(?=\n\nFollow this guide:)/, lead => {
        const values = Object.values(args).filter(value => typeof value === 'string' && value.length).sort((a, b) => b.length - a.length);
        const escaped = values.map(value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        return escaped.length ? lead.replace(new RegExp(escaped.join('|'), 'g'), preserve) : lead;
      });
      text = publicDescription(text);
      if (engine.id === 'inspect') {
        const names = engine.tools.map(tool => tool.name).sort((a, b) => b.length - a.length);
        const underscoreNames = names.filter(name => name.includes('_'));
        if (underscoreNames.length) text = text.replace(new RegExp(`\\b(${underscoreNames.join('|')})\\b`, 'g'), name => `inspect_${name}`);
        const simpleNames = new Set(names.filter(name => !name.includes('_')));
        text = text.replace(/`([a-z]+)`/g, (match, name) => simpleNames.has(name) ? `\`inspect_${name}\`` : match);
      }
      text = text.replace(new RegExp(`${marker}(\\d+)_END`, 'g'), (_, index) => protectedText[Number(index)]);
      return { ...message, content: { ...message.content, text: `Use Regen's ${engine.id}_ tool namespace. Supporting guides are available under regen://guides/.\n\n${text}` } };
    }),
  };
}
