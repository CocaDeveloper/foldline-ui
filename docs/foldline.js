/* Foldline UI • optional behavior for declarative controls. No dependencies. */
(() => {
  if (window.FoldlineUI) return;
  function activate(tab, focus=true) {
    const list = tab.closest('[role="tablist"]');
    for (const current of list.querySelectorAll('[role="tab"]')) {
      const selected = current === tab;
      current.setAttribute('aria-selected', String(selected));
      current.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(current.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    }
    if (focus) tab.focus();
    tab.dispatchEvent(new CustomEvent('fl:select',{bubbles:true}));
  }
  document.addEventListener('keydown', event => {
    const tab = event.target.closest('[data-fl-tabs] [role="tab"]');
    if (!tab || event.altKey || event.metaKey || event.ctrlKey) return;
    const list = tab.closest('[role="tablist"]');
    const items = [...list.querySelectorAll('[role="tab"]:not(:disabled)')];
    const index = items.indexOf(tab);
    const next = getComputedStyle(list).direction === 'rtl' ? -1 : 1;
    const move = { Home:0, End:items.length-1, ArrowRight:index+next, ArrowLeft:index-next };
    if (!Object.hasOwn(move,event.key)) return;
    event.preventDefault();
    activate(items[(move[event.key]+items.length)%items.length]);
  });
  document.addEventListener('input',event=>{
    const field=event.target;
    if(!field.matches('input[type=email][data-fl-validate]'))return;
    const error=document.getElementById(field.getAttribute('aria-describedby'));
    const valid=field.validity.valid;
    field.setAttribute('aria-invalid',String(!valid));
    if(error)error.textContent=valid?'':'Enter a complete email address.';
  });
  document.addEventListener('click',event => {
    const button = event.target.closest('[data-fl-open],[data-fl-close],[data-fl-toggle],[data-fl-tabs] [role="tab"]');
    if (!button || button.disabled) return;
    if (button.hasAttribute('data-fl-open')) document.getElementById(button.dataset.flOpen)?.showModal();
    if (button.hasAttribute('data-fl-close')) button.closest('dialog')?.close();
    if (button.hasAttribute('data-fl-toggle')) button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));
    if (button.matches('[role="tab"]')) activate(button);
  });
  window.FoldlineUI = Object.freeze({ activate });
})();
