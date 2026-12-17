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
    <div class="fl-row fl-between"><h2>Revenue</h2><label class="period-picker">${glyph("CalendarDays",16)}<select aria-label="Period" id="period" class="fl-input"><option>This week</option><option>Last week</option></select></label></div>
    <div aria-live="polite" id="report"></div>`;
  if (name==='projects') return `
    <div class="fl-row fl-between"><h2>Projects <span id="project-count"></span></h2><button class="fl-btn" data-fl-open="create">${glyph('Plus')} New project</button></div>
    <div class="fl-row"><label class="fl-field grow">Search<input id="term" type="search" class="fl-input" placeholder="Search by project name"></label>
    <label class="fl-field">Status<select id="status" class="fl-input"><option>All</option><option>Active</option><option>In review</option></select></label></div>
    <div id="results" aria-live="polite"></div>
    <dialog class="fl-dialog" id="create" aria-labelledby="create-title">
      <form id="new-project" class="fl-stack"><h2 id="create-title">New project</h2>
      <label class="fl-field">Project name<input class="fl-input" required pattern=".*&#92;S.*" maxlength="60" autofocus></label>
      <label class="fl-field">Owner<select class="fl-input" id="owner"><option>Unassigned</option><option>Mina Park</option><option>Eli Brooks</option><option>Sam Hart</option></select></label>
      <div class="fl-row"><button class="fl-btn fl-secondary" type="button" data-fl-close>Cancel</button><button class="fl-btn">Create project</button></div></form>
    </dialog>`;
  if (name==='checkout') return `
    <h2>Review your order</h2>
    <div class="order-grid"><div class="book-cover"><div class="notebook" aria-hidden="true">F.</div></div>
    <div class="fl-stack order-form"><div class="fl-row">
    <div class="grow"><strong>Studio notebook</strong><div class="fl-help">A5 · Dotted paper · Indigo</div><small>$28.00 each</small></div>
    <label class="fl-field">Quantity<select id="quantity" class="fl-input"><option>1</option><option>2</option><option>3</option><option>4</option></select></label></div>
    <fieldset class="shipping"><legend>Delivery</legend>
    <label class="fl-check"><input type="radio" name="ship" value="0" checked><span>Standard<small>4–6 business days</small></span><b>Free</b></label>
    <label class="fl-check"><input type="radio" name="ship" value="12"><span>Express<small>1–2 business days</small></span><b>$12.00</b></label></fieldset>
    <div class="bill">
      <div class="pair"><span>Subtotal</span><span id="subtotal"></span></div>
      <div class="pair"><span>Shipping</span><span id="shipping"></span></div>
      <div class="pair"><strong>Total</strong><strong id="total" aria-live="polite"></strong></div>
    </div>
    <button class="fl-btn" data-fl-open="confirm">Review payment ${glyph('ArrowRight',16)}</button><output id="order-result"></output></div></div>
    <dialog id="confirm" class="fl-dialog" aria-labelledby="pay-title"><h2 id="pay-title">Confirm demo order</h2>
    <p id="summary"></p><p>No payment will be processed.</p>
    <div class="fl-row"><button class="fl-btn fl-secondary" data-fl-close>Cancel</button><button id="order" class="fl-btn">Place demo order</button></div></dialog>`;
  return `<h2>Account settings</h2>
  <div class="identity"><div id="monogram" aria-hidden="true">AM</div><div><strong id="profile-name">Alex Morgan</strong><small id="profile-email">alex@example.com</small></div></div>${tabs('Account',[
    ['Profile',`<form id="profile" class="fl-stack" novalidate><div class="profile-fields"><label class="fl-field">Display name<input id="display" class="fl-input" required maxlength="60" value="Alex Morgan"></label>
    <label class="fl-field">Email address<input id="address" class="fl-input" required type="email" value="alex@example.com"></label></div>
    <div id="problem" class="fl-error" role="alert"></div><div class="fl-row"><button class="fl-btn">Save changes</button><button class="fl-btn fl-secondary" type="reset">Reset</button></div></form>`],
    ['Notifications',`<label class="fl-check fl-between"><span>Weekly summary<small>Receive a project digest every Monday.</small></span><input class="fl-switch" type="checkbox" role="switch" checked></label>
    <label class="fl-check fl-between"><span>Product updates<small>Get an email for new releases.</small></span><input class="fl-switch" type="checkbox" role="switch"></label>`]
  ])}`;
}
const basicScreens = {
  overview: function overviewScreen({el}){
    const draw = () => {
      const previous = [250,415,360,470,170,510,630];
      const amounts = el('period').selectedIndex ? previous : [450,270,610,530,440,815,740];
      const total = amounts.reduce((a,b)=>a+b);
      const growth = (100*(total/previous.reduce((a,b)=>a+b)-1)).toFixed(1);
      const high = Math.max(...amounts);
      const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
      const rows = amounts.map((v,i) => `<tr><td>${days[i]}</td><td class="fl-amount">${cash(v)}</td></tr>`).join('');
      el('report').innerHTML = `<div class="rev-head">
        <div><div class="number">${cash(total)}</div>
        <div class="change">${el('period').selectedIndex?'Previous full week':'<b>↗ '+growth+'%</b> vs. last week'}</div></div>
        <div class="rev-stats"><div>Daily average<strong>${cash(total/7)}</strong></div>
        <div>Peak · ${days[amounts.indexOf(high)]}<strong>${cash(high)}</strong></div></div>
      </div>
      <div class="sales-chart">${chart(amounts)}${daysLine}</div>
      <details class="fl-details"><summary>Daily revenue</summary><table class="fl-table"><thead><tr><th>Day</th><th class="fl-amount">Revenue</th></tr></thead><tbody>${rows}</tbody></table></details>`;
    };
    el('period').onchange=draw;
    draw();
  },
  projects: function projectsScreen({el}){
    const data = [
      ['Type studies','Active','Mina Park',5,8],
      ['Mobile checkout','In review','Eli Brooks',6,6],
      ['Spring collection','Active','Sam Hart',3,12]
    ];
    const render = () => {
      const rows = data.filter(([title,s])=>title.toLowerCase().includes(el('term').value.trim().toLowerCase()) && (!el('status').selectedIndex || s===el('status').value));
      el('project-count').textContent=rows.length;
      el('results').innerHTML = rows.map(([title,s,owner,done,total])=>
        `<div class="item project-row">
          <div class="project-name-cell"><span class="project-mark" aria-hidden="true">${escapeText(Array.from(title)[0].toUpperCase())}</span>
          <div><strong>${escapeText(title)}</strong><small>${escapeText(owner)}</small></div></div>
          <div class="project-progress">${total?`<progress max="${total}" value="${done}" aria-label="Tasks completed"></progress>${done} of ${total} tasks`:'No tasks yet'}</div>
          <span class="fl-badge ${s==='Active'?'fl-success':'fl-warning'}">${s}</span>
        </div>`).join('') || '<p>No projects match. Try a shorter search or a different status.</p>';
    };
    el('term').oninput=render;
    el('status').onchange=render;
    el('new-project').onsubmit=e=>{
      e.preventDefault();
      const name=e.target.querySelector('input').value.trim();
      if (!name) return;
      data.unshift([name,'Active',el('owner').value.trim()||'Unassigned',0,0]);
      el('term').value=''; el('status').selectedIndex=0;
      render(); el('create').close(); e.target.reset(); notify('Project added to this demo');
    };
    render();
  },
  checkout: function checkoutScreen({el, screen}){
    const update = () => {
      const quantity = Number(el('quantity').value);
      const shipping = Number(document.querySelector('[name="ship"]:checked').value);
      const total = cash(28*quantity+shipping);
      el('subtotal').textContent=cash(28*quantity);
      el('shipping').textContent=shipping?cash(shipping):'Free';
      el('total').textContent=total;
      el('order-result').textContent='';
      el('summary').textContent=`${quantity} × $28.00 + ${cash(shipping)} delivery = ${total}`;
    };
    screen.onchange=update;
    el('order').onclick=()=>{ el('confirm').close(); el('order-result').textContent='Demo order confirmed · '+el('total').textContent; notify('Demo complete. No charge was made.'); };
    update();
  },
  account: function accountScreen({el}){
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
      } else {
        const name=el('display').value.trim(), address=el('address').value.trim();
        el('profile-name').textContent=name;
        el('profile-email').textContent=address;
        el('monogram').textContent=name.split(/\s+/).slice(0,2).map(part=>Array.from(part)[0]).join('').toUpperCase();
        el('display').defaultValue=name;
        el('address').defaultValue=address;
        notify('Profile updated in this demo');
      }
    };
  }
};
