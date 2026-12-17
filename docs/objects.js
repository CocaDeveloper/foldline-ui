// Local illustrations use the same dimensions and state as the demo controls.
const materials=[
 ['White oak','repeating-linear-gradient(94deg,#c49c71,#debd93 2%,#d3ad80 3%,#d3af86 7%)'],
 ['Cloud marble','repeating-linear-gradient(125deg,#e8e6de,#cac7c3 7%,#b0a9a1 7.5%,#e5e2db 8%,#f6f5f0 22%)'],
 ['Walnut','repeating-linear-gradient(85deg,#553a29,#865b41 3%,#674b38 5%,#61402d 6%)'],
 ['Basalt','radial-gradient(#96958b 0.8px,transparent 1px) 0 0/6px 6px,#494747']
];
function cabinets(count,wood){
  const width=count*96, x=(610-width)/2;
  return `<svg viewBox="0 0 610 322" role="img" aria-label="${count} base cabinets, ${24*count} inches wide, front view">
    <path d="M20 265h570M${x} 84v-42m${width} 42v-42M${x} 51h${width}M${x-5} 56l10-10m${width-10} 10l10-10" stroke="#526070" fill="none"/>
    <g font-family="monospace" font-size="18" text-anchor="middle" fill="#324051"><text x="305" y="35">${count*24}″</text>
    <rect x="${x+3}" y="250" width="${width-6}" height="15" fill="#44372c"/>
    <rect x="${x-5}" y="112" width="${width+10}" height="9" fill="#fcfaf6" stroke="#706c67"/>
    <path d="M275 112V83q0-24 23-24t23 24v2M285 112V96h12" fill="none" stroke="#343536" stroke-width="5"/>
    ${Array.from({length:count},(_,i)=>`<g transform="translate(${x+i*96},121)">
      <rect width="96" height="129" fill="${wood}" stroke="#493828"/>
      ${Array.from({length:19},(_,j)=>`<path d="M${3+j*5} 1v127" stroke="#362716" opacity="${.03+(j*5%7)/70}" stroke-width="2"/>`).join('')}
      <path d="M0 32h96M48 32v97" stroke="#3c3026" fill="none"/>
      <path d="M33 15h30M40 45v18m16-18v18" stroke="#2f2c28" stroke-width="3"/>
      <text x="48" y="172">B24</text></g>`).join('')}</g></svg>`;
}
function vessel(color){
  return `<svg viewBox="0 0 300 286" role="img" aria-label="Fluted vase">
    <ellipse cx="150" cy="255" rx="97" ry="12" fill="#492b23" opacity=".12"/>
    ${Array.from({length:47},(_,i)=>{
      const p=i/46, z=Math.sin((p-.5)*Math.PI);
      const s=150+z*45, y=37+Math.cos((p-.5)*Math.PI)*8;
      const path=`M${s} ${y} C${s-16} 104 ${150+z*124} 125 ${150+z*95} 212 Q${150+z*87} 246 ${150+z*65} ${248+12*Math.cos((p-.5)*Math.PI)}`;
      return `<path d="${path}" stroke="${color}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="${path}" stroke="black" stroke-width="10" opacity="${.05+.36*p}" fill="none"/><path d="${path}" stroke="#fff" opacity="${.45*Math.sin(p*Math.PI)**.5}" stroke-width="3" fill="none"/>`;
    }).join('')}
    <ellipse cx="150" cy="37" rx="46" ry="7" fill="#342620" stroke="${color}" stroke-width="6"/></svg>`;
}
function sheet(w,h){
  const nx=Math.floor(96/w),ny=Math.floor(48/h);
  return `<svg viewBox="0 0 480 240" role="img" aria-label="${nx*ny} panels on a 96 by 48 inch sheet">
    <rect width="480" height="240" fill="#85aa97"/>
    ${Array.from({length:nx*ny},(_,i)=>`<g transform="translate(${i%nx*w*5},${Math.floor(i/nx)*h*5})">
      <rect width="${w*5-2}" height="${h*5-2}" x="1" y="1" fill="${i%2?'#caeeda':'#d9f4c8'}" stroke="#1d5945"/>
      <text x="${w*2.5}" y="${h*2.5+5}" text-anchor="middle" font-size="14" font-family="monospace" fill="#275140">${i+1}</text></g>`).join('')}</svg>`;
}
