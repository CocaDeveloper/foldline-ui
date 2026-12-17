/* The reference site runs from file:// as well as a project subdirectory. */
const repoURL = 'https://github.com/CocaDeveloper/foldline-ui';
const T = window.FoldlineTokens;
const $ = selector => document.querySelector(selector);
const escapeText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const main = $('#main');
const routes = {examples:'Examples',components:'Components',styles:'Styles',foundations:'Foundations',studies:'Before & after',guide:'Guides'};
let timer;
function notify(message) {
  clearTimeout(timer);
  $('#notice').textContent=message;
  timer=setTimeout(()=>$('#notice').textContent='',3000);
}
async function copy(text){
  try {await navigator.clipboard.writeText(text);}
  catch {
    const previous=document.activeElement;
    const field=document.createElement('textarea');field.style.cssText='position:fixed;left:0;top:0;opacity:0';
    field.value=text;document.body.append(field);field.select();
    let ok=false;try{ok=document.execCommand('copy');}catch{}field.remove();previous?.focus({preventScroll:true});
    if (!ok) {window.prompt('Copy this text',text);return;}
  }
  notify('Copied to clipboard');return true;
}
function theme(value){
  document.documentElement.dataset.flTheme=value;
  try {localStorage.setItem('foldline.theme',value);}catch{}
}
try {if(localStorage.getItem('foldline.theme')==='light') theme('light');} catch {}
const currentTheme=()=>document.documentElement.dataset.flTheme;

function header(route){
  const dark=currentTheme()==='dark';
  $('#bar').innerHTML=`<a class="brand" href="#home"><img src="assets/mark.svg" alt="">Foldline UI</a>
    <nav id="nav" class="nav" aria-label="Main">${Object.entries(routes).map(([url,name])=>`<a href="#${url}" ${(route==='home'?'examples':route)===url?'aria-current="page"':''}>${name}</a>`).join('')}</nav>
    <div class="tools">
      <button class="cmd" id="find" aria-label="Search">${glyph('Search',17)} <span>Search</span><kbd>${/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K'}</kbd></button>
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
  $('#menu').onclick=()=>{
    const open=$('#nav').classList.toggle('open');
    $('#menu').setAttribute('aria-expanded',String(open));
    $('#menu').innerHTML=glyph(open?'X':'Menu',21);
  };
}
const link=(hash,title)=>`<a class="textlink" href="#${hash}">${title} ${glyph('ArrowRight',16)}</a>`;
const intro=pageIntro;
const section=(title,body,extra='')=>`<section class="group"><div class="sectionline"><h2>${title}</h2>${extra}</div>${body}</section>`;
function home(){return gallery();}
function codeBlock(content,language='HTML'){
  return `<div class="code"><div class="fl-row fl-between"><span class="mono">${language}</span><button class="fl-btn fl-compact" data-copy>${glyph('Copy',14)} Copy code</button></div><pre tabindex="0"><code>${formatSnippet(content,language)}</code></pre></div>`;
}
function buttons(values,selected,kind){
  return `<div class="filters">${values.map(name=>`<button class="fl-btn fl-compact" data-${kind}="${name}" aria-pressed="${name===selected}">${name}</button>`).join('')}</div>`;
}
function ratio(a,b){
  const luminance=hex=>hex.slice(1).match(/../g).reduce((sum,part,i)=>{
    const v=parseInt(part,16)/255;
    return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  },0);
  const x=luminance(a), y=luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
function render(){
  const [route,id,style]=location.hash.slice(1).split('/');
  const active=Object.hasOwn(routes,route)?route:'home';
  document.title=(active==='examples'&&Object.hasOwn(productIndex,id)?productIndex[id][0]+' · ':routes[active]?routes[active]+' · ':'')+'Foldline UI — CocaDeveloper';
  if($('#search').open)$('#search').close();
  header(active);
  main.className='wrap';
  main.dataset.section=active==='home'?'examples':active;
  const isLab=active==='styles';
  const studioOpen=isLab||(active==='examples'&&Object.hasOwn(productIndex,id));
  if(studioOpen){
    const selected=Object.hasOwn(productIndex,id)?id:'trail';
    main.innerHTML=studio(selected,isLab);
    setupStudio(selected,style,active);
    animatePage();
    return;
  }
  main.innerHTML=({home,components,examples:gallery,foundations,studies:studiesPage,guide:guides})[active](id);
  if(active==='foundations')setupLab();
  if(active==='components') setupComponents(id);
  if(active==='studies') setupStudies(id);
  if(active==='guide') setupGuide(id);
  animatePage();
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
    ...keys.map(id=>['examples/'+id,productIndex[id][0],'Example',productIndex[id].slice(1,4).join(' ')]),
    ...Object.entries(chapters).map(([id,[name]])=>['guide/'+id,name,'Guide']),
    ...stylesList.map(s=>['styles/'+s.example+'/'+s.slug,s.name,'Style']),
    ['foundations','Contrast lab','Color'],
    ...Object.entries({price:'Price and action',labels:'Persistent labels',corners:'Nested corners',evidence:'Portfolio evidence',priority:'Primary action',grouping:'Group metrics',navigation:'Selected view',contrast:'Color pairs'}).map(([id,name])=>['studies/'+id,name,'Study'])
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
  if(e.target.closest('#matches')&&['ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault();
    const dest=e.key==='ArrowUp'?e.target.previousElementSibling:e.target.nextElementSibling;
    (dest||$('#query')).focus();
  }
  if(e.key==='Escape'&&$('#nav').classList.contains('open')){$('#menu').click();$('#menu').focus();}
});
document.addEventListener('click',e=>{
  if($('#nav').classList.contains('open')&&!e.target.closest('header'))$('#menu').click();
  const a=e.target.closest('a');
  if(a){
    if(a.closest('#matches'))$('#search').close();
    if($('#nav').classList.contains('open'))$('#menu').click();
    if(a.hash==='#main'){e.preventDefault();main.focus();}
    if(a.hash==='#home'||(a.closest('#nav')&&a.hash==='#examples')){category='All';savedOnly=false;if($('#pieces'))refreshGallery();}
    if(a.hash===location.hash&&a.origin===location.origin){window.scrollTo(0,0);main.focus();}
  }
  const b=e.target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-copy')){
    const value=b.closest('.code').querySelector('code').textContent;
    copy(value).then(ok=>{
      if(!ok)return;
      b.innerHTML=glyph('Check',14)+' Copied';
      clearTimeout(b.feedback);
      b.feedback=setTimeout(()=>b.innerHTML=glyph('Copy',14)+' Copy code',1600);
    });
  }
  if(b.dataset.variable)copy('var('+b.dataset.variable+')');
  if(b.dataset.resize){
    document.querySelectorAll('[data-resize]').forEach(item=>item.setAttribute('aria-pressed',String(item===b)));
    $('.frame').classList.toggle('mobile',b.dataset.resize==='mobile');
  }

});
window.addEventListener('hashchange',()=>{
  render();window.scrollTo(0,0);main.focus({preventScroll:true});
});
render();
