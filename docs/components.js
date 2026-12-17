// Use shared markup for the catalog, the interactive sample, and the copied fragment.
const partsRegistry={
  Actions:['MousePointer2','projects','Project board'],
  Inputs:['SlidersHorizontal','account','Account settings'],
  Navigation:['PanelLeft','account','Account settings'],
  Overlays:['Layers','checkout','Order review'],
  Feedback:['CircleCheck','server','Service monitor'],
  Data:['LayoutGrid','overview','Revenue dashboard']
};
const partsTags={
  'text-field':'input form email', 'icon-button':'filter', switch:'toggle settings notifications',
  badge:'status chip paid', avatar:'profile team', 'radio-group':'selection billing',
  validation:'error form email', dialog:'modal', popover:'overlay', disclosure:'accordion',
  slider:'range volume',spinner:'loading',progress:'loading bar',skeleton:'loading shimmer',
  'date-field':'calendar',alert:'notification',table:'invoice',link:'anchor',tabs:'sections'
};
const partsFragment=(html,mode='')=>`<div class="fl"${mode?' data-fl-theme="'+mode+'"':''}>
  ${html.replaceAll('\n','\n  ')}
</div>`;
function grid(items){
  return items.map(item=>`<article class="parts-card" data-part="${item.id}">
    <div class="parts-art" inert aria-hidden="true"><div class="parts-figure">${item.html}</div></div>
    <div class="parts-label">
      <a class="tilefoot" aria-label="Open ${item.name}" href="#components/${item.id}"><strong>${item.name}${glyph('ArrowUpRight',15)}</strong>
      <small>${item.group} <span>·</span> ${item.variants.length} variants</small></a>
      <button type="button" class="parts-quick" aria-label="Copy ${item.name} HTML" title="Copy default HTML" data-part-copy="${item.id}">${glyph('Copy',16)}</button>
    </div>
  </article>`).join('');
}

function components(id){
  const item=catalog.find(c=>c.id===id);
  if(!item){
    const groups=['All',...new Set(catalog.map(c=>c.group))];
    return intro('Components','Choose a component, test its states and copy the HTML for your interface.')+
      `<section class="parts-library" aria-label="Component library">
        <div class="parts-toolbar">
          <div class="parts-picks" role="group" aria-label="Component type">${groups.map(g=>`<button type="button" data-filter="${g}" aria-pressed="${g==='All'}">${g==='All'?glyph('LayoutGrid',16):''}${g}<small>${g==='All'?catalog.length:catalog.filter(c=>c.group===g).length}</small></button>`).join('')}</div>
          <label class="parts-find">${glyph('Search',16)}<input id="parts-find" type="search" aria-label="Filter components" placeholder="Find a component" autocomplete="off"></label>
        </div>
        <div id="parts-count" role="status" class="parts-sr"></div>
        <div id="tiles" class="parts-grid">${grid(catalog)}</div>
      </section>`;
  }
  const next=catalog[(catalog.indexOf(item)+1)%catalog.length];
  const [icon,slug,title]=partsRegistry[item.group];
  return intro(item.name,item.usage,'components')+
    `<div class="parts-detail" data-part="${item.id}">
      <div class="parts-showcase">
        <div class="parts-bar">
          <div class="parts-picks" role="group" aria-label="Starting variant">${item.variants.map((v,i)=>`<button data-variant="${i}" type="button" aria-pressed="${!i}">${v.name}</button>`).join('')}</div>
          <div class="parts-buttons">
            <label>${glyph('Palette',16)}<select aria-label="Preview theme" id="parts-theme"><option value="">Auto</option><option value="dark">Dark</option><option value="light">Light</option></select></label>
            <button type="button" id="parts-reset" title="Reset preview" aria-label="Reset preview">${glyph('RotateCcw',16)}</button>
          </div>
        </div>
        <div class="parts-canvas">
          <div id="parts-preview" class="parts-figure"></div>
        </div>
      </div>
      <aside class="parts-use">
        <div><h2>${glyph('Keyboard',18)} Try it</h2><p>${item.check}</p></div>
        <div><h2>${glyph('CodeXml',18)} Setup</h2><p>Load <code>foldline.css</code>${item.script?' and <code>foldline.js</code> with defer':''}. ${item.group==='Actions'?'Connect the action to your app. ':''}${item.html.includes('id="')?'Use unique IDs when repeating the snippet.':''}</p>${link('guide','Integration guide')}</div>
        <div><h2>${glyph(icon,18)} ${item.group} in context</h2>${link('examples/'+slug,title)}</div>
      </aside>
      <section class="parts-source" aria-label="Component source"><div id="parts-snippet"></div>
      <p class="fl-help">Copy the selected starting variant. Edits made while testing stay in the preview.</p></section>
      <div class="parts-paging">${link('components','All components')}${link('components/'+next.id,'Next · '+next.name)}</div>
    </div>`;
}
function setupComponents(id){
  const c=catalog.find(item=>item.id===id);
  if(!c){
    const find=$('#parts-find'),tiles=$('#tiles'),buttons=[...document.querySelectorAll('.parts-library [data-filter]')];
    let filter='All';
    const update=()=>{
      const text=find.value.trim().toLowerCase();
      const shown=catalog.filter(item=>(filter==='All'||item.group===filter)
        &&[item.name,item.group,partsTags[item.id],...item.variants.map(v=>v.name)].join(' ').toLowerCase().includes(text));
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.filter)));
      $('#parts-count').textContent=shown.length===1?'1 component':shown.length+' components';
      tiles.innerHTML=shown.length?grid(shown):`<div class="parts-none"><h2>No matching components</h2>
        <p>Try a shorter name or clear the filters.</p><button class="fl-btn" type="button" data-parts-clear>Clear filters</button></div>`;
    };
    buttons.forEach(b=>b.onclick=()=>{filter=b.dataset.filter;update();});
    find.oninput=update;
    tiles.onclick=e=>{
      const copyButton=e.target.closest('[data-part-copy]');
      if(copyButton)copy(partsFragment(catalog.find(i=>i.id===copyButton.dataset.partCopy).html));
      if(e.target.closest('[data-parts-clear]')){filter='All';find.value='';update();find.focus();}
    };
    return;
  }
  const preview=$('#parts-preview'),theme=$('#parts-theme'),stage=$('.parts-canvas');
  const variants=[...document.querySelectorAll('.parts-detail [data-variant]')];
  let index=0;
  function refreshSource(){
    const selected=c.variants[index];
    const fragment=partsFragment(selected.html,theme.value);
    $('#parts-snippet').innerHTML=codeBlock(fragment,'HTML');
  }
  function renderVariant(){
    variants.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    preview.innerHTML=c.variants[index].html;
    refreshSource();
  }
  variants.forEach((button,i)=>button.onclick=()=>{index=i;renderVariant();});
  theme.onchange=()=>{
    if(theme.value)stage.dataset.flTheme=theme.value;
    else delete stage.dataset.flTheme;
    refreshSource();
  };
  $('#parts-reset').onclick=()=>{renderVariant();notify('Preview reset');};
  if(c.id==='button'||c.id==='button-group'){
    preview.onclick=event=>{
      const button=event.target.closest('button');
      if(button&&!button.disabled)notify(button.textContent.trim()+' selected');
    };
  }
  renderVariant();
}
