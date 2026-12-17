/* The reference site runs from file:// as well as a project subdirectory. */
const repoURL = 'https://github.com/CocaDeveloper/foldline-ui';
const T = window.FoldlineTokens;
const $ = selector => document.querySelector(selector);
const escapeText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const main = $('#main');
const routes = {foundations:'Foundations',components:'Components',examples:'Examples',studies:'Studies',guide:'Guides'};
let timer;
function notify(message) {
  clearTimeout(timer);
  $('#notice').textContent=message;
  timer=setTimeout(()=>$('#notice').textContent='',3000);
}
async function copy(text){
  try {await navigator.clipboard.writeText(text);}
  catch {
    const field=document.createElement('textarea');
    field.value=text;document.body.append(field);field.select();
    const ok=document.execCommand('copy');field.remove();
    if (!ok) {window.prompt('Copy this text',text);return;}
  }
  notify('Copied to clipboard');
}
function theme(value){
  document.documentElement.dataset.flTheme=value;
  try {localStorage.setItem('foldline.theme',value);}catch{}
}
try {if(localStorage.getItem('foldline.theme')==='dark') theme('dark');} catch {}
const currentTheme=()=>document.documentElement.dataset.flTheme;

function header(route){
  const dark=currentTheme()==='dark';
  $('#bar').innerHTML=`<a class="brand" href="#home"><img src="assets/mark.svg" alt="">Foldline UI</a>
    <nav id="nav" class="nav" aria-label="Main">${Object.entries(routes).map(([url,name])=>`<a href="#${url}" ${route===url?'aria-current="page"':''}>${name}</a>`).join('')}</nav>
    <div class="tools">
      <button class="cmd" id="find" aria-label="Search">${glyph('Search',17)} <span>Search</span><kbd>⌘ K</kbd></button>
      <a class="fl-btn fl-icon fl-quiet git" href="${repoURL}" aria-label="View GitHub repository" title="GitHub repository">${glyph('CodeXml',22)}</a>
      <button id="mode" class="fl-btn fl-icon fl-quiet" aria-label="Use ${dark?'light':'dark'} theme" title="Switch theme">${glyph(dark?'Sun':'Moon',20)}</button>
      <button id="menu" class="fl-btn fl-icon fl-quiet" aria-expanded="false" aria-label="Navigation" aria-controls="nav">${glyph('Menu',21)}</button>
    </div>`;
  $('#find').onclick=openSearch;
  $('#mode').onclick=()=>{
    theme(dark?'light':'dark');
    header(route);
    if(route==='foundations') renderTokens();
    $('#mode').focus({preventScroll:true});
  };
  $('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')));
}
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
const link=(hash,title)=>`<a class="textlink" href="#${hash}">${title} ${glyph('ArrowRight',16)}</a>`;
const intro=(title,subtitle,parent='')=>`<div class="intro">${parent?`<a class="back" href="#${parent}">${glyph('ArrowLeft',16)} ${routes[parent]}</a>`:''}<h1>${title}</h1><p>${subtitle}</p></div>`;
const section=(title,body,extra='')=>`<section class="group"><div class="sectionline"><h2>${title}</h2>${extra}</div>${body}</section>`;
function grid(items,home=false){
  return `<div class="grid ${home?'homegrid':''}">${items.map(c=>`<article class="tile">
    <div class="face" inert aria-hidden="true"><div>${c.html}</div></div>
    <a class="tilefoot" href="#components/${c.id}" aria-label="Open ${c.name}"><strong>${c.name}</strong>${glyph('ArrowUpRight',18)}</a>
  </article>`).join('')}</div>`;
}
function exampleList(){
  return `<div class="split">${Object.entries(screens).map(([id,[name,desc,icon]])=>`<a href="#examples/${id}" class="fl-card">
    <div class="fl-row fl-between">${glyph(icon,24)}${glyph('ArrowUpRight')}</div><br><h3>${name}</h3><p>${desc}</p></a>`).join('')}</div>`;
}
function home(){
  return `<section class="hero"><div>
    <div class="label"><b>v1.0.0</b> by CocaDeveloper</div>
    <h1>Foldline UI</h1>
    <p>A design system for product interfaces. Explore live components, copy the code, and see how complete screens fit together.</p>
    <div class="fl-row"><a class="fl-btn" href="#components">Browse components ${glyph('ArrowRight',17)}</a><a href="#examples" class="fl-btn fl-secondary">View examples</a></div>
    </div><div class="art" aria-hidden="true">${art()}</div></section>
    ${section('Featured components',grid(catalog.slice(0,3),true),link('components','View all '+catalog.length))}
    ${section('Product examples',exampleList(),link('examples','Open gallery'))}
    ${section('Learn by comparing',`<p>See how a change to a label, a button or a corner affects the whole interface.</p>`,link('studies','Read 8 studies'))}`;
}
function codeBlock(content,language='HTML'){
  return `<div class="code"><div class="fl-row fl-between"><span class="mono" style="color:#bec2cf">${language}</span><button class="fl-btn fl-compact" data-copy>${glyph('Copy',14)} Copy code</button></div><pre tabindex="0"><code>${escapeText(content)}</code></pre></div>`;
}
function buttons(values,selected,kind){
  return `<div class="filters">${values.map(name=>`<button class="fl-btn fl-compact" data-${kind}="${name}" aria-pressed="${name===selected}">${name}</button>`).join('')}</div>`;
}
function components(id){
  const c=catalog.find(item=>item.id===id);
  if(c){
    const i=catalog.indexOf(c);
    return intro(c.name,c.usage,'components')+`<section class="stage"><div>${c.html}</div></section>
      <div class="note split"><div><h3>Interaction check</h3><p>${c.check}</p></div>
      <div><h3>Requirements</h3><p>${c.script?'Load foldline.css and foldline.js.':'Load foldline.css. Use native browser behavior.'} Place the snippet inside a <code>.fl</code> wrapper. ${c.group==='Actions'?'Connect business actions to your own handlers.':''}</p>${link('guide','Setup guide')}</div></div>
      ${codeBlock(c.html)}
      <div class="fl-row fl-between note">${link('components','All components')}${link('components/'+catalog[(i+1)%catalog.length].id,'Next · '+catalog[(i+1)%catalog.length].name)}</div>`;
  }
  return intro('Components','Browse '+catalog.length+' reusable pieces. Open a component to interact with it, inspect its markup and check its behavior.')+
    buttons(['All',...new Set(catalog.map(c=>c.group))],'All','filter')+`<div id="tiles" class="pad">${grid(catalog)}</div>`;
}
function examples(id){
  const info=Object.hasOwn(screens,id)&&screens[id];
  if(!info) return intro('Product examples','Try four complete flows with sample data. Changes stay in your browser and reset when you leave the example.')+`<div class="pad">${exampleList()}</div>`;
  return intro(info[0],info[1],'examples')+`<div class="fl-row fl-between sectionline"><div class="fl-row">
    <button class="fl-btn fl-compact fl-secondary" data-resize="wide" aria-pressed="true">${glyph('Laptop',16)} Wide</button>
    <button class="fl-btn fl-compact fl-secondary" data-resize="mobile" aria-pressed="false">${glyph('Smartphone',16)} Narrow</button></div>
    <button class="fl-btn fl-compact fl-quiet" data-reset>${glyph('RotateCcw',15)} Reset</button></div>
    <div class="frame"><div class="fl-stack screen">${example(id)}</div></div>
    <p class="fl-help">Interactive sample · No data is submitted or saved.</p>
    <div class="note">${codeBlock(example(id),'Layout HTML · see examples.js for behavior')}</div>
    <a class="textlink pad" href="${repoURL}/blob/main/docs/examples.js">View interaction code on GitHub ${glyph('ArrowUpRight')}</a>`;
}
function ratio(a,b){
  const luminance=hex=>hex.slice(1).match(/../g).reduce((sum,part,i)=>{
    const v=parseInt(part,16)/255;
    return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  },0);
  const x=luminance(a), y=luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
function renderTokens(){
  const colors=T.themes[currentTheme()];
  $('#tokens').innerHTML=Object.entries(colors).map(([key,val])=>`<button class="token" data-variable="--fl-${key}" title="Copy CSS variable"><span style="background:${val}"></span><strong>${key}</strong><small class="mono">${val} ${glyph('Copy',12)}</small></button>`).join('');
}
function foundations(){
  const sizes=Object.entries(T.type).map(([name,[size,h,t]])=>`<div class="specrow fl-row fl-between"><span style="font-size:min(${size/16}rem,13vw);line-height:${h};letter-spacing:${t}em;font-weight:${size>16?700:400}">${name[0].toUpperCase()+name.slice(1)}</span><span class="mono">${size}px / ${h} · ${t}em</span></div>`).join('');
  const swatches=`<p>Choose a swatch to copy its CSS variable. Switch the theme to see how each role adapts.</p><div id="tokens" class="swatches"></div>`;
  const contrast=`<div class="split"><div class="fl-row"><label class="fl-field">Text<input type="color" id="fg" value="#ffffff"></label><label class="fl-field">Surface<input type="color" id="bg" value="#394bd4"></label><output id="ratio" aria-live="polite"></output></div><div class="fl-card" id="contrast-preview">The quick brown fox jumps over the lazy dog.</div></div>
    <p class="fl-help">Aim for at least 4.5 to 1 for normal text and 3 to 1 for large text. Check the actual background behind every label.</p>`;
  const space=Object.entries(T.space).map(([key,v])=>`<div class="specrow fl-row fl-between"><button class="quietlink" data-variable="--fl-space-${key}">space-${key}</button><b style="width:${v}px"></b><span class="mono">${v}px</span></div>`).join('');
  const corners=`<div class="fl-row">${Object.entries(T.radius).map(([name,v])=>`<button class="fl-btn fl-secondary" style="border-radius:${v}px" data-variable="--fl-radius-${name}">${name} · ${v}px</button>`).join('')}</div>`;
  return intro('Foundations','A shared vocabulary for color, type, spacing and motion.')+section('Color roles',swatches)+section('Contrast lab',contrast)+section('Type scale',sizes)+
    section('Spacing',space)+section('Corner radius',corners)+section('Motion',`<p>120 ms for quick feedback, 180 ms for changing a panel, 260 ms for larger changes. Respect reduced motion and retain a visible selected state.</p>${link('studies','See the reasoning')}`);
}
function setupLab(){
  renderTokens();
  const update=()=>{
    const a=$('#fg').value,b=$('#bg').value,r=ratio(a,b);
    $('#ratio').textContent=`${r.toFixed(2)}:1 · ${r>=4.5?'AA normal text':r>=3?'AA large text only':'Low contrast'}`;
    $('#contrast-preview').style.cssText=`color:${a};background:${b}`;
  };
  $('#fg').oninput=$('#bg').oninput=update;
  update();
}
const studies=[
  ['Keep the label','A filled address no longer explains whether this is a work or recovery email. Keep its purpose visible after typing.',
  '<div class="fl-input">alex@example.com</div>','<div class="fl-field">Recovery email<div class="fl-input">alex@example.com</div></div>'],
  ['Align nested corners','With a 16 px gap and an inner radius of 12 px, use 28 px for concentric outer corners. Check the actual curve on short controls.',
    ...[6,28].map(r=>`<div style="background:var(--fl-accent);padding:16px;border-radius:${r}px"><div style="padding:16px;background:var(--fl-panel);border-radius:12px">12 px inner radius</div></div>`)],
  ['Pair price and action','Keep the purchase decision close to its cost. Long product titles can wrap above both.',
    '<div style="text-align:center"><strong>Studio notebook</strong><p>$28 · Indigo · A5</p><span class="fl-btn">Continue</span></div>',
    '<div><strong>Studio notebook</strong><p>Indigo · A5</p><div class="fl-row fl-between">$28<span class="fl-btn">Add to bag</span></div></div>'],
  ['Describe the evidence','Explain what changed and identify what you can measure. An untested assumption belongs in a test plan.',
    '<strong>A better checkout</strong><p>We redesigned the final step.</p>',
    '<strong>Show delivery fees earlier</strong><p>Test whether shoppers can state the final cost before they reach payment.</p>'],
  ['Choose one primary action','Give saving the most weight while leaving preview and cancel accessible. A group of identical buttons makes scanning harder.',
    ...[false,true].map(after=>`<div class="fl-row"><span class="fl-btn">Save</span><span class="fl-btn ${after?'fl-secondary':''}">Preview</span><span class="fl-btn ${after?'fl-quiet':''}">Cancel</span></div>`)],
  ['Group related metrics','Keep each value beside its label and move secondary metadata below the result.',
    '<p>Today · Distance · Time · Personal best · 5 km · 24 min</p>',
    '<strong>Today’s run</strong><div class="fl-row"><span>Distance <b>5 km</b></span><span>Time <b>24 min</b></span></div><div>Personal best</div>'],
  ['Show the selected view','A line under the selected tab survives a change of theme and remains when animation is disabled.',
    '<div>Recent　Saved　Shared</div><p>2 documents</p>',
    '<div>Recent　<b style="border-bottom:2px solid;padding-bottom:5px">Saved</b>　Shared</div><p>2 saved documents</p>'],
  ['Test color pairs','An accent that works as decoration can fail behind text. Check text against the fill in every state.',
    ...['#FFBE98','#BC4600'].map(bg=>`<div style="color:#fff;border-radius:12px;text-align:center;background:${bg};padding:12px">Create account</div><div>${ratio('#FFFFFF',bg).toFixed(2)}:1 contrast</div>`)]
];
function studiesPage(){
  return intro('Before & after','Eight interface decisions. Each pair uses an original example to isolate one change.')+
    studies.map(([title,desc,a,b],i)=>`<section class="entry"><span class="mono">STUDY 0${i+1}</span><h3>${title}</h3><p>${desc}</p><div class="split">${[a,b].map((html,j)=>`<div class="sample"><span class="mono">${j?'AFTER':'BEFORE'}</span>${html}</div>`).join('')}</div></section>`).join('');
}
const checks=['Name the user’s current task and the main decision.','Check long names, translated text and zoom at 200%.','Reach every control and leave every overlay by keyboard.','Test both themes, focus rings and reduced motion.','Review loading, empty, error and success states.','Check 320, 390, 768 and 1440 px widths.','Record what changed and which tasks still need validation.'];
function guides(){
  return intro('Guides','Start with one component or use the system to review an entire product flow.')+
    section('Quick start',`<p>Copy foldline.css and foldline.js from the docs folder into your project. Place both beside this HTML file. Static controls only need the stylesheet.</p>${codeBlock(`<link rel="stylesheet" href="./foldline.css">
<script defer src="./foldline.js"></script>
<main class="fl" data-fl-theme="light">
  <button type="button" class="fl-btn" data-fl-toggle aria-pressed="false">Favorite</button>
</main>`)}
    <p>When combining snippets, make every ID unique and update its labels, dialog targets and ARIA references.</p>
    <a class="textlink" href="${repoURL}/tree/main/docs">Browse source ${glyph('ArrowUpRight',16)}</a>`)+
    section('Review checklist',`<progress class="fl-progress" value="0" max="${checks.length}"></progress><output id="checked">0 of ${checks.length} checks</output>${checks.map(t=>`<label class="fl-check"><input type="checkbox" data-check>${t}</label>`).join('')}<p class="fl-help">This checklist resets when you leave the page.</p>`)+
    section('Design with Codex',`<p>Use this brief with a screenshot and the relevant source files.</p>${codeBlock('Review the current flow using Foldline UI. Identify the main task and group related information. Preserve existing behavior. Show one focused before-and-after change with real component states, light and dark themes, and keyboard access. Test at narrow and wide widths. Report evidence and untested assumptions.','Prompt')}<br><a href="${repoURL}/tree/main/.agents/skills/foldline-ui" class="textlink">Open the Codex skill ${glyph('ArrowUpRight')}</a>`)+
    section('Research notes',`<p>Read the design decisions behind type, color, structure, forms, motion and interaction.</p><a class="textlink" href="${repoURL}/blob/main/guide/research.md">Read the annotated sources ${glyph('ArrowUpRight')}</a>`);
}
function render(){
  const [route,id]=location.hash.slice(1).split('/');
  const active=Object.hasOwn(routes,route)?route:'home';
  document.title=(routes[active]?routes[active]+' · ':'')+'Foldline UI — CocaDeveloper';
  header(active);
  main.className='wrap';
  main.innerHTML=({home,components,examples,foundations,studies:studiesPage,guide:guides})[active](id);
  if(active==='foundations')setupLab();
  if(active==='examples'&&Object.hasOwn(screens,id)) runExample(id);
  if(id==='button'&&active==='components')$('.stage button').onclick=()=>notify('New project selected');
  if(id==='button-group'&&active==='components')$('.stage').onclick=e=>{if(e.target.closest('button'))notify(e.target.textContent.trim()+' selected');};
  if(id==='validation'&&active==='components')$('.stage input').oninput=e=>{
    const invalid=!e.target.value || !e.target.validity.valid;
    e.target.setAttribute('aria-invalid',String(invalid));
    $('#email-error').textContent=invalid?'Enter an email such as alex@example.com.':'';
  };
}
function openSearch(){
  const dialog=$('#search');
  if(document.querySelector('dialog[open]'))return;
  $('#query').value='';searchResults();dialog.showModal();$('#query').focus();
}
function searchResults(){
  const term=$('#query').value.toLowerCase().trim();
  const items=[
    ...Object.entries(routes).map(([url,name])=>[url,name,'Section']),
    ...catalog.map(c=>['components/'+c.id,c.name,c.group,c.usage]),
    ...Object.entries(screens).map(([id,[name]])=>['examples/'+id,name,'Example']),
    ['foundations','Contrast lab','Color'],['guide','Review checklist','Guide'],['guide','Codex brief','Guide']
  ];
  $('#matches').innerHTML=items.filter(item=>item.join(' ').toLowerCase().includes(term))
    .map(([href,name,group])=>`<a href="#${href}">${name}<small class="mono">${group}</small></a>`).join('') || '<p>No matches. Try “tabs” or “inputs”.</p>';
  $('#matches').scrollTop=0;
}
$('#query').oninput=searchResults;
$('#query').onkeydown=e=>{
  if(e.key==='Enter')$('#matches a')?.click();
  if(e.key==='ArrowDown'){e.preventDefault();$('#matches a')?.focus();}
};
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}
  if(e.key==='Escape'&&$('#nav').classList.contains('open')){$('#menu').click();$('#menu').focus();}
});
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(a){
    if(a.closest('#matches'))$('#search').close();
    if($('#nav').classList.contains('open'))$('#menu').click();
    if(a.hash==='#main'){e.preventDefault();main.focus();}
    if(a.hash===location.hash&&a.origin===location.origin){window.scrollTo(0,0);main.focus();}
  }
  const b=e.target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-copy'))copy(b.closest('.code').querySelector('code').textContent);
  if(b.dataset.variable)copy('var('+b.dataset.variable+')');
  if(b.dataset.filter){
    document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===b)));
    $('#tiles').innerHTML=grid(catalog.filter(c=>b.dataset.filter==='All'||c.group===b.dataset.filter));
  }
  if(b.dataset.resize){
    document.querySelectorAll('[data-resize]').forEach(item=>item.setAttribute('aria-pressed',String(item===b)));
    $('.frame').classList.toggle('mobile',b.dataset.resize==='mobile');
  }
  if(b.hasAttribute('data-reset')){render();$('[data-reset]').focus();notify('Example reset');}
});
document.addEventListener('change',e=>{
  if(e.target.hasAttribute('data-check')){
    const n=document.querySelectorAll('[data-check]:checked').length;
    $('progress').value=n;$('#checked').textContent=n+' of '+checks.length+' checks';
  }
});
window.addEventListener('hashchange',()=>{
  render();window.scrollTo(0,0);main.focus({preventScroll:true});
});
render();
