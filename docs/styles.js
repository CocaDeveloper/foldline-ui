// Compare treatments with identical content, controls and data.
const directions=[
  ['Quiet minimal','A neutral surface and a single dark action leave the photo in charge. Use for booking and checkout.','trail','#e7e8e4','#ffffff','#20211f','#171815','#ffffff',24,'system-ui, sans-serif','0 12px 34px #24262c14','none',28,'column'],
  ['Editorial','A horizontal crop and serif headline echo a magazine spread. Use for portfolios and material collections.','showroom','#ded6c9','#faf6eb','#302820','#553f2b','#fffdf7',2,'Georgia, serif','none','1px solid #b4a68e',32,'row'],
  ['Swiss grid','Align labels to the same edge, increase type contrast and use one signal color. Use for schedules and exhibitions.','estimate','#d0d2d4','#fcfcfa','#121212','#d32913','#ffffff',0,'Arial, sans-serif','none','2px solid #151515',20,'row-reverse'],
  ['Dark glass','Use a translucent surface with a dark backing and clear boundaries. Use for media or a game overlay.','film','#202638','#10141ce6','#f6fcff','#d5eeff','#14273c',28,'system-ui, sans-serif','0 22px 42px #05070d50','1px solid #ffffff50',24,'column'],
  ['Soft color','Group nearby elements on a tinted surface. Use for personal dashboards and service appointments.','service','#cfc5f3','#f7f4ff','#352357','#5836a9','#ffffff',36,'system-ui, sans-serif','0 18px 50px #432c7120','none',30,'row'],
  ['Neo-brutalist','A hard shadow, heavy edges and vivid color give a short message impact. Use for a small store or launch.','print','#f6bfc5','#fff8dd','#191817','#f6cc33','#171717',12,'Arial, sans-serif','7px 7px 0 #191817','3px solid #191817',20,'column']
];

const stylesList=directions.map(([name,note,example,bg,panel,ink,action,on,radius,font,shadow,border,pad],i)=>{
  const [muted,wash,line,accent]=[
    ['#555653','#f3f4f1','#d9dad6','#222a26'],
    ['#685643','#eee5d5','#cfc0a8','#794725'],
    ['#4a4a4a','#efefed','#171717','#c32712'],
    ['#bfcddb','#ffffff10','#ffffff38','#a5e7fe'],
    ['#69567e','#ece4fd','#d8c9f0','#6b3dbe'],
    ['#484032','#fff5b1','#191817','#702a88']
  ][i];
  const slug=name.toLowerCase().replaceAll(' ','-');
  return {name,note,example,slug,bg,panel,ink,action,on,radius,font,shadow,border,pad,muted,wash,line,accent};
});
const displayFaces={
  'quiet-minimal':'Manrope',editorial:'Fraunces','swiss-grid':'Space Grotesk',
  'dark-glass':'Manrope','soft-color':'Manrope','neo-brutalist':'Space Grotesk'
};
const preferred={
  showroom:'editorial',overview:'soft-color',trail:'quiet-minimal',kitchen:'quiet-minimal',
  film:'dark-glass',projects:'quiet-minimal',realm:'dark-glass',estimate:'swiss-grid',
  print:'neo-brutalist',cutting:'swiss-grid',service:'soft-color',server:'dark-glass',
  kiosk:'editorial',checkout:'quiet-minimal',account:'soft-color'
};

// Only the active recipe is emitted. The selector is scoped to the sample.
const refinements={
  'quiet-minimal':`
.frame .screen h2 { font-weight: 550; letter-spacing: -.055em; }
.frame .screen .fl-input { border-color: #878984; background: #fcfcfb; }
.frame :is(.item, .fl-details) { padding-block: 21px; }
.frame .workbench { background: #f3f4f1; }
.frame .receipt { background: #f4f4f1; }
.frame .screen .fl-btn { padding-inline: 22px; }
.frame .screen .fl-badge { border-radius: 24px; }`,
  editorial:`
.frame .screen :is(h2,h3,.number,#total,#measure) { font-family: Fraunces,Georgia,serif; font-weight: 400; letter-spacing: -.04em; }
.frame .screen .fl-field, .frame legend { text-transform: uppercase; font: 600 .75rem/1.5 system-ui; letter-spacing: .12em; }
.frame .screen .fl-input { text-transform: none; font: 400 1rem/1.4 system-ui; border-width: 0 0 1px; padding-inline: 2px; }
.frame .screen .fl-btn { letter-spacing: .04em; font-weight: 500; }
.frame .screen .fl-badge { border-radius: 0; }
.frame .workbench { background-color: #eae2d4; }
.frame .clay { background: #e7d4bb; }
.frame :is(.chapters button,.item) { font-family: Fraunces,Georgia,serif; font-size: 1.15rem; }
.frame .interior, .frame .cinema { min-height: clamp(260px,40cqw,465px); }
.frame .screen.demo-trail { width: min(100%, 900px); }
@container viewport (min-width: 750px) {
  .frame:not(.mobile) .screen.demo-trail { grid-template-columns: 1.1fr 1fr; }
  .frame:not(.mobile) .travel-hero img { height: 100%; aspect-ratio: auto; }
  .frame:not(.mobile) .screen.demo-showroom { grid-template-columns: 1.15fr 1fr; }
  .frame .demo-showroom .materials { grid-template-columns: 1fr 1fr; }
  .frame:not(.mobile) .demo-showroom .interior h2 { font-size: 6cqw; }
}`,
  'swiss-grid':`
.frame .screen :is(h2,h3) { text-transform: uppercase; font-weight: 800; line-height: .99; letter-spacing: -.05em; }
.frame .screen h2::before { content: ""; display: block; height: 5px; background: #d32913; width: 40px; margin-bottom: 14px; }
.frame .screen .fl-btn { font-family: Arial,sans-serif; font-weight: 700; }
.frame .screen :is(.fl-input,.fl-card,.fl-details,.materials button,.chapters button) { border-color: #171717; }
.frame .screen .fl-badge { border-radius: 0; }
.frame .screen .fl-field { font: 700 .875rem/1.35 Arial,sans-serif; }
.frame .screen :is(.receipt,#measure) { border-top: 2px solid #111; padding-top: 16px; }
.frame .workbench { background: linear-gradient(#0001 1px,transparent 1px),linear-gradient(90deg,#0001 1px,transparent 1px),#eee; background-size: 24px 24px; }
.frame .clay { background: #e2e1dd; }
.frame .cutmat { background: #242424; }
.frame .screen.demo-trail { width: min(100%, 910px); }
@container viewport (min-width: 750px) {
  .frame:not(.mobile) .screen.demo-trail { grid-template-columns: 1fr 1fr; }
  .frame:not(.mobile) .travel-hero { order: 1; }
  .frame:not(.mobile) .travel-hero img { height: 100%; aspect-ratio: auto; }
  .frame:not(.mobile) .paired { grid-template-columns: 1fr 1.45fr; }
  .frame:not(.mobile) #drawing { order: 1; border-left: 2px solid #171717; }
}`,
  'dark-glass':`
.frame { background: radial-gradient(ellipse at 16% 8%,#286d72,transparent 54%),radial-gradient(ellipse at 88% 92%,#645087,transparent 65%),#131e35; }
.frame .screen { backdrop-filter: blur(24px); }
.frame .screen :is(.fl-card,.fl-input,.chapters button:not([aria-pressed=true]),.materials button) { background: #ffffff0d; }
.frame .screen .fl-input { border-color: #8595a9; }
.frame option { color:#fff; background:#10141c; }
.frame .screen .fl-btn:not(.fl-secondary) { background: linear-gradient(110deg,#d5eeff,#bcf6e8); }
.frame .screen :is(.receipt,#measure,#report) { background: #ffffff08; padding: 16px; border-radius: 16px; border: 1px solid #ffffff25; }
.frame .screen .fl-dialog { background: #151c2a; }
.frame .workbench { background-color: #cddbe3; }
.frame .clay { background: linear-gradient(135deg,#b3bbd3,#6f8a9a); }
.frame .cutmat { background: #132831; }
.frame .screen .cinema { min-height: clamp(270px,38cqw,430px); }
.frame .story { background: linear-gradient(135deg,#aeeaff09,#a8a1ff1c); }`,
  'soft-color':`
.frame { background: linear-gradient(128deg,#d5d6ff,#f2dff9 65%,#f7dbcf); }
.frame .screen h2 { letter-spacing: -.045em; }
.frame .screen .fl-input { border-color: #877799; background:#fff; }
.frame .screen .fl-btn:not(.fl-secondary) { box-shadow: 0 5px 12px #5836a926; }
.frame .screen :is(.item,.fl-details) { padding: 14px; margin-block: 8px; border: 0; background:#ece5fb; border-radius: 18px; }
.frame .screen :is(.item,.fl-details):nth-child(even) { background:#fbe7ed; }
.frame .screen :is(.receipt,#measure) { border-radius: 18px; background:#e4edff; padding: 14px; }
.frame .screen #report { background: white; padding: clamp(12px,3cqw,24px); border-radius: 22px; }
.frame .workbench { background-color: #e1dbf6; }
.frame .clay { background: #ffd9cb; }
.frame .cutmat { background: #494263; }
.frame .materials button:nth-child(2n) { background: #fbe7ed; }
.frame .screen.demo-trail { width: min(100%, 860px); }
@container viewport (min-width: 750px) {
  .frame:not(.mobile) .screen.demo-trail { grid-template-columns: 1fr 1fr; }
  .frame:not(.mobile) .travel-hero { padding: 20px 0 20px 20px; }
  .frame:not(.mobile) .travel-hero img { height: 100%; border-radius: 24px; aspect-ratio: auto; }
}`,
  'neo-brutalist':`
.frame .screen h2 { font-weight: 900; letter-spacing: -.045em; }
.frame .screen .fl-btn { background: #f6cc33; color: #171717; font-weight: 800; }
.frame .screen :is(.fl-btn,.materials button,.chapters button,.fl-input,.fl-card,.receipt,.fl-badge,#measure) { border: 2px solid #191817; box-shadow: 3px 3px 0 #191817; }
.frame .screen :is(.fl-btn.fl-secondary,.fl-input) { background:#fff; }
.frame .screen :is(.fl-btn,.chapters button,.materials button):active { transform:translate(2px,2px); box-shadow: 1px 1px #191817; }
.frame .screen .materials button[aria-pressed=true] { background:#f6cc33; }
.frame .screen :is(.fl-badge,#measure,.receipt) { padding: 8px; border-radius: 6px; background:#b5ebd4; color: #161714; }
.frame .screen .fl-warning { background:#ffb68f; }
.frame .screen .fl-tabs { border-color: #191817; border-width: 2px; }
.frame .screen .fl-tabs [aria-selected=true] { background:#f6cc33; padding-inline:8px; }
.frame .workbench { background: radial-gradient(#302a32 1px,transparent 1px) center/14px 14px,#ffe894; }
.frame .clay { background:#ffc4a0; }
.frame .cutmat { background:#523887; }
.frame :is(.cinema,.interior,.travel-hero) { border-bottom: 3px solid #191817; }`
};
function recipeCSS(s){
  const corner=Math.min(s.radius,Math.round(s.radius*.56));
  return `/* ${s.name} */
.frame[data-recipe] {
  --fl-panel: ${s.panel};
  --fl-ink: ${s.ink};
  --fl-action: ${s.action};
  --fl-on-action: ${s.on};
  --fl-muted: ${s.muted};
  --fl-border: ${s.line};
  --fl-tint: ${s.wash};
  --fl-wash: ${s.wash};
  --fl-accent: ${s.accent};
  --fl-focus: ${s.accent};
  --fl-edge: ${s.muted};
  --fl-on-accent: ${s.slug==='dark-glass'?'#10141c':'#ffffff'};
  --fl-radius-md: ${corner}px;
  --fl-radius-lg: ${s.radius}px;
  --fl-radius-pill: ${s.radius>=24?999:corner}px;
  --fl-size-control: 46px;
  background: ${s.bg};
  color: var(--fl-ink);
  padding: clamp(14px, 3vw, 48px);
  container: viewport / inline-size;
}
.frame[data-recipe] .screen {
  --curve: ${s.accent};
  font: 400 1rem/1.5 system-ui, sans-serif;
  color: var(--fl-ink);
  border-radius: ${s.radius}px;
  box-shadow: ${s.shadow};
  border: ${s.border};
}
.frame .screen :is(.fl-btn,.fl-input) { font-family: system-ui,sans-serif; }
.frame .screen :is(h2,h3,.number) { font-family: ${s.font}; }
.frame .screen :is(.fl-dialog,.receipt,.materials button,.chapters button,#outcome,.materials button span) { border-radius: ${corner}px; }
.frame .screen .fl-btn:not(.fl-secondary) { background: var(--fl-action); color: var(--fl-on-action); }
.frame .screen .fl-btn:is(:hover,:focus-visible):not(:disabled) { filter: brightness(.92); }
.frame .screen :is(.control-panel,.story,.selection) { padding: clamp(16px, 5cqw, ${s.pad}px); }
.frame .screen .fl-input { min-height: 46px; }
.frame .screen .fl-check input:not(.fl-switch) { accent-color: var(--fl-accent); }
.frame .screen .fl-btn { white-space: normal; overflow-wrap: anywhere; }
.frame .screen .fl-dialog { width: min(420px,calc(100vw - 32px)); }
.frame .screen :is(.fl-field, .fl-stack, .fl-row, .story, .pair, #report) { min-width: 0; }
.frame .screen :is(.interior,.cinema) { color: #fff; }
@container viewport (max-width: 520px) {
  .frame .screen :is(.receipt,.fl-card) { padding: 12px; }
  .frame .screen .fl-btn { font-size: 14px; padding-inline: 13px; }
  .frame .screen .fl-row { gap: 10px; }
  .frame .screen .fl-tabs { gap: 10px; }
  .frame .screen .fl-tabs [role=tab] { font-size: 13px; }
}
${refinements[s.slug].replaceAll('.frame {','.frame[data-recipe] {')}
.frame[data-recipe] .screen :is(h2,h3,.number) {
  font-family: "${displayFaces[s.slug]}", ${s.font};
  font-weight: ${s.slug==='editorial'?400:700};
  overflow-wrap: anywhere;
}
@media (prefers-reduced-motion: no-preference) {
  .frame .screen :is(.materials, .chapters, .fl-row) button { transition: background-color .18s, color .18s, border-color .18s, transform .18s; }
  .frame .screen :is(.materials,.chapters) button:hover { transform: translateY(-2px); }
  .frame .screen :is(.materials,.chapters) button:active { transform: translateY(0); }
}`;
}
