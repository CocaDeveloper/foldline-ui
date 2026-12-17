[![Foldline UI by CocaDeveloper](guide/cover.svg)](https://cocadeveloper.github.io/foldline-ui/)

# Foldline UI

A design system for building and reviewing product interfaces. Start with a live example, inspect the HTML, and change a single design decision at a time.

**[Open the live site](https://cocadeveloper.github.io/foldline-ui/)** · [Components](https://cocadeveloper.github.io/foldline-ui/#components) · [Foundations](https://cocadeveloper.github.io/foldline-ui/#foundations) · [Before & after](https://cocadeveloper.github.io/foldline-ui/#studies) · [Download source ZIP](https://github.com/CocaDeveloper/foldline-ui/archive/refs/heads/main.zip)

## Explore the system

| Area | What to try |
| --- | --- |
| [30 components](docs/catalog.js) | Copy a snippet, read the usage note and exercise its interaction check. |
| [Light and dark themes](src/tokens.json) | Switch the theme, copy a color role or test a custom foreground and background. |
| [Product flows](docs/examples.js) | Resize each screen, change a value and inspect the resulting UI. |
| [Design studies](https://cocadeveloper.github.io/foldline-ui/#studies) | Compare labels, corners, hierarchy, evidence, actions, grouping, navigation and contrast. |
| [Design handbook](guide/design.md) | Choose type, spacing, content, forms and feedback for a new flow. |
| [Research notes](guide/research.md) | Trace each decision to a reference and see how it was adapted. |
| [Review protocol](guide/quality.md) | Reproduce failures and record evidence across tasks, states, widths and themes. |
| [Codex workflow](.agents/skills/foldline-ui/SKILL.md) | Review a UI, plan the smallest useful revision and validate it. |

## Try a real task

- [Revenue overview](https://cocadeveloper.github.io/foldline-ui/#examples/overview) — switch periods and open the daily values behind the chart.
- [Project board](https://cocadeveloper.github.io/foldline-ui/#examples/projects) — filter the list, search for a missing project and create a new one.
- [Order review](https://cocadeveloper.github.io/foldline-ui/#examples/checkout) — adjust shipping and quantity, then inspect the total before confirmation.
- [Account settings](https://cocadeveloper.github.io/foldline-ui/#examples/account) — trigger validation and navigate tabs with the keyboard.

All example data is fictional. No sample action sends email, charges a payment method or uploads a file. Only the theme preference persists. Use Ctrl+K or ⌘K for search.

## Run locally

Download the repository and open [docs/index.html](docs/index.html) in a current browser. The site includes fonts and icons and works without a network connection. For development, use Node.js 20 or newer.

```sh
git clone https://github.com/CocaDeveloper/foldline-ui.git
cd foldline-ui
npm start
```

Open [localhost:4173](http://localhost:4173/). The static site and core tests have no installation step.

## Integrate a component

Copy [foldline.css](docs/foldline.css) and [foldline.js](docs/foldline.js) into the same directory as the consuming page. The script handles tab navigation, dialog triggers and pressed states. Most components work with CSS and native HTML alone.

```html
<link rel="stylesheet" href="./foldline.css">
<script defer src="./foldline.js"></script>

<section class="fl" data-fl-theme="light">
  <button type="button" class="fl-btn fl-secondary"
          aria-pressed="false" data-fl-toggle>Favorite</button>
</section>
```

Use the `.fl` boundary for font, focus and sizing rules. Set `data-fl-theme="dark"` on the same boundary for dark mode. Use unique IDs in repeated snippets. See the [integration contract](guide/integration.md) for an interactive form, events, overrides and browser support.

## Develop

```sh
npm run build
npm test
```

- Edit `src/tokens.json` and `src/components.css`. The build produces `docs/foldline.css` and `docs/tokens.js`.
- Change the reusable behavior in `docs/foldline.js`, catalog entries in `docs/catalog.js` and screen behavior in `docs/examples.js`.
- Keep the site shell and routing in `docs/app.js`. Gallery-only styles live in `docs/gallery.css`.
- GitHub Pages serves `main /docs`. Check in generated outputs alongside source changes.
- Read [Contributing](CONTRIBUTING.md) for browser tests and [Changelog](CHANGELOG.md) for release scope.

## Credits

Created by [CocaDeveloper](https://github.com/CocaDeveloper). The UI, diagrams and examples are original. Third-party fonts and icons retain their [respective notices](NOTICE.md). External references are credited in the research notes. No npm package has been published.
