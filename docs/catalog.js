// Every snippet is the markup used by the live preview.
const glyph = (name,size=18) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${Icons[name]}</svg>`;

function tabs(prefix, pairs) {
  const titles = pairs.map(([name], i) =>
    `<button type="button" id="${prefix}-t${i}" role="tab" aria-controls="${prefix}-p${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${name}</button>`);
  const panels = pairs.map(([,content], i) =>
    `<div class="fl-panel" role="tabpanel" id="${prefix}-p${i}" aria-labelledby="${prefix}-t${i}" tabindex="0"${i?' hidden':''}>${content}</div>`);
  return `<div data-fl-tabs>
    <div class="fl-tabs" role="tablist" aria-label="${prefix}">${titles.join('\n')}</div>
    ${panels.join('\n')}
  </div>`;
}
const catalog = [];
function add(name,group,usage,check,html,script=false){
  catalog.push({id:name.toLowerCase().replaceAll(' ','-'),name,group,usage,check,html,script});
}

add('Button','Actions','Use a verb and the object it acts on. Keep one strong action in a decision group.','Use Enter and Space. A pending action should prevent duplicate submissions.',
  `<button type="button" class="fl-btn">${glyph('Plus',16)} New project</button>`);
add('Switch','Inputs','Apply one reversible setting immediately. Use a checkbox if changes wait for a save action.','Space toggles the switch. Its label should stay the same in both states.',
  `<label class="fl-check fl-between">
  <span class="fl-row">${glyph('Bell',17)} Notifications</span>
  <input type="checkbox" class="fl-switch" role="switch" checked>
</label>`);
add('Badge','Feedback','Pair a short status with a color. Use a single vocabulary across lists and detail views.','Check the text without relying on the green or yellow fill.',
  `<div class="fl-row"><span class="fl-badge fl-success">${glyph('Check',14)} Paid</span><span class="fl-badge fl-warning">${glyph('CircleDashed',14)} Pending</span></div>`);
add('Avatar','Data','Use initials as a fallback. Supply the full name in nearby text.','Hide repeated initials from screen readers when the full name is present.',
  `<div class="fl-row"><span class="fl-avatar" aria-hidden="true">AM</span><div><strong>Alex Morgan</strong><div class="fl-help">Product designer</div></div></div>`);
add('Text field','Inputs','Keep the field label visible after entry. Use helper text for format or scope.','Check empty, filled, focused and autofilled states.',
  `<label class="fl-field">Work email<input class="fl-input" type="email" autocomplete="email" placeholder="you@example.com"></label>`);
add('Tabs','Navigation','Switch between related views while keeping context in place.','Use Left, Right, Home and End. Tab into the active panel.',
  tabs('Activity',[['Recent','3 recent files'],['Starred','2 favorites'],['Shared','5 shared files']]),true);
add('Checkbox','Inputs','Use an explicit label for each independently selectable choice.','Click the label, then toggle with Space.',
  `<div><label class="fl-check"><input type="checkbox" checked> Include comments</label><label class="fl-check"><input type="checkbox"> Include drafts</label></div>`);
add('Radio group','Inputs','Expose a short set of mutually exclusive choices.','Use arrow keys to move within the group.',
  `<fieldset class="fl-card"><legend>Billing cycle</legend><label class="fl-check"><input type="radio" name="cycle" checked> Monthly</label><label class="fl-check"><input type="radio" name="cycle"> Yearly</label></fieldset>`);
add('Select','Inputs','Choose an option from a known list when space is limited.','Try a first-letter shortcut and the native mobile picker.',
  `<label class="fl-field">Time zone<select class="fl-input"><option>Eastern</option><option>Central</option><option>Pacific</option></select></label>`);
add('Text area','Inputs','Allow a longer response. Explain limits before the user reaches them.','Check wrapping and vertical resizing with long text.',
  `<label class="fl-field">Project note<textarea class="fl-input" maxlength="240" placeholder="What changed?"></textarea><span class="fl-help">Up to 240 characters</span></label>`);
add('Slider','Inputs','Choose an approximate value. Offer a numeric field when precision matters.','Use arrows to adjust the value. Confirm the control has a name.',
  `<label class="fl-field">Volume<input class="fl-range" type="range" min="0" max="100" value="65"></label>`);
add('Date field','Inputs','Use the native date picker for a single calendar date.','Check keyboard entry and the local date format.',
  `<label class="fl-field">Due date<input type="date" class="fl-input" value="2027-01-28"></label>`);
add('Validation','Feedback','Explain how to correct an entry in the same place the user entered it.','Associate the error with its field. Remove the invalid state when corrected.',
  `<label class="fl-field">Email<input class="fl-input" type="email" value="alex@" required data-fl-validate aria-invalid="true" aria-describedby="email-error"></label><div id="email-error" class="fl-error" aria-live="polite">Enter a complete email address.</div>`,true);
add('Dialog','Overlays','Use a dialog for a decision that pauses the current task. Keep the safe exit visible.','Open, tab around, close with Escape, and check that focus returns to the trigger.',
  `<button type="button" class="fl-btn" data-fl-open="share">View access</button>
<dialog id="share" class="fl-dialog" aria-labelledby="access-title">
  <h2 id="access-title">Project access</h2><p>Only invited teammates can open this project.</p>
  <button type="button" class="fl-btn" data-fl-close>Done</button>
</dialog>`,true);
add('Popover','Overlays','Offer details without interrupting the task. The browser handles light dismissal.','Check Escape and clicking outside. Use a browser with the native Popover API.',
  `<button type="button" class="fl-btn fl-secondary" popovertarget="info">Plan details ${glyph('ChevronDown',15)}</button>
<div class="fl-card" popover id="info">Includes five team seats.</div>`);
add('Disclosure','Navigation','Hide optional explanations while keeping the question visible.','Toggle with Enter. Avoid hiding information required to finish the task.',
  `<details class="fl-details"><summary>What is included?</summary><p>Components, design tokens and example screens.</p></details>`);
add('Toggle button','Actions','Persist a binary choice in place. The name describes what can be toggled.','Observe aria-pressed changing while the name stays stable.',
  `<button type="button" class="fl-btn fl-secondary" data-fl-toggle aria-pressed="false">${glyph('Heart',16)} Favorite</button>`,true);
add('Icon button','Actions','Reserve icon-only controls for familiar actions. Keep an accessible name.','Inspect the name and check a 44 pixel hit area.',
  `<button type="button" class="fl-btn fl-icon fl-secondary" aria-label="Show filters" title="Show filters" popovertarget="filters">${glyph('SlidersHorizontal')}</button><div class="fl-card" popover id="filters"><label class="fl-check"><input type="checkbox"> Only active projects</label></div>`);
add('Button group','Actions','Offer distinct visual weight for committing, postponing and reversing.','Verify the main action remains apparent in grayscale.',
  `<div class="fl-row"><button type="button" class="fl-btn fl-secondary">Cancel</button><button type="button" class="fl-btn">Save</button></div>`);
add('Progress','Feedback','Show determinate progress when the total is known.','Use a programmatic value and readable count.',
  `<label class="fl-field">6 of 10 tasks<progress class="fl-progress" value="6" max="10">60%</progress></label>`);
add('Spinner','Feedback','Describe the operation while its duration is unknown.','Reduce motion and verify that the text still communicates the state.',
  `<div class="fl-row" role="status"><span class="fl-spinner" aria-hidden="true"></span>Syncing files…</div>`);
add('Skeleton','Feedback','Reserve the space that incoming content will need.','Keep decorative blocks out of the accessibility tree and end busy mode after loading.',
  `<div aria-busy="true" aria-label="Loading profile" role="group" class="fl-stack"><div class="fl-skeleton"></div><div class="fl-skeleton" style="width:70%"></div></div>`);
add('Alert','Feedback','Put actionable feedback near the affected task. Use assertive announcements sparingly.','Confirm the message can be understood without color.',
  `<div class="fl-alert fl-warning" role="status"><strong>Storage almost full</strong><br>Remove unused files to continue.</div>`);
add('Card','Data','Group a single object and its most relevant facts.','Confirm the name and value stay together as the width changes.',
  `<article class="fl-card"><div class="fl-help">Monthly budget</div><strong style="font-size:1.65rem;letter-spacing:-.045em;font-variant-numeric:tabular-nums">$3,200.00</strong><br><span class="fl-badge fl-success">On track</span></article>`);
add('Table','Data','Align comparable values and label each column. Use tabular numerals.','Zoom to 200% and verify local scrolling without page overflow.',
  `<div class="fl-scroll" tabindex="0" role="region" aria-label="Invoices"><table class="fl-table"><thead><tr><th scope="col">Invoice</th><th scope="col" class="fl-amount">Total</th></tr></thead><tbody><tr><td>#1048</td><td class="fl-amount">$845.00</td></tr><tr><td>#1049</td><td class="fl-amount">$52.00</td></tr></tbody></table></div>`);
add('Breadcrumb','Navigation','Show the path back to the parent location.','Name the navigation landmark and mark the current page.',
  `<nav class="fl-crumb" aria-label="Breadcrumb"><a href="#home">Home</a><span aria-hidden="true">/</span><span aria-current="page">Library</span></nav>`);
add('Empty state','Feedback','Say what is missing and how to create the first item.','Ensure the action is clear before adding sample data.',
  `<div class="fl-stack"><strong>No saved projects</strong><span class="fl-help">Start by exploring a sample.</span><a href="#examples" class="fl-btn fl-secondary">View examples</a></div>`);
add('Search field','Inputs','Use a visible label and keep the query editable.','Try clearing a long search and entering accented characters.',
  `<label class="fl-field">Search projects<input class="fl-input" type="search" placeholder="Project name"></label>`);
add('File upload','Inputs','Explain accepted file formats before opening the system picker.','Check cancellation and long filenames. Validate uploads again on the server.',
  `<label class="fl-field">Cover image<input class="fl-input" type="file" accept="image/png,image/jpeg"><span class="fl-help">PNG or JPEG. Stays on this device.</span></label>`);
add('Link','Navigation','Name the destination so the link makes sense in isolation.','Tab to the link and press Enter. Check that the right page opens.',
  `<a href="#foundations" class="fl-text-link">Design foundations ${glyph('ArrowRight',16)}</a>`);

// Named starting configurations. Use the exact same markup for preview and copy.
function defineVariants(id,initial,others){
  const item=catalog.find(entry=>entry.id===id);
  item.variants=[{name:initial,html:item.html}, ...Object.entries(others).map(([name,source])=>({
    name,html:typeof source==='function'?source(item.html):source
  }))];
}
const edit=(before,after)=>source=>source.replace(before,after);
const lockField=edit('<input ','<input disabled ');
const tone=modifier=>edit('class="fl-btn"',`class="fl-btn ${modifier}"`);
defineVariants('button','Primary',{
  Secondary:tone('fl-secondary'),
  Compact:tone('fl-compact'),
  Pending:'<button type="button" class="fl-btn" disabled aria-busy="true"><span class="fl-spinner" aria-hidden="true"></span>Creating…</button>',
  Disabled:edit('<button ','<button disabled ')
});
defineVariants('switch','On',{Off:edit(' checked',''),Disabled:lockField});
defineVariants('badge','Billing',{
  System:`<div class="fl-row"><span class="fl-badge fl-success">${glyph('CircleCheck',14)} Online</span><span class="fl-badge fl-danger">${glyph('CircleAlert',14)} Offline</span></div>`,
  Neutral:'<span class="fl-badge">Draft</span>'
});
defineVariants('avatar','Profile',{
  Initials:'<span class="fl-avatar" role="img" aria-label="Alex Morgan">AM</span>',
  Team:`<div class="fl-row">${['Alex Morgan','Dana Bell','Kian Green'].map(n=>`<span class="fl-avatar" role="img" aria-label="${n}">${n.split(' ').map(word=>word[0]).join('')}</span>`).join('')}</div>`
});
defineVariants('text-field','Empty',{
  Filled:edit('<input ','<input value="alex@example.com" '),
  'Read only':edit('<input ','<input readonly value="alex@example.com" '),
  Disabled:lockField
});
defineVariants('tabs','Activity',{
  Plan:tabs('Plan',[['Monthly','$12 per month'],['Yearly','$120 per year']]),
  'With counts':tabs('Tasks',[['Open (3)','Three active tasks'],['Done (8)','Eight finished tasks']])
});
defineVariants('checkbox','Options',{
  Consent:'<label class="fl-check"><input type="checkbox" required> Accept the terms</label>',
  Locked:'<label class="fl-check"><input type="checkbox" checked disabled> Required notifications</label>'
});
defineVariants('radio-group','Billing',{
  Delivery:'<fieldset class="fl-card"><legend>Delivery</legend><label class="fl-check"><input type="radio" name="delivery" value="standard" checked> Standard</label><label class="fl-check"><input type="radio" name="delivery" value="express"> Express</label></fieldset>',
  Disabled:edit('<fieldset ','<fieldset disabled ')
});
defineVariants('select','Default',{
  Required:edit('<select class="fl-input">','<select class="fl-input" required><option value="" disabled selected>Choose a time zone</option>'),
  Disabled:edit('<select ','<select disabled ')
});
defineVariants('text-area','Empty',{
  Filled:edit('</textarea>','Keep the existing lighting plan.</textarea>'),
  'Read only':'<label class="fl-field">Project note<textarea class="fl-input" readonly>Installation confirmed for Tuesday.</textarea></label>'
});
defineVariants('slider','Volume',{
  Stepped:'<label class="fl-field">Rating from 1 to 5<input class="fl-range" type="range" min="1" max="5" step="1" value="3"></label>',
  Disabled:lockField
});
defineVariants('date-field','Scheduled',{Empty:edit(' value="2027-01-28"',''),Disabled:lockField});
defineVariants('validation','Invalid',{
  Valid:source=>source.replace('alex@','alex@example.com').replace('aria-invalid="true"','aria-invalid="false"').replace('Enter a complete email address.',''),
  Missing:edit('value="alex@"','value=""')
});
defineVariants('dialog','Primary',{Secondary:tone('fl-secondary'),Compact:tone('fl-compact')});
defineVariants('popover','Outlined',{
  Quiet:edit('fl-secondary','fl-quiet'),
  Solid:edit('fl-btn fl-secondary','fl-btn')
});
defineVariants('disclosure','Closed',{
  Open:edit('<details ','<details open '),
  Help:'<details class="fl-details"><summary>Where is my invoice?</summary><p>Open Billing and choose your latest order.</p></details>'
});
defineVariants('toggle-button','Off',{On:edit('aria-pressed="false"','aria-pressed="true"'),Disabled:edit('<button ','<button disabled ')});
defineVariants('icon-button','Outlined',{Quiet:edit('fl-secondary','fl-quiet'),Solid:edit('fl-btn fl-icon fl-secondary','fl-btn fl-icon')});
defineVariants('button-group','Save',{
  Continue:source=>source.replace('Cancel','Back').replace('>Save<','>Continue<'),
  'Even weight':edit('class="fl-btn"','class="fl-btn fl-secondary"')
});
defineVariants('progress','In progress',{
  Start:source=>source.replace('6 of','0 of').replace('value="6"','value="0"').replace('60%','0%'),
  Complete:source=>source.replace('6 of','10 of').replace('value="6"','value="10"').replace('60%','100%')
});
defineVariants('spinner','Sync',{
  Upload:edit('Syncing files…','Uploading photo…'),
  Button:'<button type="button" class="fl-btn" disabled aria-busy="true"><span class="fl-spinner" aria-hidden="true"></span>Saving…</button>'
});
defineVariants('skeleton','Profile',{
  Article:'<div aria-busy="true" aria-label="Loading article" role="group" class="fl-stack"><div class="fl-skeleton"></div><div class="fl-skeleton"></div><div class="fl-skeleton" style="width:55%"></div></div>',
  'Single line':'<div class="fl-skeleton" role="status" aria-label="Loading title"></div>'
});
defineVariants('alert','Warning',{
  Success:'<div class="fl-alert fl-success" role="status"><strong>File saved</strong><br>Your changes are up to date.</div>',
  Error:'<div class="fl-alert fl-danger" role="alert"><strong>Upload failed</strong><br>Choose a file under 10 MB.</div>'
});
defineVariants('card','Budget',{
  Project:`<article class="fl-card fl-stack"><div class="fl-row fl-between"><strong>Studio remodel</strong><span class="fl-badge fl-warning">In review</span></div><span class="fl-help">3 of 4 milestones reached</span><progress class="fl-progress" max="4" value="3" aria-label="Milestones">75%</progress></article>`,
  Reminder:'<article class="fl-card"><strong>Design review</strong><div class="fl-help">Tuesday · 3:00 PM</div></article>'
});
defineVariants('table','Invoices',{
  Products:source=>source.replace('Invoices','Products').replace('Invoice','Item').replace('Total','Price').replace('#1048','Cabinet').replace('#1049','Shelf'),
  Empty:source=>source.replace(/<tbody>.*<\/tbody>/,'<tbody><tr><td colspan="2">No invoices this month</td></tr></tbody>')
});
defineVariants('breadcrumb','Two levels',{
  'Three levels':edit('<span aria-current="page">Library','<a href="#components">Components</a><span aria-hidden="true">/</span><span aria-current="page">Breadcrumb'),
  Chevrons:edit('>/</span>',`>${glyph('ChevronRight',14)}</span>`)
});
defineVariants('empty-state','Projects',{
  Uploads:'<div class="fl-stack"><strong>No files yet</strong><label class="fl-field">Add a document<input class="fl-input" type="file"></label></div>',
  Search:'<div class="fl-stack"><strong>No matching files</strong><span class="fl-help">Try a shorter phrase or remove a filter.</span></div>'
});
defineVariants('search-field','Empty',{Filled:edit('<input ','<input value="Studio" '),Disabled:lockField});
defineVariants('file-upload','Image',{
  Multiple:source=>source.replace('Cover image','Project images').replace('<input ','<input multiple '),
  PDF:source=>source.replace('Cover image','Contract').replace('image/png,image/jpeg','application/pdf').replace('PNG or JPEG','PDF')
});
defineVariants('link','Forward',{
  Back:`<a href="#components" class="fl-text-link">${glyph('ArrowLeft',16)} All components</a>`,
  External:`<a href="https://github.com/CocaDeveloper/foldline-ui" class="fl-text-link">Open repository ${glyph('ArrowUpRight',16)}</a>`
});
