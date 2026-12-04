import { readFileSync, writeFileSync } from 'node:fs';

for (const file of ['zenstack/models.ts', 'zenstack/input.ts']) {
  const source = readFileSync(file, 'utf8');
  const fixed = source.replace(/(from\s+"\.\/[^"]+)\.js"/g, '$1"');
  if (fixed !== source) writeFileSync(file, fixed);
}
