// Compare treatments with identical content, controls and data.
const directions=[
  ['Quiet minimal','A neutral surface and a single dark action leave the photo in charge. Use for booking and checkout.','trail','#e7e8e4','#ffffff','#20211f','#171815','#ffffff',24,'system-ui, sans-serif','0 12px 34px #24262c14','none',28,'column'],
  ['Editorial','A horizontal crop and serif headline echo a magazine spread. Use for portfolios and material collections.','showroom','#ded6c9','#faf6eb','#302820','#553f2b','#fffdf7',2,'Georgia, serif','none','1px solid #b4a68e',32,'row'],
  ['Swiss grid','Align labels to the same edge, increase type contrast and use one signal color. Use for schedules and exhibitions.','estimate','#d0d2d4','#fcfcfa','#121212','#d32913','#ffffff',0,'Arial, sans-serif','none','2px solid #151515',20,'row-reverse'],
  ['Dark glass','Use a translucent surface with a dark backing and clear boundaries. Use for media or a game overlay.','film','#202638','#10141ce6','#f6fcff','#d5eeff','#14273c',28,'system-ui, sans-serif','0 22px 42px #05070d50','1px solid #ffffff50',24,'column'],
  ['Soft color','Group nearby elements on a tinted surface. Use for personal dashboards and service appointments.','service','#cfc5f3','#f7f4ff','#352357','#5836a9','#ffffff',36,'system-ui, sans-serif','0 18px 50px #432c7120','none',30,'row'],
  ['Neo-brutalist','A hard shadow, heavy edges and vivid color give a short message impact. Use for a small store or launch.','print','#f6bfc5','#fff8dd','#191817','#f6cc33','#171717',12,'Arial, sans-serif','7px 7px 0 #191817','3px solid #191817',20,'column']
];
function styleLab(){
  return intro('Style lab','Keep the content fixed and change the visual direction. Compare layouts, colors and typography before you copy the CSS.')+
    buttons(directions.map(d=>d[0]),directions[0][0],'look')+
    '<section id="labstage"></section><div id="labnotes"></div>';
}
function setupStyles(){
  const buttons=[...document.querySelectorAll('[data-look]')];
  let liked=false;
  const template=`<div class="fl look">
  <article class="trip-card">
    <img src="assets/scenes/trail.webp" alt="Italian mountain valley">
    <div>
      <small>ITALY　 /　 DAY HIKE</small>
      <h2>The Dolomites</h2>
      <p>8 km · Guided walk</p>
      <strong>$86 per person</strong>
      <button type="button" data-fl-toggle aria-pressed="false">Save trip</button>
    </div>
  </article>
</div>`;
  const show=(d,i)=>{
    const [name,note,id,bg,panel,ink,action,on,radius,font,shadow,border,pad,dir]=d;
    const css=`.look {
  --fl-panel: ${panel};
  --fl-ink: ${ink};
  --fl-action: ${action};
  --fl-on-action: ${on};
  --fl-focus: ${ink};
  --corner: ${radius}px;
  container-type: inline-size;
  display: grid;
  place-items: center;
  background: ${i===3?'linear-gradient(125deg,#2d6760,#202638,#685486)':bg};
  padding: clamp(14px, 4vw, 48px);
  border-radius: 18px;
}
.look .trip-card {
  display: flex;
  flex-direction: ${dir};
  overflow: hidden;
  width: 100%;
  max-width: ${dir==='column'?365:735}px;
  background: var(--fl-panel);
  color: var(--fl-ink);
  overflow-wrap: anywhere;
  border: ${border};
  border-radius: var(--corner);
  box-shadow: ${shadow};${i===3?'\n  backdrop-filter: blur(16px);':''}
}
.look img { object-fit: cover; width: ${dir==='column'?'100%':'46%'}; height: ${dir==='column'?'184px':'auto'}; }
.look .trip-card > div { padding: min(${pad}px, 7cqw); flex: 1; }
.look small { font: 600 12px system-ui; letter-spacing: .1em; }
.look h2 {
  font: ${i===1?400:700} clamp(28px, 7cqw, 42px)/1.04 ${font};
  letter-spacing: -.055em;
  margin: 12px 0;
  ${i===2?'text-transform: uppercase;':'text-wrap: balance;'}
}
.look p { margin: 8px 0 20px; color: inherit; }
.look button {
  display: block;
  margin-top: 18px;
  width: 100%;
  min-height: 46px;
  background: var(--fl-action);
  color: var(--fl-on-action);
  border: ${i===5?'2px solid #191817':'none'};
  border-radius: ${radius>15?'50px':radius+'px'};
  font: 600 15px system-ui;
}
.look button[aria-pressed=true]::before { content: "✓ "; }
@container (max-width: 575px) {
  .look .trip-card { flex-direction: column; max-width: 365px; }
  .look img { width: 100%; height: 164px; }
}`;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    $('#labstage').innerHTML='<style>'+css+'</style>'+template;
    const favorite=$('#labstage button');
    favorite.setAttribute('aria-pressed',String(liked));
    favorite.onclick=()=>{liked=!liked;};
    $('#labnotes').innerHTML=`<div class="note"><h2>${name}</h2><p>${note}</p>${link('examples/'+id,'Try '+productIndex[id][0])}</div>
    <p>Use foldline.css and foldline.js with this recipe. Include the trail image from the repository or substitute your own.</p>
    <div class="split pad">${codeBlock(template)}${codeBlock(css,'CSS')}</div>`;
  };
  buttons.forEach((b,i)=>b.onclick=()=>show(directions[i],i));
  show(directions[0],0);
}
