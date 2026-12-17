// Each sample is local and deterministic, including its grain and mineral veins.
const materials=[
 ['White oak',[
   'repeating-radial-gradient(ellipse 18% 175% at 38% 4%,#96441112,transparent 4%,#ffedc83d 6%,transparent 12%)',
   'repeating-linear-gradient(92deg,#61341d1f,transparent 1px,#fff4c827 3px,transparent 6px)',
   'linear-gradient(91deg,#bc8c5b,#edcba0 23%,#cd9d6a 43%,#e4bf92 64%,#bf8e5d 69%,#ddb888)'
 ].join(',')],
 ['Cloud marble',[
   'linear-gradient(31deg,transparent 38%,#8b83803a 39%,#deded833 40%,transparent 45%)',
   'radial-gradient(ellipse 110% 141% at 109% -6%,transparent 60%,#c3b7a973 64%,#9a8e8085 65%,#e8e8e536 66%,transparent 69%)',
   'repeating-linear-gradient(118deg,transparent,#e9e8e3 14%,#cccac58c 16%,#a8a4a27d 16.5%,#ecece9 17%,transparent 30%)',
   'linear-gradient(125deg,#dedfdb,#fff 36%,#dddcd6 74%,#f8f8f6)'
 ].join(',')],
 ['Walnut',[
   'repeating-radial-gradient(ellipse 38% 140% at 80% 124%,#2b110d44,transparent 4%,#d6925242 5%,transparent 8%)',
   'repeating-linear-gradient(87deg,#25161322,#bc7f4752 1px,transparent 3px,#30150d33 5px,transparent 9px)',
   'linear-gradient(95deg,#422619,#98613e 29%,#552e20 49%,#633a25 65%,#885033 84%,#472b22)'
 ].join(',')],
 ['Basalt',[
   'radial-gradient(ellipse 1.1px .8px at 63% 44%,#e7e1d952,transparent) 0 0/7px 13px',
   'radial-gradient(ellipse 1px 2px at 18% 81%,#0008,transparent) 0 0/11px 9px',
   'radial-gradient(ellipse 2px 1px at 31% 18%,#e1dbd940,transparent) 0 0/13px 21px',
   'linear-gradient(147deg,#4d5050,#25292a 49%,#393d3c 67%,#202326)'
 ].join(',')]
];

function cabinets(count,wood,view='elevation'){
  const width=count*96, x=(610-width)/2, plan=view==='plan';
  const faces=Array.from({length:count},(_,i)=>{
    const grain=Array.from({length:26},(_,j)=>{
      const u=2+3.6*j,k=Math.sin(i*18+j)*1.6;
      return `<path d="M${u} 2q${k} 28 0 68t0 56" stroke="#281b0d" stroke-width="${j%3+1}" opacity="${.025+.048*(j%5)/5}" fill="none"/>`;
    }).join('');
    return `<g transform="translate(${x+i*96},${plan?104:121})">
      <rect x="1" y="1" width="94" height="${plan?94:127}" fill="${wood}"/>
      ${plan?`<path d="M3 3h90v90H3z" stroke="#423530" fill="#ffffff5e"/>
        <path d="M0 96v48m96-48v48" stroke="#443a35" stroke-width="2"/>
        <path d="M0 144a48 48 0 0 0 48-48a48 48 0 0 0 48 48" fill="none" stroke="#435567" stroke-dasharray="3 3"/>
        <text x="48" y="55" font-size="20" style="fill:#221e18">B24</text>`:
        `${grain}<rect width="94" height="127" x="1" y="1" fill="url(#cab-light)"/>
        <path d="M1 33h94M48 33v96" stroke="#322219" stroke-width="1.8"/>
        <path d="M2 35h93M50 35v92" stroke="#fff5db77" fill="none"/>
        <path d="M34 17h28M40 46v17m16-17v17" stroke="#2a2521" stroke-width="3.4" stroke-linecap="round"/>
        <text x="48" y="172">B24</text>`}
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 610 316" role="img" aria-label="${count} base cabinets, ${24*count} inches wide, ${plan?'top':'front'} view">
    <defs><linearGradient id="cab-light" x2="0" y2="1">
      <stop stop-color="#150c08" stop-opacity=".3"/><stop offset=".065" stop-color="#fff7dd" stop-opacity=".17"/>
      <stop offset=".7" stop-color="#361b10" stop-opacity=".05"/><stop offset="1" stop-color="#221305" stop-opacity=".17"/>
    </linearGradient></defs>
    <g fill="#283545" font-family="ui-monospace,monospace" font-size="19" text-anchor="middle">
      <path d="M${x} 91v-48m${width} 48v-48M${x} 53h${width}M${x-6} 59l12-12m${width-12} 12l12-12" stroke="#475969" stroke-width="1.4" fill="none"/>
      <text x="305" y="36" font-size="24" font-weight="600">${count*24}″</text>
      ${plan?`<path d="M10 103h590" stroke="#5e625f" stroke-width="5"/><text x="305" y="284" font-size="16">DOOR SWING</text>`:
        `<path d="M14 265h582" stroke="#6f7980"/>
        <rect x="${x+3}" y="249" width="${width-6}" height="16" fill="#42392f"/>
        <rect x="${x-4}" y="112" width="${width+8}" height="9" rx="1" fill="#fcfaf6" stroke="#706c67"/>
        <path d="M${x+width-75} 94q6 18 28 18t28-18z" fill="#644737"/>
        <path d="M${x+width-69} 85q4 9 22 9t22-9z" fill="#b3825d"/>`}
      <rect x="${x}" y="${plan?104:121}" width="${width}" height="${plan?96:129}" fill="#392b20"/>${faces}
    </g></svg>`;
}

// Loft adjacent vertical flutes along a curved profile, then shade each rib.
function vessel(color){
  const profile=(i)=>{
    const t=i/36,theta=(t-.5)*Math.PI;
    const f=Math.sin(theta),d=Math.cos(theta);
    const pt=(r,y,twist=0)=>`${(150+f*r+twist*d*d).toFixed(2)} ${(y+d*6).toFixed(2)}`;
    return [pt(40,30),pt(38,102,-22),pt(111,105,-21),pt(97,196,9),pt(93,223,15),pt(74,247,15),pt(58,251,8)];
  };
  const ribs=Array.from({length:36},(_,i)=>{
    const a=profile(i),b=profile(i+1);
    return `<path d="M${a[0]}C${a.slice(1).join(' ')}L${b[6]}C${b.slice(0,6).reverse().join(' ')}Z" fill="${color}" stroke="${color}" stroke-width=".8"/>
      <path d="M${a[0]}C${a.slice(1).join(' ')}" fill="none" stroke="#190f0f" opacity=".32" stroke-width="${i<3||i>32?1:2}"/>
      <path d="M${a[0]}C${a.slice(1).join(' ')}" fill="none" stroke="#ffebd5" opacity="${.12+.36*Math.sin(Math.PI*i/36)}" transform="translate(${Math.sin(Math.PI*i/36)*2.7},0)" stroke-width="1.8"/>`;
  }).join('');
  const l=profile(0),r=profile(36);
  return `<svg viewBox="0 0 300 286" role="img" aria-label="Fluted vase">
    <defs>
      <radialGradient id="vase-shadow"><stop stop-color="#291811" stop-opacity=".55"/><stop offset="1" stop-color="#30150b" stop-opacity="0"/></radialGradient>
      <radialGradient id="vase-light" cx=".31" cy=".41" r=".74"><stop stop-color="#fff4da" stop-opacity=".33"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".83" stop-color="#170d0a" stop-opacity=".51"/><stop offset="1" stop-color="#190c07" stop-opacity=".65"/></radialGradient>
    </defs>
    <ellipse cx="165" cy="254" rx="117" ry="17" fill="url(#vase-shadow)"/>
    ${ribs}
    <path d="M${l[0]}C${l.slice(1).join(' ')}Q150 263 ${r[6]}C${r.slice(0,6).reverse().join(' ')}Z" fill="url(#vase-light)"/>
    <ellipse cx="150" cy="30" rx="38" ry="6" fill="#2b1e18" stroke="${color}" stroke-width="5"/>
    <path d="M110 30a40 8 0 0 1 79 0" fill="none" stroke="#fff6df" opacity=".55" stroke-width="1.5"/>
  </svg>`;
}

function sheet(w,h){
  const nx=Math.floor(96/w),ny=Math.floor(48/h);
  return `<svg viewBox="0 0 480 240" role="img" aria-label="${nx*ny} panels of ${w} by ${h} inches on a 96 by 48 inch sheet">
    <defs><pattern id="sheet-remnant" patternUnits="userSpaceOnUse" width="8" height="8">
      <rect width="8" height="8" fill="#47766c"/><path d="M0 8L8 0" stroke="#b5d3bb"/>
    </pattern></defs>
    <rect width="480" height="240" fill="url(#sheet-remnant)"/>
    ${Array.from({length:nx*ny},(_,i)=>`<g transform="translate(${i%nx*w*5},${Math.floor(i/nx)*h*5})">
      <rect width="${w*5-1.5}" height="${h*5-1.5}" x=".75" y=".75" fill="${i%2?'#d4efdb':'#e7f6d7'}" stroke="#225a48"/>
      <path d="M6 15V6h9" fill="none" stroke="#65967b" stroke-width="1.5"/>
      <text x="${w*2.5}" y="${h*2.5+6}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="18" font-weight="600" fill="#234537">${String(i+1).padStart(2,'0')}</text></g>`).join('')}</svg>`;
}
