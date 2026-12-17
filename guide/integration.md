# Integration contract

Load `docs/foldline.css` once. For scripted controls, load `docs/foldline.js` with defer. The runtime is a browser script with event delegation, so components added later work without initialization. Do not include catalog.js, gallery.css or app.js in a consuming application.

## A small working form

```html
<link rel="stylesheet" href="./foldline.css">
<script defer src="./foldline.js"></script>
<form class="fl fl-card fl-stack" id="invite" data-fl-theme="light">
  <label class="fl-field">Work email
    <input name="email" class="fl-input" type="email" required autocomplete="email">
  </label>
  <label class="fl-check"><input type="checkbox" name="notes">Include project notes</label>
  <button class="fl-btn" type="submit">Review invite</button>
  <output role="status"></output>
</form>
<script>
  const form = document.getElementById('invite')
  form.addEventListener('submit', event => {
    event.preventDefault()
    const email = new FormData(form).get('email')
    form.querySelector('output').textContent = 'Ready to invite ' + email
  })
</script>
```

Use a form handler for application logic. The sample keeps data on the page. Validate data again on your server. Use text nodes for untrusted strings.

## Public behavior

| Hook | Contract |
| --- | --- |
| `data-fl-theme` | Set to light or dark on a page or a .fl region. Also set background to var(--fl-canvas) on a custom theme boundary. |
| `data-fl-validate` | On a required email input, give `aria-describedby` the ID of a dedicated error element with `aria-live="polite"`. The script updates the message and `aria-invalid` on input. Keep permanent hints separate. |
| `data-fl-toggle` | A type=button with aria-pressed toggles that value on activation. The app owns persistence. |
| `data-fl-open="id"` | Opens the native dialog with that ID. Provide aria-labelledby and a visible close button. |
| `data-fl-close` | Closes the nearest dialog. Use type=button inside forms. |
| `data-fl-tabs` | Wrap a tablist and its panels. Each tab uses aria-controls. Each panel points back through aria-labelledby. Initialize one selected tab at tabindex=0, hide inactive panels and set inactive tabs to tabindex=-1. |
| `fl:select` | Bubbles from the chosen tab after selection. Read event.target and its aria-controls attribute. |
| `window.FoldlineUI.activate(tab, focus)` | Activate a connected tab with valid markup. Pass false when focus should stay elsewhere. |

The tab pattern uses automatic activation for immediately available local content. Consider manual activation if your panel waits for a network request. Native popovers require a browser supporting the Popover API. For older clients prefer details/summary. Current browser versions should be tested on real hardware before adoption.

## Theming a section

```css
.billing[data-fl-theme="light"] {
  --fl-action: #114838;
  --fl-on-action: #ffffff;
  --fl-focus: #1953ce;
  background: var(--fl-canvas);
}
```

Override coupled roles together. Check both themes after an override. The gallery pairs Manrope headings with Fraunces accents, Inter body copy and DM Mono labels. Swiss grid and Neo-brutalist samples use Space Grotesk. These local Latin font subsets are optional. To use them, include the font-face declarations from gallery.css with the corresponding font files and notice. Otherwise the system font is used. Icons in snippets are inline SVG. Preserve the icon notice when redistributing them.

## Working with frameworks

Render the native elements through your framework and translate class to className where needed. Keep one owner for each state. If a framework controls tab selection, implement the keyboard contract in that component and omit the data-fl-tabs hook. The library provides HTML, CSS and browser JavaScript. It does not ship a React, SwiftUI or Compose adapter.

## Standalone designs

A design URL ends with `#examples/{project}/{style}` or `#styles/{project}/{style}`. Existing project URLs keep working. If a style is omitted, the project opens with its suggested direction. The gallery theme and the project style are independent. Available style identifiers are `quiet-minimal`, `editorial`, `swiss-grid`, `dark-glass`, `soft-color` and `neo-brutalist`.

The exported file is an entire HTML document. Place it in its own file. Each export uses a clean call to the layout function and the selected initializer. This keeps user-entered names, emails and other session data out of the source. Narrow view is a preview tool. Exported screens always adapt to the available width. The examples simulate their workflows entirely in the browser.

The export kit is a generated local script so the source folder can also run from a file URL. Rebuild with `npm run build` after changing anything bundled by `scripts/build.mjs`. The output embeds a single WOFF heading font, its license and any inline drawings. Body text uses system fonts. If your app has a content security policy, account for the embedded font and image data URLs. Photographic screens embed only their own WebP image. Preserve the icon notices in copied source. To integrate a design into another application, move the styles to your stylesheet and replace the demo behavior with your own handlers. Adapt inline script and style elements if the destination enforces a strict content security policy.
