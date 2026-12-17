// One workbench for both the gallery and the Style lab.
const swatch = style => `<button type="button" aria-pressed="false" aria-label="${style.name}" data-look="${style.slug}">
  <span class="look-sample" aria-hidden="true" style="--look:${style.bg};--paper:${style.panel};--type:${style.ink};--key:${style.action};font-family:'${displayFaces[style.slug]}',${style.font}">
    <b>Aa</b><i></i>
  </span>
  <span class="look-title">${style.name} ${glyph('Check',14)}</span>
</button>`;

function studio(id,isLab){
  const [title,category,kind,desc,note]=productIndex[id];
  const next=keys[(keys.indexOf(id)+1)%keys.length];
  return `<div class="workbench-head">
    <div class="fl-row fl-between">
      <a class="back" href="#examples">${glyph('ArrowLeft',16)} All examples</a>
      <div class="fl-row"><a class="back" id="combination" href="#examples/${id}">${glyph('Share2',15)} Copy link</a>${saveBtn(id)}</div>
    </div>
    <div class="fl-row fl-between titlebar">
      <div>
        <div class="project-picker">
          <h1>${isLab?'Style <em>lab</em>':title}</h1>
          ${isLab?'<span class="project-name">'+title+'</span>':''}${glyph('ChevronDown',21)}
          <select aria-label="Switch example" title="Switch example" id="switch-example">
            ${keys.map(key=>`<option value="${key}" ${key===id?'selected':''}>${productIndex[key][0]}</option>`).join('')}
          </select>
        </div>
        <p>${isLab?'Switch styles without losing your changes. Export the one you like.':desc}</p>
      </div>
      <div class="export-actions">
        <button class="fl-btn fl-secondary" data-download disabled>${glyph('Download',17)} Download HTML</button>
        <button class="fl-btn" data-complete disabled>${glyph('Copy',16)} Copy full code</button>
      </div>
    </div>
    <div class="export-error" role="alert"></div>
  </div>
  <div class="style-strip" role="group" aria-label="Design style">${stylesList.map(swatch).join('')}</div>
  <div class="fl-row fl-between toolbar"><div class="fl-row">
    <button class="fl-btn fl-compact fl-secondary" data-resize="wide" aria-pressed="true">${glyph('Laptop',16)} Wide</button>
    <button class="fl-btn fl-compact fl-secondary" data-resize="mobile" aria-pressed="false">${glyph('Smartphone',16)} Narrow</button>
  </div><div class="fl-row">
    <button class="fl-btn fl-compact fl-quiet" data-reset>${glyph('RotateCcw',15)} Reset</button>
    <button class="fl-btn fl-compact fl-quiet" data-focus-preview>${glyph('ScanLine',17)} Focus</button>
  </div></div>
  <dialog class="focus-stage" aria-label="Focused preview">
    <div class="fl-row fl-between"><span>${title}</span><button class="fl-btn fl-secondary fl-compact" data-close-preview autofocus>${glyph('X',16)} Close</button></div>
  </dialog>
  <style id="recipe-style"></style>
  <div class="frame f-${id}" id="labstage"><div class="screen fl-stack demo-${id}">${layout(id)}</div></div>
  <div class="note split">
    <div id="labnotes" aria-live="polite"><h2></h2><p></p></div>
    <div><h3>${kind} · ${category}</h3><p>${note}</p></div>
  </div>
  <details class="source">
    <summary>View full code</summary>
    <p>Save as <strong id="export-name"></strong> and open it in a browser. The file includes styles, scripts and artwork. It starts with the original demo data and contains no entries from this session.</p>
    <div class="source-bar"><span class="mono" id="file-size"></span>
      <button class="fl-btn fl-compact" data-complete disabled>${glyph('Copy',16)} Copy full code</button></div>
    <textarea id="full-code" aria-label="Standalone HTML" rows="14" wrap="off" readonly spellcheck="false"></textarea>
  </details>
  <p class="fl-help">Interactive demo · No payments, bookings or messages are sent.</p>
  <div class="fl-row fl-between note"><a class="textlink" href="${repoURL}/tree/main/docs">Repository ${glyph('ArrowUpRight',16)}</a><a class="textlink" id="next-design" href="#examples/${next}">Next · ${productIndex[next][0]} ${glyph('ArrowRight',16)}</a></div>`;
}
function setupStudio(id,requested,route){
  const frame=$('#labstage'),editor=$('#full-code'),source=$('.source'),switcher=$('#switch-example');
  const styleButtons=[...document.querySelectorAll('[data-look]')];
  const copies=[...document.querySelectorAll('[data-complete]')];
  const download=$('[data-download]');
  const next=keys[(keys.indexOf(id)+1)%keys.length];
  let style,pack,html;
  const urlFor=key=>'#'+route+'/'+key+'/'+style.slug;
  const filename=()=>id+'-'+style.slug+'.html';
  const code=()=>html??=standalone(id,style,pack);
  function updateEditor(){
    if(!source.open||!pack)return;
    editor.value=code();
    editor.scrollTop=editor.scrollLeft=0;
    $('#file-size').textContent=Math.ceil(new Blob([html]).size/1024)+' KB · HTML';
  }
  function choose(s,updateURL=true){
    if(style&&style!==s&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      frame.firstElementChild.animate([{opacity:.5,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:270,easing:'cubic-bezier(.2,.75,.2,1)'});
    }
    style=s;html=null;
    frame.dataset.recipe=s.slug;
    frame.dataset.flTheme=s.slug==='dark-glass'?'dark':'light';
    $('#recipe-style').textContent=recipeCSS(s);
    styleButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.look===s.slug)));
    $('#labnotes h2').textContent=s.name;
    $('#labnotes p').textContent=s.note;
    document.title=productIndex[id][0]+' · '+s.name+' · Foldline UI — CocaDeveloper';
    $('#next-design').href=urlFor(next);
    $('#combination').href=urlFor(id);
    $('#export-name').textContent=filename();
    if(updateURL)history.replaceState(history.state,'',urlFor(id));
    updateEditor();
  }
  styleButtons.forEach((b,i)=>b.onclick=()=>choose(stylesList[i]));
  choose(stylesList.find(s=>s.slug===requested)||stylesList.find(s=>s.slug===preferred[id])||stylesList[0],false);
  startStudio(id);
  switcher.onchange=()=>{location.hash=urlFor(switcher.value);};
  $('[data-reset]').onclick=()=>{
    $('.screen').innerHTML=layout(id);
    startStudio(id);
    notify('Example reset');
  };
  $('#combination').onclick=event=>{
    event.preventDefault();
    event.stopPropagation();
    copy(event.currentTarget.href);
  };
  const modal=$('.focus-stage'),anchor=$('#recipe-style');
  $('[data-focus-preview]').onclick=()=>{
    modal.append(frame);
    modal.showModal();
  };
  $('[data-close-preview]').onclick=()=>modal.close();
  modal.onclose=()=>{if(modal.isConnected)anchor.after(frame);};
  source.ontoggle=updateEditor;
  copies.forEach(b=>b.onclick=async()=>{
    const selected=style,content=code();
    try{
      await navigator.clipboard.writeText(content);
      notify(productIndex[id][0]+' · '+selected.name+' copied');
    }catch{
      if(!frame.isConnected||style!==selected)return;
      source.open=true;
      updateEditor();
      editor.focus();
      editor.select();
      editor.setSelectionRange(0,content.length);
      let copied=false;
      try{copied=document.execCommand('copy');}catch{}
      notify(copied?'Full code copied':'Code selected. Use Copy or download the HTML file.');
    }
  });
  download.onclick=()=>downloadHTML(code(),filename());
  async function enableExports(){
    try{
      pack=await loadExportKit();
      if(!frame.isConnected)return;
      copies.concat(download).forEach(b=>b.disabled=false);
      updateEditor();
    }catch{
      if(!frame.isConnected)return;
      const error=$('.export-error');
      error.innerHTML='Export assets could not load. <button class="fl-btn fl-compact">Retry</button>';
      error.firstElementChild.onclick=()=>{error.textContent='';enableExports();};
    }
  }
  enableExports();
}
