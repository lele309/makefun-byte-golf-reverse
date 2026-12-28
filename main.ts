import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync('/input')) {
  const value = readFileSync('/input/' + file, 'utf8');
  const result = value.split('\n').map((line) => Array.from(line).reverse().join('')).join('\n');
  writeFileSync('/output/' + file.slice(0, -3) + '.out', value && !value.endsWith('\n') ? result + '\n' : result);
}
