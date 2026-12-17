// Product gallery. Thumbnails are static compositions, each linked to a working screen.
const productIndex = {
  showroom:['Kitchen showroom','Websites','Editorial','Compare finishes and prepare a sample shortlist.','An image sets the mood. Finish names and selection stay visible on a solid surface.'],
  overview:['Revenue dashboard','Business','Analytics','Change the week and inspect the numbers behind the chart.','Group the time window with its total. Keep the daily numbers available without hovering.'],
  trail:['Trail booking','Mobile','Travel','Choose a departure and see the cost for your group.','A large landscape helps recognition. One bottom action includes the full group price.'],
  kitchen:['Kitchen planner','Tools','Spatial','Configure a cabinet run with a live dimensioned preview.','Keep the drawing in view as the finish and cabinet count change. Show physical units in the drawing.'],
  film:['Series browser','Media & games','Cinema','Browse three episodes and build a watchlist.','Keep the subject clear of the episode controls. Leave the selected episode visible after saving.'],
  projects:['Project board','Business','Workspace','Find a job, filter its status or create a project.','Keep a query editable after a zero-result search. Reset filters to reveal a newly created job.'],
  realm:['Quest journal','Media & games','Game UI','Inspect quests and choose one objective to track.','One tracked quest reduces competition in the play area. Keep the text on an opaque panel.'],
  estimate:['Remodel estimate','Business','Document','Adjust a scope of work and inspect the deposit.','Keep line totals aligned and separate the deposit from the full project price.'],
  print:['3D print shop','Websites','Commerce','Customize a ribbed vessel and add it to a sample bag.','Let the object demonstrate the selected color. Show the size in real units next to the cost.'],
  cutting:['Sheet layout','Tools','Fabrication','Change the panel size and compare two cutting orientations.','An annotated preview makes leftover stock visible. A short text summary gives the same counts.'],
  service:['Service scheduling','Mobile','Field service','Choose a trade and reserve a demo visit.','Show the address, service and time together before someone commits.'],
  server:['Service monitor','Business','Operations','Inspect system status and narrow the list to active incidents.','Combine an explicit status with a sparkline and timestamp. Never rely on the alert color alone.'],
  kiosk:['Material kiosk','Tools','Touchscreen','Compare samples and prepare a takeaway selection.','Large targets, visible selections and a clear end to the session support a shared display.'],
  checkout:['Order review','Mobile','Commerce','Change shipping and inspect the total before confirmation.','Place cost and delivery together. The second step spells out the final amount.'],
  account:['Account settings','Mobile','Preferences','Test inline errors and notification preferences.','Persistent labels and a predictable focus order make recovery faster.']
};
const keys=Object.keys(productIndex);
const bookmark = (filled=false)=>`<svg width="19" height="19" viewBox="0 0 24 24" fill="${filled?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.8L5 21V4a1 1 0 0 1 1-1Z"/></svg>`;
const saves=new Set();
try { for (const k of JSON.parse(localStorage.getItem('foldline.saves')||'[]')) if(keys.includes(k))saves.add(k); } catch {}
let category='All', savedOnly=false;
const ribbon = `<svg viewBox="0 0 30 30" width="25" height="25" aria-hidden="true" fill="currentColor"><path d="M1 27V10L15 2l14 8v17h-4V12L15 6 5 12v15zm7 0V14l7-4 7 4v13h-4V16l-3-1.8-3 1.8v11z"/></svg>`;
const scene=(id,alt='')=>`<img src="assets/scenes/${id}.webp" alt="${alt}" loading="lazy">`;
function chart(data,mini=false){
  const X=i=>i*80, Y=v=>175-v/5.4;
  const path=data.map((v,i)=>i?`C${X(i)-40} ${Y(data[i-1])} ${X(i)-40} ${Y(v)} ${X(i)} ${Y(v)}`:`M0 ${Y(v)}`).join(' ');
  const id=mini?'sampleFill':'chartFill',peak=data.indexOf(Math.max(...data));
  return `<svg viewBox="-7 0 494 182" aria-hidden="true" class="curve">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--curve,#8872ff)" stop-opacity=".38"/><stop offset="1" stop-color="var(--curve,#8872ff)" stop-opacity=".01"/></linearGradient></defs>
    ${[25,75,125,175].map(y=>`<path d="M0 ${y}H480" stroke="currentColor" opacity=".12" stroke-dasharray="4 4"/>`).join('')}
    <path d="${path} V175H0Z" fill="url(#${id})"/><path d="${path}" fill="none" stroke="var(--curve,#7253ec)" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="${X(peak)}" cy="${Y(data[peak])}" r="8" stroke="var(--curve,#7253ec)" stroke-width="4" fill="white"/></svg>`;
}
const daysLine='<div class="week">'+'Mon Tue Wed Thu Fri Sat Sun'.split(' ').map(d=>`<span>${d}</span>`).join('')+'</div>';
function spark(seed){
  return `<svg viewBox="0 0 110 28" width="110" aria-hidden="true"><polyline points="${Array.from({length:28},(_,i)=>[i*4,15+Math.round(4*Math.sin(seed*i*.6)+Math.cos(i*1.2)*5)-(seed===2&&i>20?7:0)].join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
}
function poster(id) {
  const mini=(body)=>`<div class="mini">${body}</div>`;
  const row=(a,b)=>`<div class="pair"><span>${a}</span><span>${b}</span></div>`;
  const cap=(name,icon)=>row(`${glyph(icon)} ${name}`,glyph('Ellipsis'));
  const stripe=(t,c)=>row(t,`<em>${c}</em>`);
  switch(id){
    case 'showroom':return `${scene('room')}<div class="covercopy">${row(ribbon,`Collections　 Studio　 ${glyph('Menu')}`)}<div><small>THE RESIDENCE COLLECTION</small><div class="serif">Wood &amp; stone</div><span class="tour">Explore kitchens ${glyph("ArrowUpRight")}</span></div></div>`;
    case 'overview':return mini(`${row('Total revenue',`This week ${glyph('ChevronDown')}`)}<div class="amt">$3,855.00 <em>${glyph("ArrowUpRight")} 37.4%</em></div>${chart([450,270,610,530,440,815,740],true)}${daysLine}`);
    case 'trail':return `<div class="travel">${scene('trail')}<div class="heart">${glyph('Heart')}</div><div class="trip"><small>ITALY　 /　 1 DAY</small><b>The Dolomites</b>${row('$86 per person',glyph('ArrowRight'))}</div></div>`;
    case 'kitchen':return `<div class="draft">${row(`${glyph('Box')} Elevation`,'Front view')}${cabinets(4,'#d7a778')}${row('White oak','4 units')}</div>`;
    case 'film':return `${scene('film')}<div class="covercopy">${row('ORIGINAL SERIES',bookmark())}<div><small>DRAMA　 /　 3 EPISODES</small><div class="serif">Last Train</div><i>▶　Episodes</i></div></div>`;
    case 'projects':return mini(`${cap('Projects','Layers')}<b>Work in progress</b>${stripe('<span class="project-stamp">T</span> Type studies','Active')}${stripe('<span class="project-stamp">M</span> Mobile checkout','In review')}${stripe('<span class="project-stamp">S</span> Spring collection','Active')}`);
    case 'realm':return `${scene('realm')}<div class="covercopy">${row('✧　WORLD 01','◆　360 XP')}<div><small>CHAPTER I</small><div class="serif">The Sunlit Vale</div><i>✧　Quests</i></div></div>`;
    case 'estimate':return mini(`${cap('Estimate  /  018','FileText')}<b>Kitchen remodel</b>${row('Base cabinets','$3,360.00')}${row('Countertops','$2,100.00')}${row('Installation','$960.00')}<hr>${row('Total','<strong>$6,420.00</strong>')}`);
    case 'print':return `${vessel('#bb5534')}<div class="covercopy">${row('FORM　/　03',glyph('Plus'))}<span class="serif">Flute</span></div>`;
    case 'cutting':return `<div class="draft">${row('Sheet 01','96 × 48 in')}${sheet(23,15)}${row('12 panels','23 × 15 in each')}</div>`;
    case 'service':return mini(`${cap('Next visit','CalendarDays')}<b>Thu, June 10</b>${row('09:00 AM','Plumbing')}${stripe('Kitchen sink','Confirmed')}<i>View appointment　→</i>`);
    case 'server':return mini(`${cap('Service monitor','Zap')}<b>1 active incident</b>${['API','Storage','Rendering'].map((x,i)=>row(x,spark(i+1))).join('')}`);
    case 'kiosk':return `<div class="material">${materials.slice(0,3).map(([n,x])=>`<div style="background:${x}"><span>${n}</span></div>`).join('')}</div>`;
    case 'checkout':return mini(`${cap('Review order','CreditCard')}<div class="littlebook">F.</div>${row('Studio notebook','$28.00')}<i>Review payment　 →</i>`);
    case 'account':return mini(`${cap('Preferences','Settings')}<div class="profile-line"><span>AM</span>Alex Morgan</div><b>Notifications</b>${row('Weekly summary','<span class="sw"></span>')}${row('Product updates','<span class="sw off"></span>')}`);
  }
}
function saveBtn(id){
  return `<button class="save" data-save="${id}" aria-pressed="${saves.has(id)}" aria-label="Save ${productIndex[id][0]}">${bookmark(saves.has(id))}</button>`;
}
const galleryGroups = ['All', ...new Set(keys.map(id=>productIndex[id][1]))];
const gallerySelection = () => keys.filter(id=>
  (category==='All'||productIndex[id][1]===category) && (!savedOnly||saves.has(id))
);

function galleryCards(selected=gallerySelection()){
  return selected.map(id=>{
    const [name,group,style]=productIndex[id];
    return `<article class="piece">
      <a href="#examples/${id}">
        <div class="poster p-${id}" aria-hidden="true">${poster(id)}</div>
        <div class="piece-caption">
          <strong>${name} ${glyph('ArrowUpRight',19)}</strong>
          <small>${group} <span aria-hidden="true">/</span> <em>${style}</em></small>
        </div>
      </a>
      ${saveBtn(id)}
    </article>`;
  }).join('')||`<div class="no-saves">
    ${bookmark()}<h2>No saved examples${category==='All'?'':' in '+category}</h2>
    <p>Use the bookmark beside a project to save it in this browser.</p>
    <button class="fl-btn" data-show-all>Show all examples</button>
  </div>`;
}
function gallery(){
  const groups=galleryGroups.map(k=>`<button data-group="${k}" aria-pressed="${category===k}" aria-controls="pieces">${k==='All'?glyph('LayoutGrid',16)+' All':k}</button>`).join('');
  return `${intro('Interface gallery','Try 15 working interfaces in six styles. Pick a design and copy the complete HTML, CSS and JavaScript.')}
    <div class="browse">
      <div class="categories" role="group" aria-label="Filter by category">${groups}</div>
      <button data-saved aria-controls="pieces" aria-pressed="${savedOnly}">${bookmark()} Saved <span>${saves.size}</span></button>
    </div>
    <div class="gallery-status" role="status"></div>
    <div id="pieces" class="pieces">${galleryCards()}</div>`;
}
function refreshGallery(){
  const selected=gallerySelection();
  document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(category===b.dataset.group)));
  $('[data-saved]').setAttribute('aria-pressed',String(savedOnly));
  $('[data-saved] span').textContent=saves.size;
  $('#pieces').innerHTML=galleryCards(selected);
  $('.gallery-status').textContent=`${selected.length} ${savedOnly?'saved ':''}example${selected.length===1?'':'s'} shown`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const id=b.dataset.save;
  if(id){
    saves.has(id)?saves.delete(id):saves.add(id);
    try{localStorage.setItem('foldline.saves',JSON.stringify([...saves]));}catch{notify('Saved items are available for this session only.');}
    if($('#pieces')&&savedOnly){
      const piece=b.closest('.piece');
      const next=(piece.nextElementSibling||piece.previousElementSibling)?.querySelector('[data-save]').dataset.save;
      refreshGallery();
      (next?$('[data-save="'+next+'"]'):$('[data-show-all]')).focus();
    }else{
      b.setAttribute('aria-pressed',String(saves.has(id)));
      b.innerHTML=bookmark(saves.has(id));
      if($('#pieces')) $('[data-saved] span').textContent=saves.size;
    }
  }
  if(b.hasAttribute('data-group')&&category!==b.dataset.group){ category=b.dataset.group;refreshGallery(); }
  if(b.hasAttribute('data-saved')){ savedOnly=!savedOnly;refreshGallery(); }
  if(b.hasAttribute('data-show-all')){ savedOnly=false;category='All';refreshGallery();$('[data-group]').focus(); }
});
