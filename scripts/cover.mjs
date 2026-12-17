// Reuse the gallery illustration for the repository cover.
import { writeFileSync } from 'node:fs';
function art(){
  // A fan of folded blue sheets. Each cross section is a pair of cubic curves.
  let ribbons='';
  for(let i=0;i<=40;i++){
    const p=i/40, x=54+195*p, y=127+122*p, k=88*Math.sin(p*Math.PI);
    const fill=`hsl(${234+5*p},96%,${46+14*p}%)`;
    ribbons+=`<path d="M ${x} ${y}
      C ${x+85} ${y-2} ${x+97} ${y+166-k*.5} ${x+172} ${y+127-k}
      S ${x+256} ${y-118-k*.46} ${x+337} ${y-118-k*.46}
      L ${x+337} ${y-41-k*.46}
      C ${x+267} ${y-40-k*.46} ${x+256} ${y+160-k} ${x+176} ${y+191-k}
      S ${x+73} ${y+69} ${x} ${y+74} Z" fill="${fill}" stroke="#BBC7FF" stroke-width="1.05" stroke-linejoin="round"/>`;
  }
  return `<svg viewBox="-8 -38 660 507" aria-hidden="true"><g transform="rotate(-9 320 230)">${ribbons}</g></svg>`;
}
const wave = art();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="380" viewBox="0 0 1200 380">
<rect width="1200" height="380" rx="22" fill="#f6f6f4"/>
<g font-family="Arial,sans-serif" fill="#171717">
<text x="66" y="92" font-size="22" fill="#394bd4">CocaDeveloper   /   v1.1.0</text>
<text x="60" y="207" font-size="108" font-weight="700" letter-spacing="-7">Foldline UI</text>
<text x="66" y="273" font-size="26" fill="#52545a">A design system for product interfaces.</text>
</g>
${wave.replace('<svg ','<svg x="650" y="20" width="500" height="350" ')}
</svg>`;
writeFileSync('guide/cover.svg',svg);
