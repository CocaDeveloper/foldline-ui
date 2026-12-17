// Chapters have permanent links. Only the review checklist stores local progress.
const chapters={
  start:['Quick start','Zap',guideStart],
  components:['Using components','Component',guideParts],
  styles:['Choosing a style','Palette',guideStyles],
  review:['Review checklist','CheckCheck',guideChecks],
  codex:['Design with Codex','CodeXml',guidePrompt],
  research:['Research notes','BookOpen',guideResearch]
};
const reviewPoints=[
  'Name the primary task in one sentence. Check that the first heading and action support it.',
  'Place units, price and other conditions next to the choice they affect.',
  'Tab through the entire flow. Keep focus visible and return it after closing a dialog.',
  'Check text contrast in both themes. Pair every status color with a word or symbol.',
  'Test long names and large numbers at 320 px wide and at 200% zoom.',
  'Try empty, loading, error and success states. Preserve valid entries after an error.',
  'Enable reduced motion. Verify that actions still have visible feedback.'
];
const guideTarget=id=>Object.hasOwn(chapters,id)?id:'start';
function guides(id){
  const key=guideTarget(id),items=Object.entries(chapters),index=Object.keys(chapters).indexOf(key);
  const [name,,body]=chapters[key];
  const adjacent=(i,prev=false)=>items[i]?`<a href="#guide/${items[i][0]}" class="textlink">${prev?glyph('ArrowLeft',16):''}${items[i][1][0]}${prev?'':glyph('ArrowRight',16)}</a>`:'<span></span>';
  document.title=name+' · Guides · Foldline UI';
  return intro('Design guides','Build your first screen, choose a visual style and check the details before you ship.')+
  `<div class="gd-layout">
    <nav class="gd-rail" aria-label="Guide chapters">
      ${items.map(([slug,[label,icon]])=>`<a href="#guide/${slug}" ${slug===key?'aria-current="page"':''}>${glyph(icon,18)}${label}${glyph('ChevronRight',15)}</a>`).join('')}
      <select id="gd-select" class="fl-input" aria-label="Choose a chapter">${items.map(([slug,[label]],i)=>`<option value="${slug}" ${slug===key?'selected':''}>0${i+1} · ${label}</option>`).join('')}</select>
    </nav>
    <article class="gd-article"><div class="gd-heading"><h2>${name}</h2><span class="mono">0${index+1} / 0${items.length}</span></div>
      ${body()}
      <nav class="gd-next" aria-label="Other chapters">${adjacent(index-1,true)}${adjacent(index+1)}</nav>
    </article>
  </div>`;
}

function guideStart(){
  return `<p>Try a style on this booking card. Open the full example to change the group size, then use <strong>Copy full code</strong> to take the entire screen with you.</p>
  <div class="gd-feature">
    <div class="gd-postcard" data-postcard="editorial">
      <img src="assets/scenes/trail.webp" alt="A hiker overlooking the Dolomites">
      <div><span>ITALY &nbsp; / &nbsp; GUIDED HIKE</span><h3>The Dolomites</h3><p>8 km &nbsp; · &nbsp; 4 hours &nbsp; · &nbsp; Moderate</p>
      <a class="gd-open" href="#examples/trail/editorial">Open example ${glyph('ArrowUpRight',16)}</a></div>
    </div>
    <div role="group" aria-label="Try a card style" class="gd-tabs">${[1,0,3].map(i=>`<button data-post="${stylesList[i].slug}" aria-pressed="${i===1}">${stylesList[i].name}</button>`).join('')}</div>
  </div>
  <h3>Install the components</h3>
  <p>Save the two files below beside your HTML. The stylesheet handles appearance. The script adds behavior for toggles, dialogs, tabs and other interactive controls.</p>
  <div class="gd-files">${['foldline.css','foldline.js'].map(file=>`<a href="./${file}" download>${glyph('FileCode2')}${file}${glyph('Download',16)}</a>`).join('')}</div>
  <p>Add the links and a themed wrapper. Press the button to check the selected state.</p>
  <div class="gd-demo"><button class="fl-btn fl-secondary" type="button" data-fl-toggle aria-pressed="false">Favorite</button></div>
  ${codeBlock(`<link rel="stylesheet" href="./foldline.css">
<script defer src="./foldline.js"></script>

<main class="fl" data-fl-theme="light">
  <button class="fl-btn fl-secondary" type="button"
          data-fl-toggle aria-pressed="false">Favorite</button>
</main>`)}
  <p>Switch <code>data-fl-theme</code> to <code>dark</code> for a dark surface. To use a complete sample offline, choose <strong>Download HTML</strong> in the style lab.</p>`;
}
function guideParts(){
  const snippet=`<div class="fl fl-stack" data-fl-theme="light">
  <label class="fl-field" for="contact-email">Email address
    <input id="contact-email" class="fl-input" type="email"
           placeholder="you@example.com" autocomplete="email"
           required data-fl-validate aria-describedby="contact-help">
  </label>
  <span id="contact-help" class="fl-help" aria-live="polite"></span>
</div>`;
  return `<p>Start with a field that keeps its label visible. Type an incomplete address. Finish it to clear the error while the label stays in place.</p>
    <div class="gd-demo gd-light" data-fl-theme="light">${snippet}</div>${codeBlock(snippet)}
    <h3>Compose a screen</h3><p>Keep the field and its message together. Give each copy a unique ID and update its label and <code>aria-describedby</code> reference. In a form, also check the value on submission.</p>
    ${link('components/validation','Explore validation states')}`;
}
function guidePicker(){
  return `<div class="gd-picker">
    <label class="fl-field">Example<select class="fl-input" id="gd-project">${keys.map(id=>`<option value="${id}">${productIndex[id][0]}</option>`).join('')}</select></label>
    <label class="fl-field">Style<select class="fl-input" id="gd-style">${stylesList.map(s=>`<option value="${s.slug}" ${s.slug===preferred[keys[0]]?'selected':''}>${s.name}</option>`).join('')}</select></label>
  </div>`;
}
function guideStyles(){
  return `<p>Choose a task first. Try two styles on the same data and compare which one makes the next step easier to find.</p>${guidePicker()}
    <div id="gd-output" aria-live="polite"></div>
    <h3>Compare the same decision</h3><p>For a booking, look for the total. For a dashboard, find the time interval. Set the preview to Narrow and check the same information again. Keep the version that preserves both context and action.</p>
    ${link('studies/priority','See a primary action study')}`;
}
function guideChecks(){
  return `<p>Run these checks on one complete flow. Your progress stays in this browser when local storage is available.</p>
    <div class="gd-progress"><progress class="fl-progress" max="${reviewPoints.length}" value="0" aria-label="Review progress"></progress><output id="checked"></output></div>
    <div class="gd-checks">${reviewPoints.map(t=>`<label class="fl-check"><input type="checkbox" data-check><span>${t}</span></label>`).join('')}</div>
    <div class="fl-row fl-between"><button class="fl-btn fl-secondary" id="gd-reset">${glyph('RotateCcw',16)} Reset</button><button class="fl-btn" id="gd-copy">${glyph('Copy',16)} Copy review</button></div>`;
}
function guidePrompt(){
  return `<p>Choose a screen and a style. Copy the tailored brief into Codex with your screenshot and project files.</p>${guidePicker()}
    <div id="gd-output"></div><p>Include the component library and its integration notes so the implementation can reuse the existing classes.</p>
    <a href="${repoURL}/tree/main/.agents/skills/foldline-ui" class="textlink">Open the Codex skill ${glyph('ArrowUpRight',16)}</a>`;
}
function guideResearch(){
  return `<p>Each study starts with a practical question. Use these examples to test the reasoning against a screen of your own.</p>
  ${[
    ['Can the customer see the full price?','Move cost, quantity and the action into one visual group. Check what happens when the quantity changes.','studies/price','Compare the layouts'],
    ['Does the interface survive an error?','Keep the field label in place and put recovery instructions beside the input. Check the order with a keyboard.','studies/labels','Try the form'],
    ['How much contrast is enough?','Test text against the actual surface in each theme. For a translucent card, check the brightest and darkest parts of the image behind it.','foundations','Open Foundations']
  ].map(([h,p,path,label])=>`<h3>${h}</h3><p>${p}</p>${link(path,label)}`).join('')}
  <hr><a href="${repoURL}/blob/main/guide/research.md" class="textlink">Read the annotated sources ${glyph('ArrowUpRight',16)}</a>`;
}
function setupGuide(id){
  $('#gd-select').onchange=e=>location.hash='guide/'+e.target.value;
  const key=guideTarget(id);
  for(const btn of document.querySelectorAll('[data-post]'))btn.onclick=()=>{
    const card=$('.gd-postcard');
    card.dataset.postcard=btn.dataset.post;
    $('.gd-open').href='#examples/trail/'+btn.dataset.post;
    document.querySelectorAll('[data-post]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)card.lastElementChild.animate([{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:245});
  };
  if(key==='review'){
    const inputs=[...document.querySelectorAll('[data-check]')];
    try{const saved=JSON.parse(localStorage.getItem('foldline.review')||'[]');inputs.forEach((el,i)=>el.checked=saved[i]===true);}catch{}
    function report(){
      const done=inputs.filter(el=>el.checked).length;
      $('.gd-progress progress').value=done;
      $('#checked').textContent=done+' of '+inputs.length+' checks';
      try{localStorage.setItem('foldline.review',JSON.stringify(inputs.map(el=>el.checked)));}catch{}
    }
    inputs.forEach(el=>el.onchange=report);
    $('#gd-reset').onclick=()=>{inputs.forEach(el=>el.checked=false);report();};
    $('#gd-copy').onclick=()=>copy('Foldline UI review\n'+inputs.map((el,i)=>(el.checked?'- [x] ':'- [ ] ')+reviewPoints[i]).join('\n'));
    report();
  }
  if($('#gd-project')){
    function update(){
      const id=$('#gd-project').value,s=stylesList.find(item=>item.slug===$('#gd-style').value);
      const [title,,,task,note]=productIndex[id];
      const href='#styles/'+id+'/'+s.slug;
      const brief=`Redesign the ${title.toLowerCase()} screen using Foldline UI in the ${s.name} style.

Main task
${task}

Design direction
${s.note}
${note}

Preserve existing behavior and data. Use the component library where it fits. Show the default, empty and error states that apply to this screen. Explain one before-and-after change.

Verify keyboard navigation, visible focus, contrast and reduced motion. Test at 320, 768 and 1440 px. Report what you tested and what still needs review.`;
      $('#gd-output').innerHTML=key==='codex'?codeBlock(brief,'Prompt'):
        `<div class="gd-recipe" style="background:${s.panel};color:${s.ink};border-radius:${s.radius}px;border:${s.border};box-shadow:${s.shadow}">
          <span class="mono" style="color:${s.muted}">${displayFaces[s.slug]} &nbsp; / &nbsp; ${s.radius}px corners</span>
          <h3 style="font-family:'${displayFaces[s.slug]}',${s.font};font-weight:${s.slug==='editorial'?400:700}">${title}</h3>
          <p style="color:${s.ink}">${note}</p>
          <a class="fl-btn" style="background:${s.action};color:${s.on};border-radius:${s.radius}px" href="${href}">Try ${s.name} ${glyph('ArrowRight',16)}</a>
        </div><p>${s.note}</p>`;
    }
    $('#gd-project').onchange=$('#gd-style').onchange=update;
    update();
  }
}
