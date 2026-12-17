import { readFileSync, writeFileSync } from 'node:fs';

const read = file => readFileSync(new URL('../'+file, import.meta.url), 'utf8');
const tokens = JSON.parse(read('src/tokens.json'));
const declarations = (values, prefix='', unit='') => Object.entries(values)
  .map(([key,value]) => `  --fl-${prefix}${key}: ${value}${unit};`).join('\n');

const dims = ['space','radius','size','duration'].map(group =>
  declarations(tokens[group],group+'-',group==='duration'?'ms':'px'));
const type = Object.entries(tokens.type).map(([key,[size,height,tracking]]) =>
  declarations({size:size/16+'rem',height,tracking:tracking+'em'},key+'-'));

const sheet = `/* Foldline UI | CocaDeveloper. Generated from src/. */
:root {
${[...dims,...type].join('\n')}
}
:root,[data-fl-theme="light"] {
  color-scheme: light;
${declarations(tokens.themes.light)}
}
[data-fl-theme="dark"] {
  color-scheme: dark;
${declarations(tokens.themes.dark)}
}
${read('src/components.css')}`;
writeFileSync(new URL('../docs/foldline.css',import.meta.url),sheet);
writeFileSync(new URL('../docs/tokens.js',import.meta.url),'window.FoldlineTokens = '+JSON.stringify(tokens,null,2)+';\n');
