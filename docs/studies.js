// Each pair illustrates a specific design decision. All changes stay in this comparison.
const designLessons = [
  {
    id:'price', name:'Pricing', title:'Put the price beside the decision',
    problem:'The price hides among the specifications. “Continue” leaves the next step unclear.',
    fix:'Give the amount its own line and name the action. Both stay together as the title wraps.',
    tryIt:'Add the notebook to the sample bag. Can you see the price and the result at a glance?',
    link:'examples/checkout', target:'Order review',
    sample:after=>`
      <div class="ba-product">
        <div class="ba-still" aria-hidden="true"><div class="ba-book">F.<i></i></div></div>
        <div class="ba-details">
          <strong class="ba-name">Studio notebook</strong>
          <div class="ba-secondary">${after?'':'$28 · '}Indigo · A5 · Dotted paper</div>
          <div class="ba-purchase">${after?'<b>$28</b>':''}<button data-bag aria-pressed="false">${after?'Add to bag':'Continue'}</button></div>
        </div>
      </div>`
  },
  {
    id:'labels', name:'Field labels', title:'Keep the field name in view',
    problem:'A placeholder disappears when the field has a value. Two addresses look interchangeable.',
    fix:'Persistent labels distinguish sign-in from account recovery, including after autofill.',
    tryIt:'Clear the second address and enter a new one. Compare the two forms as you type.',
    link:'components/text-field', target:'Text field',
    sample:after=>`<div class="ba-pad"><strong class="ba-name">Email addresses</strong>
      ${['Sign-in email','Recovery email'].map((name,i)=>`<label class="ba-field">${after?name:''}
        <input type="email" aria-label="${name}" autocomplete="off" data-mirror="${i}" placeholder="${name}" value="${i?'studio':'alex'}@example.com"></label>`).join('')}</div>`
  },
  {
    id:'corners', name:'Corners', title:'Give nested corners a common center',
    problem:'The outer frame turns sharply while the photograph curves away. The gap widens at each corner.',
    fix:'Add the inset to the 12 px image radius to keep the curves parallel around the frame.',
    tryIt:'Adjust the inset and watch the outer curve. The photograph keeps its 12 px radius.',
    link:'foundations', target:'Foundations',
    sample:after=>`<div class="ba-landscape"><img alt="Green alpine valley" src="assets/scenes/trail.webp">
      <div class="ba-math">Outer radius <strong data-radius="${after?1:0}">${after?28:6} px</strong></div></div>`
  },
  {
    id:'evidence', name:'Evidence', title:'Make a redesign claim testable',
    problem:'The case study calls checkout better without identifying a change or supporting evidence.',
    fix:'Describe a specific revision, then propose a task that could show whether it helped.',
    tryIt:'Read the two case studies. Which one gives you enough information to run a usability test?',
    link:'examples/estimate', target:'Remodel estimate',
    sample:after=>`<div class="ba-pad ba-article"><div class="ba-kicker">CASE STUDY &nbsp; / &nbsp; 04</div>
      <h3>${after?'Delivery fees, shown earlier':'A better checkout'}</h3>
      <div class="ba-secondary">${after?'We put delivery charges beside the order total, one step before payment.':'We redesigned the final step to make shopping feel easier and faster.'}</div>
      <div class="ba-rule"></div>
      <b>${after?'Proposed test':'Takeaway'}</b><div>${after?'Ask shoppers how much they will pay before they open the payment step.':'The new experience gives shoppers a smoother path to payment.'}</div>
      </div>`
  },
  {
    id:'priority', name:'Actions', title:'Make the primary action unmistakable',
    problem:'Three filled buttons draw equal attention. Saving takes as much effort to find as canceling.',
    fix:'Use a solid fill for Save, a border for Preview and a quiet text action for Cancel.',
    tryIt:'Edit the sample title. Try Preview, then Save. Cancel restores the latest saved title.',
    link:'components/button-group', target:'Button group',
    sample:()=>`<div class="ba-pad"><strong class="ba-name">Project details</strong>
      <label class="ba-field">Project title<input type="text" maxlength="42" value="Lake house" autocomplete="off" data-mirror="project"></label>
      <div class="ba-actions">${['Cancel','Preview','Save'].map(name=>`<button data-draft="${name}">${name}</button>`).join('')}</div>
      </div>`
  },
  {
    id:'grouping', name:'Grouping', title:'Connect each metric to its label',
    problem:'All labels sit in one row and all values in another. Matching them requires backtracking.',
    fix:'Pair each result with its unit and label. Move the personal best outside the main comparison.',
    tryIt:'Find today’s running time, then the distance. Check the order again on a narrow screen.',
    link:'examples/overview', target:'Revenue dashboard',
    sample:after=>`<div class="ba-pad">
      <strong class="ba-name">Today’s run</strong>
      <div class="ba-route"><img alt="Alpine trail" src="assets/scenes/trail.webp"></div>
      ${after?`<div class="ba-results"><div>Distance<b>5 km</b></div><div>Time<b>24 min</b></div></div><div class="ba-best">${glyph('Zap',15)} Personal best</div>`:
      '<div class="ba-secondary">Distance · Time · Achievement</div><div class="ba-values">5 km · 24 min · Personal best</div>'}</div>`
  },
  {
    id:'navigation', name:'Navigation', title:'Keep the selected view visible',
    problem:'The headings look identical. Once the list changes, there is no visual cue for the active filter.',
    fix:'Keep the active name bold and underlined. This remains visible with reduced motion or in grayscale.',
    tryIt:'Select Recent, Saved or Shared. Move your pointer away and find the current view.',
    link:'components/tabs', target:'Tabs',
    sample:()=>`<div class="ba-pad"><strong class="ba-name">Files</strong>
      <div class="ba-views" role="group" aria-label="Document view">${['Recent','Saved','Shared'].map((n,i)=>`<button data-folder="${i}" aria-pressed="${i===1}">${n}</button>`).join('')}</div>
      <div data-docs>${studyDocuments(1)}</div></div>`
  },
  {
    id:'contrast', name:'Contrast', title:'Check the text against its fill',
    problem:'White type on peach falls below the 4.5 to 1 target for normal text. The label reads “Create account.”',
    fix:'A deeper orange keeps the same warm direction and makes the white label stand out.',
    tryIt:'Compare each contrast ratio with 4.5 to 1. Use the contrast lab to try a different color pair.',
    link:'foundations', target:'Contrast lab',
    sample:after=>{
      const bg=after?'#BC4600':'#FFBE98';
      return `<div class="ba-pad"><div class="ba-kicker">BUTTON TEXT &nbsp; / &nbsp; 14 PX</div>
      <div class="ba-specimen" style="background:${bg}">Create account</div>
      <div class="ba-math"><span>${bg}</span><b>${ratio('#FFFFFF',bg).toFixed(2)}:1</b></div>
      <div class="ba-rule"></div><div class="ba-secondary">White text · ${after?'Meets':'Below'} AA for normal text</div></div>`;
    }
  }
];
function studyDocuments(i){
  const names=[['Finish schedule','Lighting plan','Studio brief'],['Material list','Studio brief'],['Lighting plan','Inspiration board']];
  return names[i].map(name=>`<div class="ba-doc">${glyph('FileText',17)} ${name}</div>`).join('');
}
function studiesPage(){
  return intro('Before & after','Explore eight design decisions. Try both versions and see what changes.')+`
    <div class="ba" id="ba-workspace" data-side="after">
      <div class="ba-menu" role="group" aria-label="Choose a study">
        ${designLessons.map(item=>`<button type="button" data-study="${item.id}">${item.name}</button>`).join('')}
      </div>
      <div class="ba-tools">
        <label class="ba-select">Study
          <select aria-label="Choose a study">${designLessons.map((item,i)=>`<option value="${item.id}">0${i+1} · ${item.name}</option>`).join('')}</select>
        </label>
        <div class="ba-progress"></div>
        <div class="ba-controls"><button data-step="-1" aria-label="Previous study">${glyph('ArrowLeft',17)}</button>
          <button data-step="1" aria-label="Next study">${glyph('ArrowRight',17)}</button></div>
      </div>
      <h2 class="ba-heading" aria-live="polite"></h2>
      <div class="ba-toggle" role="group" aria-label="Comparison">
        <button aria-pressed="false" data-compare="before">Before</button>
        <button aria-pressed="true" data-compare="after">After</button>
      </div>
      <div class="ba-comparison"></div>
      <div class="ba-extra"></div>
      <div class="ba-feedback" role="status"></div>
      <div class="ba-task"></div>
    </div>`;
}
function setupStudies(){
  const root=document.getElementById('ba-workspace');
  const find=q=>root.querySelector(q), each=(q,cb)=>root.querySelectorAll(q).forEach(cb);
  const select=find('select'),feedback=find('.ba-feedback');
  let index=0,savedTitle='Lake house';
  function show(id,changeURL=true){
    index=Math.max(0,designLessons.findIndex(item=>item.id===id));
    const item=designLessons[index];
    root.dataset.lesson=select.value=item.id;
    savedTitle='Lake house';
    root.style.removeProperty('--ba-inset');
    feedback.textContent='';
    if(changeURL)history.replaceState(history.state,'','#studies/'+item.id);
    each('[data-study]',btn=>btn.setAttribute('aria-pressed',String(btn.dataset.study===item.id)));
    find('.ba-progress').textContent='Study 0'+(index+1)+' / 08';
    find('.ba-heading').textContent=item.title;
    find('.ba-comparison').innerHTML=[false,true].map(after=>`
      <figure class="ba-figure" data-version="${after?'after':'before'}">
        <div class="ba-stage">
          <div class="ba-sample">${item.sample(after)}</div>
        </div>
        <figcaption><strong>${after?'After':'Before'}</strong><span>${after?item.fix:item.problem}</span></figcaption>
      </figure>`).join('');
    find('.ba-extra').innerHTML=item.id==='corners'?`<label>Inset <input type="range" min="6" max="26" value="16" id="ba-inset"><output for="ba-inset">16 px</output></label>`:'';
    find('.ba-task').innerHTML=`<div><strong>Try it</strong><span>${item.tryIt}</span></div>
      <a href="#${item.link}">${item.target} ${glyph('ArrowRight',16)}</a>`;
  }
  root.onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    const d=btn.dataset;
    if(d.study)show(d.study);
    if(d.step)show(designLessons[(index+Number(d.step)+designLessons.length)%designLessons.length].id);
    if(d.compare){
      root.dataset.side=d.compare;
      each('[data-compare]',b=>b.setAttribute('aria-pressed',String(b===btn)));
    }
    if(d.bag!==undefined){
      const added=btn.getAttribute('aria-pressed')!=='true';
      each('[data-bag]',b=>{
        b.setAttribute('aria-pressed',String(added));
        b.textContent=added?'Remove':b.closest('[data-version="after"]')?'Add to bag':'Continue';
      });
      feedback.textContent=added?'Sample bag · 1 notebook · $28':'Sample bag empty';
    }
    if(d.draft){
      const field=find('[data-mirror="project"]');
      if(d.draft==='Cancel'){
        each('[data-mirror]',el=>el.value=savedTitle);
        feedback.textContent='Last saved title restored.';
      }else if(!field.value.trim())feedback.textContent='Enter a project title.';
      else if(d.draft==='Preview')feedback.textContent='Title preview · '+field.value.trim();
      else{
        savedTitle=field.value.trim();
        feedback.textContent='Saved in this example · '+savedTitle;
      }
    }
    if(d.folder!==undefined){
      each('[data-folder]',b=>b.setAttribute('aria-pressed',String(b.dataset.folder===d.folder)));
      each('[data-docs]',el=>el.innerHTML=studyDocuments(Number(d.folder)));
    }
  };
  root.oninput=e=>{
    const field=e.target;
    if(field.id==='ba-inset'){
      const gap=Number(field.value);
      root.style.setProperty('--ba-inset',gap+'px');
      find('.ba-extra output').textContent=gap+' px';
      find('[data-radius="1"]').textContent=gap+12+' px';
    }
    if(field.dataset.mirror!==undefined){
      each('[data-mirror]',el=>{if(el!==field&&el.dataset.mirror===field.dataset.mirror)el.value=field.value;});
      feedback.textContent='';
    }
  };
  select.onchange=()=>show(select.value);
  show(location.hash.split('/')[1],false);
}
