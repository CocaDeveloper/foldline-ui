# Foldline UI

Use English for public UI, code comments, documentation and tests. Credit CocaDeveloper. Keep external references in the research notes and retain third-party notices.

1. Read guide/design.md and guide/integration.md for the task. Choose an existing component or document the reason to add a new one.
2. Change tokens in src/tokens.json and styles in src/components.css. Rebuild with npm run build. Keep docs/foldline.js free of gallery-specific selectors and side effects outside explicitly marked controls.
3. Keep docs/ runnable as a static subdirectory and via file URLs. Use relative links and local assets. Never add production customer data to examples.
4. Demonstrate each component in docs/catalog.js with a stable slug, usage note, keyboard or visual check and copyable HTML. Assign unique IDs in composed examples.
5. Run npm test and relevant browser checks. Follow guide/quality.md and describe limitations. Update release notes when behavior changes.
