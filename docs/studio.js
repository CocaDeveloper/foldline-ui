// Compose narrowly scoped screens. All business actions use synthetic session data.
const optionsFor=(name,id,options)=>`<label class="fl-field">${name}<select class="fl-input" id="${id}">${options.map(o=>`<option>${o}</option>`).join('')}</select></label>`;
const rangeFor=(label,id,start,end,value)=>`<label class="fl-field">${label}<input class="fl-range" type="range" id="${id}" min="${start}" max="${end}" value="${value}"></label>`;
const storyChapters=[
 ['The connection','At the last platform, a stranger leaves a ticket for tomorrow.'],
 ['A window seat','An old photograph reveals who boarded at the previous stop.'],
 ['First light','With the city waking up, she makes her choice.']
];
const quests=[['Beyond the gate','Find the lantern at the north gate.','120 XP'],['Wildflower trail','Collect five flowers along the path.','80 XP'],['The silent tower','Talk to the keeper on the east bridge.','160 XP']];
const serviceData=[['API','Operational','61 ms',1],['Storage','Degraded','380 ms',2],['Rendering','Operational','92 ms',3]];
function layout(id){
  const action=text=>`<button class="fl-btn" id="proceed">${text}</button><output id="outcome" role="status"></output>`;
  const stack=(title,content)=>`<div class="control-panel fl-stack"><h2>${title}</h2>${content}</div>`;
  switch(id){
    case 'showroom':
    case 'kiosk':{
      const kiosk=id==='kiosk';
      return `${kiosk?'':`<div class="interior">${scene('room','Walnut cabinetry with a marble island and black pendant light')}<div>${ribbon} COLLECTION 01</div><h2>Wood &amp; stone</h2></div>`}
        <div class="fl-stack selection"><h2>${kiosk?'Compare surfaces':'Build a sample set'}</h2>
        <div class="materials">${materials.map(([n,x],i)=>`<button aria-pressed="false" data-material="${i}"><span style="background:${x}"></span>${n} ${glyph('Check',16)}</button>`).join('')}</div>
        <div id="comparison" aria-live="polite"></div>${action(kiosk?'Finish selection':'Review samples')}</div>`;
    }
    case 'kitchen':return `<div class="paired"><div id="drawing" class="workbench"></div>${stack('Base cabinets',
      optionsFor('Finish','finish',['White oak','Walnut','Sage','Chalk'])+rangeFor('Cabinet count','count',2,6,4)+
      '<output id="measure"></output>'+action('Save configuration'))}</div>`;
    case 'cutting':return `<div class="paired"><div id="drawing" class="cutmat"></div>${stack('48 × 96 in sheet',
      rangeFor('Panel width (in)','pw',10,36,23)+rangeFor('Panel height (in)','ph',10,42,15)+
      '<output id="measure"></output><button id="turn" class="fl-btn fl-secondary">Rotate panels 90°</button><small class="fl-help">Uniform grid only. This concept omits blade width, grain and trim allowances.</small>')}</div>`;
    case 'print':return `<div class="paired"><div id="drawing" class="clay"></div>${stack('Flute vase',
      '<div class="fl-help">Ribbed PLA · For dried flowers</div>'+optionsFor('Color','color',['Clay','Moss','Ink','Sand'])+optionsFor('Height','height',['16 cm','22 cm','28 cm'])+
      '<output id="measure"></output>'+action('Add to bag'))}</div>`;
    case 'trail':return `<div class="travel-hero">${scene('trail','Hiker on a ridge in the Italian Dolomites')}</div>${stack('The Dolomites',
      '<span class="fl-help">Guided day hike · 8 km · $86 per person</span>'+optionsFor('Departure','date',['June 10','June 14','June 22'])+optionsFor('Hikers','people',[1,2,3,4,5,6])+action('Reserve'))}`;
    case 'service':return stack('Book a visit',
      '<span class="fl-help">48 Orchard Lane · Kitchen</span>'+optionsFor('Service','trade',['Plumbing','Electrical','Appliance repair'])+
      optionsFor('Thursday, June 10','slot',['9:00 AM','11:00 AM','2:00 PM'])+'<div class="receipt" id="visit"></div>'+action('Confirm visit'));
    case 'film':
    case 'realm':{
      const isFilm=id==='film', items=isFilm?storyChapters:quests;
      return `<div class="cinema">${scene(id,isFilm?'A passenger looks through a rain-streaked window':'A traveler looks out over a green valley')}
        <span>${isFilm?'ORIGINAL SERIES　 /　 DRAMA':'CHAPTER I　 /　 QUESTS'}</span>
        <h2>${isFilm?'Last Train':'The Sunlit Vale'}</h2></div>
        <div class="story"><div class="chapters">${items.map(([n],i)=>`<button data-chapter="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${n}</button>`).join('')}</div>
        <div class="fl-stack"><div id="plot" aria-live="polite"></div>${action(isFilm?'Add to watchlist':'Track quest')}</div></div>`;
    }
    case 'estimate':return `<div class="fl-row fl-between"><h2>Kitchen remodel</h2><span class="mono">ESTIMATE 018</span></div>
      <div class="fl-help">Choose the work to include · USD</div>
      <div>${[['Base cabinets',3360],['Countertops',2100],['Installation',960]].map(([n,c])=>`<label class="fl-check item fl-between"><span><input type="checkbox" value="${c}" checked> ${n}</span><strong>${cash(c)}</strong></label>`).join('')}</div>
      <div id="estimate" class="receipt" aria-live="polite"></div>${action('Review estimate')}`;
    case 'server':return `<div class="fl-row fl-between"><h2>Service health</h2><label class="fl-check"><input type="checkbox" id="incidents" class="fl-switch" role="switch">Incidents only</label></div>
      <span class="fl-help">1 degraded service · Snapshot at 14:30 UTC · Past 30 minutes</span><div id="health" aria-live="polite"></div>`;
    default:return example(id);
  }
}
// The live preview and exported page call the same initializer.
function mountScreen(id, initialize){
  const el=s=>document.getElementById(s), screen=document.querySelector('.screen');
  const action=el('proceed'), out=el('outcome');
  const draw=html=>el('drawing').innerHTML=html;
  const display=msg=>out.textContent=msg;
  const bind=update=>{screen.oninput=()=>{if(out)display('');update();};update();};
  initialize({id,el,screen,action,out,draw,display,bind});
}
const studioScreens = {
  kiosk: function kioskScreen({id, el, screen, action, display}){
    const buttons=[...screen.querySelectorAll('[data-material]')],chosen=new Set();
    const refresh=()=>{
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(chosen.has(i))));
      action.disabled=!chosen.size;
      el('comparison').textContent=chosen.size?[...chosen].map(i=>materials[i][0]).join(' + '):'Choose up to two samples.';
    };
    refresh();
    buttons.forEach((b,i)=>b.onclick=()=>{
      if(chosen.has(i))chosen.delete(i);
      else if(chosen.size===2){display('Remove a sample before choosing another.');return;}
      else chosen.add(i);
      display('');refresh();
    });
    action.onclick=()=>{display('Sample list · '+el('comparison').textContent);if(id==='kiosk'){chosen.clear();refresh();}};
  },
  kitchen: function kitchenScreen({el, action, draw, display, bind}){
    bind(()=>{
      const count=Number(el('count').value);
      draw(cabinets(count,['#cfaa7f','#916042','#949e86','#ede9df'][el('finish').selectedIndex]));
      el('measure').textContent=`${count} × 24 in · ${count*24} in total`;
    });
    action.onclick=()=>display('Saved in this demo · '+el('finish').value+' · '+el('measure').textContent);
  },
  cutting: function cuttingScreen({el, draw, bind}){
    let turned=false;
    const plan=()=>{
      const w=Number(el('pw').value),h=Number(el('ph').value);
      const [a,b]=turned?[h,w]:[w,h],n=Math.floor(96/a)*Math.floor(48/b);
      draw(sheet(a,b));
      el('measure').textContent=`${w} × ${h} in · ${turned?'Rotated':'Original'} · ${n} panels · ${(100*n*a*b/4608).toFixed(1)}% used`;
    };
    bind(plan);el('turn').onclick=()=>{turned=!turned;plan();};
  },
  print: function printScreen({el, action, draw, display, bind}){
    let amount=0;
    bind(()=>{
      draw(vessel(['#bb5534','#536247','#38363e','#debc99'][el('color').selectedIndex]));
      el('drawing').firstChild.style.width=[58,74,92][el('height').selectedIndex]+'%';
      el('measure').textContent=cash([24,32,46][el('height').selectedIndex]);
      display(amount?'Bag total · '+cash(amount):'');
    });
    action.onclick=()=>{amount+=[24,32,46][el('height').selectedIndex];display('Added · Bag total '+cash(amount));};
  },
  trail: function trailScreen({el, action, display, bind}){
    bind(()=>action.textContent='Reserve · '+cash(86*Number(el('people').value)));
    action.onclick=()=>display('Demo reservation · '+el('date').value+' · Group of '+el('people').value);
  },
  service: function serviceScreen({el, action, display, bind}){
    bind(()=>el('visit').textContent=el('trade').value+' · June 10 at '+el('slot').value);
    action.onclick=()=>display('Demo visit confirmed · '+el('visit').textContent);
  },
  realm: function realmScreen({id, el, screen, action, display}){
    const film=id==='film', source=film?storyChapters:quests,buttons=[...screen.querySelectorAll('[data-chapter]')];
    let current=0;
    const marked=new Set();
    const refresh=()=>{
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
      const [title,desc,extra]=source[current];
      el('plot').innerHTML=`<h3>${title}</h3><p>${desc}</p>${extra||'Episode '+(current+1)+' · 60 seconds'}`;
      action.textContent=film?(marked.has(current)?'Remove from watchlist':'Add to watchlist'):(marked.has(current)?'Stop tracking':'Track quest');
      display(marked.size?(film?'Watchlist · ':'Tracking · ')+[...marked].map(i=>source[i][0]).join(', '):'');
    };
    buttons.forEach((b,i)=>b.onclick=()=>{current=i;refresh();});
    action.onclick=()=>{if(marked.has(current))marked.delete(current);else{if(!film)marked.clear();marked.add(current);}refresh();};refresh();
  },
  estimate: function estimateScreen({el, screen, action, display, bind}){
    bind(()=>{
      const total=[...screen.querySelectorAll('input:checked')].reduce((a,c)=>a+Number(c.value),0);
      el('estimate').innerHTML=`<div class="pair">Total <b>${cash(total)}</b></div><div class="pair">50% deposit <b>${cash(total/2)}</b></div>`;
      action.disabled=!total;
    });
    action.onclick=()=>display('Demo review · '+screen.querySelectorAll('input:checked').length+' items · Remaining after deposit '+el('estimate').lastElementChild.lastElementChild.textContent);
  },
  server: function serverScreen({el, bind}){
    bind(()=>{
    el('health').innerHTML=serviceData.filter(row=>!el('incidents').checked||row[1]==='Degraded').map(([name,state,ms,i])=>
      `<details class="fl-details"><summary><span>${name}</span><span class="fl-badge ${i===2?'fl-warning':'fl-success'}">${state}</span>${spark(i)}${ms}</summary><p>${i===2?'Delayed writes. Replicas are catching up. Next update at 14:45 UTC.':'No incidents in this time window.'}</p></details>`).join('');
  });
  }
};
const initializers = {...basicScreens,...studioScreens,showroom:studioScreens.kiosk,film:studioScreens.realm};
function startStudio(id){
  mountScreen(id,initializers[id]);
}
