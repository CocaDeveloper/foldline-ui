// Synthetic records. Only the selected screen and its dependencies are exported.
const optionsFor=(name,id,options)=>`<label class="fl-field">${name}<select class="fl-input" id="${id}">${options.map(o=>`<option>${o}</option>`).join('')}</select></label>`;
const rangeFor=(label,id,start,end,value)=>`<label class="fl-field">
  <span class="pair">${label}<b class="metric" id="${id}-value" aria-hidden="true">${value}</b></span>
  <input class="fl-range" type="range" id="${id}" min="${start}" max="${end}" value="${value}">
</label>`;
const storyChapters=[
  ['The connection','At the last platform, a stranger leaves a ticket for tomorrow.'],
  ['A window seat','An old photograph reveals who boarded at the previous stop.'],
  ['First light','With the city waking up, she makes her choice.']
];
const quests=[
  ['Beyond the gate','Find the lantern at the north gate.','120 XP'],
  ['Wildflower trail','Collect five flowers along the path.','80 XP'],
  ['The silent tower','Talk to the keeper on the east bridge.','160 XP']
];
const serviceData=[['API','Operational','61 ms',1],['Storage','Degraded','380 ms',2],['Rendering','Operational','92 ms',3]];

function layout(id){
  const action=text=>`<button class="fl-btn" id="proceed">${text}</button><output id="outcome" role="status"></output>`;
  const stack=(title,content)=>`<div class="control-panel fl-stack"><h2>${title}</h2>${content}</div>`;
  const modes=(names,group)=>`<div class="demo-options" role="group" aria-label="${group}">${names.map((name,i)=>`<button type="button" aria-pressed="${i===0}">${name}</button>`).join('')}</div>`;
  switch(id){
    case 'showroom':
    case 'kiosk':{
      const kiosk=id==='kiosk';
      return `${kiosk?'':`<div class="interior">
        ${scene('room','Walnut cabinetry with a marble island and black pendant light')}
        <div>${ribbon} COLLECTION 01</div><h2>Wood &amp; stone</h2></div>`}
        <div class="fl-stack selection">
          <div class="selection-head"><h2>${kiosk?'Compare surfaces':'Build a sample set'}</h2><span id="sample-count" class="metric">0 / 2</span></div>
          <div class="materials">${materials.map(([n,x],i)=>`<button aria-label="${n}" aria-pressed="false" data-material="${i}">
            <span style="background:${x}">${glyph('Check',18)}</span><strong>${n}</strong>
            <small>${['Satin · Oak','Honed · Stone','Oil · Walnut','Matte · Stone'][i]}</small>
          </button>`).join('')}</div>
          <div class="sample-footer"><div id="comparison" aria-live="polite"></div>${action(kiosk?'Finish selection':'Review samples')}</div>
        </div>`;
    }
    case 'kitchen':return `<div class="paired">
      <div class="workbench">
        ${modes(['Elevation','Plan'],'Drawing view')}
        <div id="drawing"></div>
        <div class="drawing-caption">B24 <span>24 in wide · 24 in deep</span></div>
      </div>
      ${stack('Base cabinets',
        `<div class="finish-input">${optionsFor('Finish','finish',['White oak','Walnut','Sage','Chalk'])}<span id="finish-swatch"></span></div>`+
        rangeFor('Cabinet count','count',2,6,4)+
        '<output id="measure"></output>'+action('Save configuration'))}
    </div>`;
    case 'cutting':return `<div class="paired">
      <div class="cutmat">
        <div class="drawing-caption">Sheet 01 <span id="orientation"></span></div>
        <div id="drawing"></div>
        <div class="usage"><div class="pair"><span>Material used</span><b id="yield-label"></b></div><div><span id="yield-bar"></span></div></div>
      </div>
      ${stack('48 × 96 in sheet',
        rangeFor('Panel width (in)','pw',10,36,23)+rangeFor('Panel height (in)','ph',10,42,15)+
        `<output id="measure"></output><button id="turn" class="fl-btn fl-secondary">${glyph('RotateCcw',16)} Rotate panels 90°</button>
        <small class="fl-help">Uniform grid only. This concept omits blade width, grain and trim allowances.</small>`)}
    </div>`;
    case 'print':return `<div class="paired">
      <div class="clay"><div id="drawing"></div><div class="object-tag" id="print-size"></div></div>
      ${stack('Flute vase',
        `<span class="fl-help">A spiral of fine PLA ribs, made for dried stems.</span>
        <fieldset class="color-choices"><legend>Color <strong id="color-name"></strong></legend>
        ${[['Clay','#bb5534'],['Moss','#536247'],['Ink','#38363e'],['Sand','#debc99']].map(([name,c],i)=>
          `<label title="${name}"><input type="radio" name="color" aria-label="${name}" data-shade="${name}" value="${c}" style="--shade:${c}" ${i===0?'checked':''}></label>`).join('')}</fieldset>
        ${optionsFor('Height','height',['16 cm','22 cm','28 cm'])}
        <div class="purchase-line"><output id="measure"></output>${action('Add to bag')}</div>`)}
    </div>`;
    case 'trail':return `<div class="travel-hero">
      ${scene('trail','Hiker on a ridge in the Italian Dolomites')}<span>ITALY · GUIDED HIKE</span></div>
      ${stack('The Dolomites',`<div class="route-facts"><span>8 km</span><span>4 hours</span><span>Moderate</span></div>
        <div class="booking-fields">${optionsFor('Departure','date',['June 10','June 14','June 22'])}${optionsFor('Hikers','people',[1,2,3,4,5,6])}</div>
        <div class="pair trip-rate"><span>Guide included</span><strong>$86 per person</strong></div>
        ${action('Reserve')}`)}`;
    case 'service':return stack('Book a visit',`<div class="address-line">${glyph('Box',20)}<div><strong>48 Orchard Lane</strong><small>Kitchen · Home visit</small></div></div>
      ${optionsFor('Service','trade',['Plumbing','Electrical','Appliance repair'])}
      <div class="appointment"><strong>${glyph('CalendarDays',17)} Thursday, June 10</strong>
      ${modes(['9:00 AM','11:00 AM','2:00 PM'],'Appointment time')}</div>
      <div class="receipt" id="visit" aria-live="polite"></div>${action('Confirm visit')}`);
    case 'film':
    case 'realm':{
      const isFilm=id==='film',items=isFilm?storyChapters:quests;
      return `<div class="cinema">
        ${scene(id,isFilm?'A passenger looks through a rain-streaked window':'A traveler looks out over a green valley')}
        <span>${isFilm?'ORIGINAL SERIES　 /　 DRAMA':'CHAPTER I　 /　 QUESTS'}</span>
        <h2>${isFilm?'Last Train':'The Sunlit Vale'}</h2>
        <div class="story-meta">${isFilm?'3 episodes · 3 minutes':'3 quests · 360 XP available'}</div>
        </div>
        <div class="story"><div class="chapters" role="group" aria-label="${isFilm?'Episodes':'Quests'}">
          ${items.map(([n],i)=>`<button data-chapter="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${n}${glyph('ChevronRight',16)}</button>`).join('')}
        </div><div class="fl-stack"><div id="plot" aria-live="polite"></div>${action(isFilm?'Add to watchlist':'Track quest')}</div></div>`;
    }
    case 'estimate':return `<div class="fl-row fl-between"><h2>Kitchen remodel</h2><span class="mono">ESTIMATE 018</span></div>
      <div class="pair estimate-head"><span>Scope of work</span><span>Amount · USD</span></div>
      <div class="scope-list">${[['Base cabinets',3360,'8 units × $420'],['Countertops',2100,'42 sq ft × $50'],['Installation',960,'8 units × $120']].map(([n,c,detail])=>
        `<label class="fl-check item"><input type="checkbox" value="${c}" checked><span>${n}<small>${detail}</small></span><strong>${cash(c)}</strong></label>`).join('')}</div>
      <div id="estimate" class="receipt" aria-live="polite"></div>${action('Review estimate')}`;
    case 'server':return `<div class="fl-row fl-between"><h2>Service health</h2>
      <label class="fl-check"><input type="checkbox" id="incidents" class="fl-switch" role="switch">Incidents only</label></div>
      <div class="health-banner">${glyph('CircleAlert',22)}<div><strong>1 degraded service</strong><small>Storage writes are delayed</small></div><span class="mono">14:30 UTC</span></div>
      <div class="health-label">Response times · Last 30 minutes</div>
      <div id="health" aria-live="polite"></div>`;
    default:return example(id);
  }
}

// The live preview and exported page call the same initializer.
function mountScreen(id,initialize){
  const el=s=>document.getElementById(s),screen=document.querySelector('.screen');
  const action=el('proceed'),out=el('outcome');
  const draw=html=>el('drawing').innerHTML=html;
  const display=msg=>out.textContent=msg;
  const bind=update=>{screen.oninput=()=>{if(out)display('');update();};update();};
  initialize({id,el,screen,action,out,draw,display,bind});
}
const studioScreens = {
  kiosk: function kioskScreen({id,el,screen,action,display}){
    const buttons=[...screen.querySelectorAll('[data-material]')],chosen=new Set();
    function refresh(){
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(chosen.has(i))));
      action.disabled=!chosen.size;
      el('sample-count').textContent=chosen.size+' / 2';
      el('comparison').textContent=chosen.size?[...chosen].map(i=>materials[i][0]).join(' + '):'Choose up to two samples.';
    }
    buttons.forEach((b,i)=>b.onclick=()=>{
      if(chosen.has(i))chosen.delete(i);
      else if(chosen.size===2){ display('Remove a sample before choosing another.');return; }
      else chosen.add(i);
      display('');refresh();
    });
    action.onclick=()=>{
      display('Sample list · '+el('comparison').textContent);
      if(id==='kiosk'){chosen.clear();refresh();}
    };
    refresh();
  },
  kitchen: function kitchenScreen({el,screen,action,draw,display,bind}){
    let view='elevation';
    const modes=[...screen.querySelectorAll('.demo-options button')];
    function update(){
      const count=Number(el('count').value),wood=['#cfaa7f','#916042','#949e86','#ede9df'][el('finish').selectedIndex];
      el('finish-swatch').style.backgroundColor=wood;
      el('count-value').textContent=count;
      draw(cabinets(count,wood,view));
      el('measure').textContent=`${count} × 24 in · ${count*24} in total`;
    }
    modes.forEach((b,i)=>b.onclick=()=>{
      modes.forEach(m=>m.setAttribute('aria-pressed',String(m===b)));
      view=i?'plan':'elevation';update();
    });
    bind(update);
    action.onclick=()=>display('Saved in this demo · '+el('finish').value+' · '+el('measure').textContent);
  },
  cutting: function cuttingScreen({el,draw,bind}){
    let turned=false;
    const plan=()=>{
      const w=Number(el('pw').value),h=Number(el('ph').value);
      const [a,b]=turned?[h,w]:[w,h],cols=Math.floor(96/a),rows=Math.floor(48/b),n=cols*rows;
      const use=(100*n*a*b/4608).toFixed(1)+'%';
      draw(sheet(a,b));
      el('pw-value').textContent=w;
      el('ph-value').textContent=h;
      el('orientation').textContent=cols+' × '+rows+' grid';
      el('yield-label').textContent=use;
      el('yield-bar').style.width=use;
      el('measure').textContent=`${w} × ${h} in · ${turned?'Rotated':'Original'} · ${n} panels`;
    };
    bind(plan);el('turn').onclick=()=>{turned=!turned;plan();};
  },
  print: function printScreen({screen,el,action,draw,display,bind}){
    let amount=0,count=0;
    const price=()=>[24,32,46][el('height').selectedIndex];
    bind(()=>{
      const shade=screen.querySelector('[name="color"]:checked');
      el('color-name').textContent=shade.dataset.shade;
      draw(vessel(shade.value));
      el('drawing').firstChild.style.width=[64,79,96][el('height').selectedIndex]+'%';
      el('print-size').textContent=el('height').value+' · Ribbed PLA';
      el('measure').textContent=cash(price());
      display(amount?'Bag total · '+cash(amount):'');
    });
    action.onclick=()=>{
      amount+=price();count++;
      display('Added · '+count+(count===1?' item':' items')+' · Bag total '+cash(amount));
    };
  },
  trail: function trailScreen({el,action,display,bind}){
    bind(()=>action.textContent='Reserve · '+cash(86*Number(el('people').value)));
    action.onclick=()=>display('Demo reservation · '+el('date').value+' · Group of '+el('people').value);
  },
  service: function serviceScreen({el,screen,action,display,bind}){
    const slots=[...screen.querySelectorAll('.demo-options button')];
    let time=slots[0].textContent;
    const refresh=()=>el('visit').textContent=el('trade').value+' · June 10 at '+time;
    slots.forEach(b=>b.onclick=()=>{
      slots.forEach(slot=>slot.setAttribute('aria-pressed',String(slot===b)));
      time=b.textContent;display('');refresh();
    });
    bind(refresh);
    action.onclick=()=>display('Demo visit confirmed · '+el('visit').textContent);
  },
  realm: function realmScreen({id,el,screen,action,display}){
    const film=id==='film',source=film?storyChapters:quests,buttons=[...screen.querySelectorAll('[data-chapter]')];
    let current=0;
    const marked=new Set();
    const refresh=()=>{
      buttons.forEach((b,i)=>{
        b.setAttribute('aria-pressed',String(i===current));
        b.dataset.marked=String(marked.has(i));
      });
      const [title,desc,extra]=source[current];
      el('plot').innerHTML=`<small>${extra||'Episode '+(current+1)+' · 60 seconds'}</small><h3>${title}</h3><p>${desc}</p>`;
      action.textContent=film?(marked.has(current)?'Remove from watchlist':'Add to watchlist'):(marked.has(current)?'Stop tracking':'Track quest');
      display(marked.size?(film?'Watchlist · ':'Tracking · ')+[...marked].map(i=>source[i][0]).join(', '):'');
    };
    buttons.forEach((b,i)=>b.onclick=()=>{current=i;refresh();});
    action.onclick=()=>{
      if(marked.has(current))marked.delete(current);
      else{if(!film)marked.clear();marked.add(current);}
      refresh();
    };
    refresh();
  },
  estimate: function estimateScreen({el,screen,action,display,bind}){
    let total;
    bind(()=>{
      total=[...screen.querySelectorAll('input:checked')].reduce((a,c)=>a+Number(c.value),0);
      el('estimate').innerHTML=`<div class="pair">Total <b>${cash(total)}</b></div><div class="pair">50% deposit <b>${cash(total/2)}</b></div>`;
      action.disabled=!total;
    });
    action.onclick=()=>display('Demo review · '+screen.querySelectorAll('input:checked').length+' selected · Remaining after deposit '+cash(total/2));
  },
  server: function serverScreen({el,bind}){
    bind(()=>{
      el('health').innerHTML=serviceData.filter(row=>!el('incidents').checked||row[1]==='Degraded').map(([name,state,ms,i])=>
        `<details class="fl-details"><summary><strong>${name}</strong><span class="fl-badge ${i===2?'fl-warning':'fl-success'}">${state}</span>${spark(i)}<span class="metric">${ms}</span></summary><p>${i===2?'Delayed writes. Replicas are catching up. Next update at 14:45 UTC.':'No incidents in this time window.'}</p></details>`).join('');
    });
  }
};
const initializers={...basicScreens,...studioScreens,showroom:studioScreens.kiosk,film:studioScreens.realm};
function startStudio(id){
  mountScreen(id,initializers[id]);
}
