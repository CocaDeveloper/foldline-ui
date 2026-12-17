// All data in these compositions is fictional. Actions stay in the current document.
const screens = {
  overview: ['Revenue overview','Compare weekly totals and inspect the daily revenue behind each one.','ChartNoAxesCombined'],
  projects: ['Project board','Search and filter work, then add a project without leaving the list.','Layers'],
  checkout: ['Order review','Check quantity and shipping before a simulated order.','CreditCard'],
  account: ['Account settings','Edit profile details, verify an error and update notification preferences.','Settings']
};
const cash = amount => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(amount);
function example(name) {
  if (name==='overview') return `
    <div class="fl-row fl-between"><h2>Revenue</h2><label class="fl-field">Period<select id="period" class="fl-input"><option>This week</option><option>Last week</option></select></label></div>
    <div aria-live="polite" id="report"></div>`;
  if (name==='projects') return `
    <div class="fl-row fl-between"><h2>Projects</h2><button class="fl-btn" data-fl-open="create">${glyph('Plus')} New project</button></div>
    <div class="fl-row"><label class="fl-field grow">Search<input id="term" type="search" class="fl-input" placeholder="Find a project"></label>
    <label class="fl-field">Status<select id="status" class="fl-input"><option>All</option><option>Active</option><option>In review</option></select></label></div>
    <div id="results" aria-live="polite"></div>
    <dialog class="fl-dialog" id="create" aria-labelledby="create-title">
      <form id="new-project" class="fl-stack"><h2 id="create-title">New project</h2>
      <label class="fl-field">Project name<input class="fl-input" required pattern=".*&#92;S.*" maxlength="60" autofocus></label>
      <div class="fl-row"><button class="fl-btn fl-secondary" type="button" data-fl-close>Cancel</button><button class="fl-btn">Create project</button></div></form>
    </dialog>`;
  if (name==='checkout') return `
    <h2>Review your order</h2>
    <div class="fl-row"><div class="notebook" aria-hidden="true">F.</div>
    <div class="grow"><strong>Studio notebook</strong><div class="fl-help">A5 · Dotted paper · Indigo</div></div>
    <label class="fl-field">Quantity<select id="quantity" class="fl-input"><option>1</option><option>2</option><option>3</option><option>4</option></select></label></div>
    <fieldset class="fl-card"><legend>Delivery</legend>
    <label class="fl-check"><input type="radio" name="ship" value="0" checked> Standard · Free</label>
    <label class="fl-check"><input type="radio" name="ship" value="12"> Express · $12.00</label></fieldset>
    <div class="fl-row fl-between"><div>Total <strong id="total" aria-live="polite"></strong></div>
    <button class="fl-btn" data-fl-open="confirm">Review payment ${glyph('ArrowRight',16)}</button></div>
    <dialog id="confirm" class="fl-dialog" aria-labelledby="pay-title"><h2 id="pay-title">Confirm demo order</h2>
    <p id="summary"></p><p>No payment will be processed.</p>
    <div class="fl-row"><button class="fl-btn fl-secondary" data-fl-close>Cancel</button><button id="order" class="fl-btn">Place demo order</button></div></dialog>`;
  return `<h2>Account settings</h2>${tabs('Account',[
    ['Profile',`<form id="profile" class="fl-stack" novalidate><label class="fl-field">Display name<input id="display" class="fl-input" required maxlength="60" value="Alex Morgan"></label>
    <label class="fl-field">Email address<input id="address" class="fl-input" required type="email" value="alex@example.com"></label>
    <div id="problem" class="fl-error" role="alert"></div><div class="fl-row"><button class="fl-btn">Save changes</button><button class="fl-btn fl-secondary" type="reset">Reset</button></div></form>`],
    ['Notifications',`<label class="fl-check fl-between">Weekly summary<input class="fl-switch" type="checkbox" role="switch" checked></label>
    <label class="fl-check fl-between">Product updates<input class="fl-switch" type="checkbox" role="switch"></label>`]
  ])}`;
}
function runExample(name) {
  const el = id => document.getElementById(id);
  if(name==='overview'){
    const draw = () => {
      const amounts = el('period').selectedIndex ? [250,415,360,470,170,510,630] : [450,270,610,530,440,815,740];
      const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
      const rows = amounts.map((v,i) => `<tr><td>${days[i]}</td><td class="fl-amount">${cash(v)}</td></tr>`).join('');
      el('report').innerHTML = `<div class="number">${cash(amounts.reduce((a,b)=>a+b))}</div>
      <div class="bars" aria-hidden="true">${amounts.map((v,i)=>`<div><small>$${v}</small><i style="height:${v/5}px"></i>${days[i]}</div>`).join('')}</div>
      <details class="fl-details"><summary>Daily revenue</summary><table class="fl-table"><thead><tr><th>Day</th><th class="fl-amount">Revenue</th></tr></thead><tbody>${rows}</tbody></table></details>`;
    };
    el('period').onchange=draw;
    draw();
  }
  if(name==='projects'){
    const data = [['Type studies','Active'],['Mobile checkout','In review'],['Spring collection','Active']];
    const render = () => {
      const rows = data.filter(([title,s])=>title.toLowerCase().includes(el('term').value.trim().toLowerCase()) && (!el('status').selectedIndex || s===el('status').value));
      el('results').innerHTML = rows.map(([title,s])=>`<div class="item fl-row fl-between"><strong>${escapeText(title)}</strong><span class="fl-badge ${s==='Active'?'fl-success':'fl-warning'}">${s}</span></div>`).join('') || '<p>No projects match. Try a shorter search or a different status.</p>';
    };
    el('term').oninput=render;
    el('status').onchange=render;
    el('new-project').onsubmit=e=>{
      e.preventDefault();
      const name=e.target.querySelector('input').value.trim();
      if (!name) return;
      data.unshift([name,'Active']);
      el('term').value=''; el('status').selectedIndex=0;
      render(); el('create').close(); e.target.reset(); notify('Project added to this demo');
    };
    render();
  }
  if(name==='checkout'){
    const update = () => {
      const quantity = Number(el('quantity').value);
      const shipping = Number(document.querySelector('[name="ship"]:checked').value);
      const total = cash(28*quantity+shipping);
      el('total').textContent=total;
      el('summary').textContent=`${quantity} × $28.00 + ${cash(shipping)} delivery = ${total}`;
    };
    document.querySelector('.screen').onchange=update;
    el('order').onclick=()=>{ el('confirm').close(); notify('Demo complete. No charge was made.'); };
    update();
  }
  if(name==='account'){
    const form=el('profile');
    const clear = () => {
      form.querySelectorAll('input').forEach(input=>{input.removeAttribute('aria-invalid');input.removeAttribute('aria-describedby');});
      el('problem').textContent='';
    };
    form.oninput=clear;
    form.onreset=clear;
    form.onsubmit=e=>{
      e.preventDefault(); clear();
      const bad=[...form.querySelectorAll('input')].find(i=>!i.value.trim() || !i.validity.valid);
      if (bad) {
        bad.setAttribute('aria-invalid','true');bad.setAttribute('aria-describedby','problem');
        el('problem').textContent=bad.id==='address'?'Enter an email such as alex@example.com.':'Enter a display name.';
        bad.focus();
      } else notify('Profile updated in this demo');
    };
  }
}
