// Reuse the gallery illustration for the repository cover.
import {readFileSync, writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source = readFileSync('docs/app.js','utf8');
const wave = runInNewContext(source.slice(source.indexOf('function art()'),source.indexOf('const link='))+';art()');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="380" viewBox="0 0 1200 380">
<rect width="1200" height="380" rx="22" fill="#f6f6f4"/>
<g font-family="Arial,sans-serif" fill="#171717">
<text x="66" y="92" font-size="22" fill="#394bd4">CocaDeveloper   /   v1.0.0</text>
<text x="60" y="207" font-size="108" font-weight="700" letter-spacing="-7">Foldline UI</text>
<text x="66" y="273" font-size="26" fill="#52545a">A design system for product interfaces.</text>
</g>
${wave.replace('<svg ','<svg x="650" y="20" width="500" height="350" ')}
</svg>`;
writeFileSync('guide/cover.svg',svg);
