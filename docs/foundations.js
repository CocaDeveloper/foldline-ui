/* Foundations is a live view of the same tokens used by the components. */
function foundations(){
  const parts=['Typography','Colors','Contrast','Spacing','Corners','Motion'];
  const nav=parts.map(name=>`<button data-jump="${name.toLowerCase()}">${name}</button>`).join('');
  const action=(id,icon,text)=>`<button class="fd-button" id="${id}">${glyph(icon,15)} ${text}</button>`;
  const block=(n,name,description,content,button='')=>`<section class="fd-block" aria-labelledby="fd-${parts[n-1].toLowerCase()}">
    <div class="fd-section-title"><div><h2 tabindex="-1" id="fd-${parts[n-1].toLowerCase()}">${name}</h2><p>${description}</p></div>${button}</div>
    ${content}</section>`;
  const slider=(key,name,min,max,step)=>`<label class="fd-control"><span>${name}<span data-value="${key}"></span></span><input type="range" id="fd-${key}" min="${min}" max="${max}" step="${step}"></label>`;
  const roles=Object.keys(T.type).map(name=>`<option value="${name}">${name[0].toUpperCase()+name.slice(1)}</option>`).join('');
  const type=`<div class="fd-type">
      <div class="fd-preview">
        <div class="fd-kicker"><span id="fd-family-name"></span><span id="fd-style-name"></span></div>
        <div class="fd-plate"><div id="fd-specimen" tabindex="0" role="region" aria-label="Type preview"></div></div>
        <div class="fd-kicker"><span id="fd-size-line"></span><span id="fd-track-line"></span></div>
      </div>
      <div class="fd-inspector">
        <label class="fd-control">Sample text<input id="fd-text" type="text" maxlength="90" value="Form follows function." autocomplete="off"></label>
        <div class="fd-pair">
          <label class="fd-control">Typeface<select id="fd-family">
            <option value="Manrope, system-ui, sans-serif" data-weight="700">Manrope</option>
            <option value="Inter, system-ui, sans-serif">Inter</option>
            <option value="Fraunces, Georgia, serif" data-weight="400">Fraunces</option>
            <option value="Fraunces, Georgia, serif" data-weight="400" data-italic>Fraunces italic</option>
            <option value="Space Grotesk, system-ui, sans-serif" data-weight="700">Space Grotesk</option>
            <option value="DM Mono, ui-monospace, monospace" data-weight="400">DM Mono</option>
            <option value="Georgia, serif">Georgia</option>
            <option value="ui-monospace, monospace">Monospace</option>
          </select></label>
          <label class="fd-control">Weight<select id="fd-weight"><option value="400">Regular</option><option value="700">Bold</option></select></label>
        </div>
        ${slider('size','Size',12,108,1)}
        ${slider('leading','Line height',0.9,2,0.01)}
        ${slider('tracking','Letter spacing',-0.1,0.1,0.001)}
        <div class="fd-row">${action('fd-reset','RotateCcw','Reset')}${action('fd-copy-type','Copy','Copy CSS')}</div>
      </div>
    </div>
    <div class="fd-scale">
      <div class="fd-row"><label for="fd-role">Type preset</label><select id="fd-role">${roles}</select></div>
      <p>Presets set size and spacing. Single-weight fonts lock the weight control.</p>
    </div>`;
  const color=`<div class="fd-row fd-format"><span id="fd-theme"></span><label>Copy as <select id="fd-format"><option value="var">CSS variable</option><option value="hex">Hex value</option></select></label></div>
    <div id="tokens"></div>`;
  const picker=(id,label,value)=>`<label class="fd-control">${label}<span class="fd-picker"><input type="color" id="${id}" value="${value}"><span id="fd-${id}-value"></span></span></label>`;
  const contrast=`<div class="fd-contrast">
      <div id="contrast-preview"><span>Stay curious.</span>How easy is this sentence to read?</div>
      <div class="fd-inspector">
        <output id="ratio" aria-live="polite"></output>
        <div class="fd-pair">${picker('fg','Text','#221b08')}${picker('bg','Surface','#ffda77')}</div>
        <div class="fd-row">${action('fd-swap','RotateCcw','Swap colors')}${action('fd-copy-pair','Copy','Copy CSS')}</div>
      </div>
    </div>`;
  const spacing=`<div class="fd-spacing">${Object.entries(T.space).map(([key,value])=>`<button data-variable="--fl-space-${key}" title="Copy var(--fl-space-${key})"><span>space-${key}</span><b style="width:${value}px"></b><span>${value}px</span>${glyph('Copy',14)}</button>`).join('')}</div>`;
  const corners=`<div class="fd-corners">${Object.entries(T.radius).map(([key,value])=>`<button data-variable="--fl-radius-${key}" title="Copy var(--fl-radius-${key})"><span style="border-radius:${value}px"></span><span>${key}</span><small>${value}px</small>${glyph('Copy',14)}</button>`).join('')}</div>`;
  const purposes={quick:'Button press',standard:'Tab selection',slow:'Panel reveal'};
  const motion=`<div class="fd-motion">${Object.entries(T.duration).map(([key,value])=>`<div>
    <button data-variable="--fl-duration-${key}" title="Copy var(--fl-duration-${key})">${key} · ${value}ms ${glyph('Copy',14)}</button>
    <span class="fd-track" aria-hidden="true"><i style="--fd-time:${value}ms"></i></span>
    <span>${purposes[key]}</span></div>`).join('')}</div>
    <p class="fd-reduced">Reduced motion is on. The markers move instantly.</p>`;
  return intro('Foundations','Try the type scale, test contrast and copy the values behind each interface.')+`<div class="fd">
    <div class="fd-nav" role="group" aria-label="Jump to a foundation">${nav}</div>
    ${block(1,'Type playground','See how size, weight and spacing change the same words.',type)}
    ${block(2,'Color roles','Choose a swatch to copy it. Switch the site theme to compare palettes.',color,action('fd-copy-all','Copy','Copy palette'))}
    ${block(3,'Contrast lab','Aim for 4.5 to 1 for regular text and 3 to 1 for large text at level AA.',contrast)}
    ${block(4,'Spacing','Use smaller gaps within groups and larger gaps between them. Select any row to copy its CSS variable.',spacing)}
    ${block(5,'Corner radius','Choose a shape to copy its radius. A pill rounds to half the height of a wide button.',corners)}
    ${block(6,'Motion','Play the three durations together. Select a timing to copy its variable.',motion,action('fd-play','Play','Play motion'))}
  </div>`;
}

function renderTokens(){
  const theme=currentTheme(),tokens=$('.fd #tokens');
  if(!tokens)return;
  $('#fd-theme').textContent=theme==='dark'?'Dark palette':'Light palette';
  tokens.innerHTML=Object.entries(T.themes[theme]).map(([key,value])=>`<button data-paint="${key}" aria-label="Copy ${key}, ${value}">
      <span style="background:${value}"></span><strong>${key}</strong><span>${value}</span>${glyph('Copy',15)}</button>`).join('');
}

function setupLab(){
  const el=id=>document.getElementById('fd-'+id);
  const root=$('.fd');
  const preview=el('specimen');
  const selected=id=>el(id).selectedOptions[0].textContent;
  const range=id=>Number(el(id).value);
  const present=(id,text)=>{
    root.querySelector(`[data-value="${id}"]`).textContent=text;
    el(id).setAttribute('aria-valuetext',text);
  };
  const typeStyle=()=>({
    'font-family':el('family').value,'font-weight':el('weight').value,
    'font-style':el('family').selectedOptions[0].hasAttribute('data-italic')?'italic':'normal',
    'font-size':range('size')/16+'rem','line-height':el('leading').value,
    'letter-spacing':el('tracking').value+'em'
  });
  const refreshType=()=>{
    const fixed=el('family').selectedOptions[0].dataset.weight;
    el('weight').disabled=Boolean(fixed);
    if(fixed)el('weight').value=fixed;
    const data=typeStyle();
    preview.textContent=el('text').value||'Aa';
    for(const [key,value] of Object.entries(data))preview.style.setProperty(key,value);
    const custom=T.type[el('role').value].some((v,i)=>v!==range(['size','leading','tracking'][i]));
    el('style-name').textContent=custom?'Custom':selected('role');
    el('family-name').textContent=selected('family')+' · '+selected('weight');
    el('size-line').textContent=el('size').value+' px / '+el('leading').value;
    el('track-line').textContent=data['letter-spacing'];
    present('size',el('size').value+' px');
    present('leading',el('leading').value);
    present('tracking',data['letter-spacing']);
  };
  const loadType=()=>{
    const [size,leading,tracking]=T.type[el('role').value];
    el('size').value=size;
    el('leading').value=leading;
    el('tracking').value=tracking;
    el('weight').value=size>16?'700':'400';
    refreshType();
  };
  const reset=()=>{
    el('text').value=el('text').defaultValue;
    el('family').selectedIndex=0;
    el('role').value=matchMedia('(max-width: 540px)').matches?'heading':'display';
    loadType();
  };
  el('role').onchange=loadType;
  el('reset').onclick=reset;
  for(const key of ['size','leading','tracking','family','text','weight'])el(key).oninput=refreshType;
  el('copy-type').onclick=()=>copy(Object.entries(typeStyle()).map(([prop,v])=>prop+': '+v+';').join('\n'));
  reset();

  renderTokens();
  $('#tokens').onclick=event=>{
    const swatch=event.target.closest('[data-paint]');
    if(!swatch)return;
    const key=swatch.dataset.paint;
    copy(el('format').value==='hex'?T.themes[currentTheme()][key]:'var(--fl-'+key+')');
  };
  el('copy-all').onclick=()=>{
    const theme=currentTheme();
    const declarations=Object.entries(T.themes[theme]).map(([k,v])=>'  --fl-'+k+': '+v+';');
    copy('[data-fl-theme="'+theme+'"] {\n'+declarations.join('\n')+'\n}');
  };
  const fg=$('#fg'),bg=$('#bg');
  const showContrast=()=>{
    const a=fg.value,b=bg.value,r=ratio(a,b);
    el('bg-value').textContent=b.toUpperCase();
    el('fg-value').textContent=a.toUpperCase();
    $('#ratio').textContent=`${r.toFixed(2)}:1 · ${r>=4.5?'AA normal text':r>=3?'AA large text only':'Low contrast'}`;
    $('#contrast-preview').style.cssText=`color:${a};background:${b}`;
  };
  fg.oninput=bg.oninput=showContrast;
  el('swap').onclick=()=>{[fg.value,bg.value]=[bg.value,fg.value];showContrast();};
  el('copy-pair').onclick=()=>copy('color: '+fg.value+';\nbackground-color: '+bg.value+';');
  showContrast();
  el('play').onclick=()=>root.querySelector('.fd-motion').classList.toggle('fd-end');
  root.querySelectorAll('[data-jump]').forEach(button=>button.onclick=()=>{
    const target=el(button.dataset.jump);
    target.focus({preventScroll:true});
    target.closest('section').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
}
