// Builds the Devin / Windsurf Cascade workspace rules (.devin/rules/*.md) from .cursorrules,
// the single source of truth for the conventions. Run `pnpm rules:devin` after editing .cursorrules.
// Split by headings so each file stays under the 12 000 character limit of a workspace rule.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, '.devin/rules');
const LIMIT = 12000;
const NOTICE = '<!-- Generated from .cursorrules by `pnpm rules:devin`, do not edit -->\n\n';

const lines = readFileSync(join(root, '.cursorrules'), 'utf8').split('\n');
const at = (start) => {
  const index = lines.findIndex((line) => line.startsWith(start));
  if (index === -1) throw new Error(`.cursorrules: heading not found: ${start}`);
  return index;
};
const slice = (from, to) => lines.slice(from, to).join('\n').trim();

const piecesStart = at('Pour le javascript');
const eventsStart = at('### Events');
const starterStart = at('## Méthodes ajoutées');

const rules = [
  {
    file: 'project.md',
    front: 'trigger: always_on',
    body: slice(0, piecesStart),
  },
  {
    file: 'pieces-conventions.md',
    front: 'trigger: glob\nglobs: resources/js/**',
    body: slice(starterStart),
  },
  {
    file: 'piecesjs-api.md',
    front: 'trigger: glob\nglobs: resources/js/**',
    body: slice(piecesStart, eventsStart),
  },
  {
    file: 'piecesjs-events.md',
    front: 'trigger: glob\nglobs: resources/js/**',
    body: `# Piecesjs (suite)\n\n${slice(eventsStart, starterStart)}`,
  },
];

mkdirSync(outDir, { recursive: true });
for (const { file, front, body } of rules) {
  const content = `---\n${front}\n---\n\n${NOTICE}${body}\n`;
  if (content.length > LIMIT) {
    throw new Error(`${file}: ${content.length} characters (limit ${LIMIT}), split .cursorrules further`);
  }
  writeFileSync(join(outDir, file), content);
  console.log(`${file}: ${content.length} characters`);
}
