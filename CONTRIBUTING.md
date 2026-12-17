# Contributing to Foldline UI

Describe one user task and the behavior that makes it difficult. Use synthetic data. Include the browser, width, theme and steps needed to reproduce the problem.

## Local checks

With Node.js 20 or newer run `npm run build`, `npm test` and `npm start`. The first two commands require no third-party packages. The optional browser suite runs in Chromium.

```sh
npm install --no-save --package-lock=false playwright@1.56.1
npx playwright install chromium
npm run test:browser
```

## New components

1. Check whether an existing primitive can express the task. Prefer an additional example over a one-off variant.
2. Add a catalog entry with a stable name, category, usage decision, verification step and HTML. Use native semantics first. Mark behavior that requires foldline.js.
3. Scope styles to the component and pair color roles in both themes. Avoid application-specific global selectors.
4. Check the standalone example, repeated instances, the catalog preview and one composed flow. Review empty, long and invalid data, keyboard access and reduced motion.
5. Update tests, counts, the integration guide and CHANGELOG.md. Record the before and after, the evidence and any remaining limitations.

Treat removing a public class, token or hook as a breaking change. Additive components and states belong in minor releases. Compatible fixes belong in patch releases.
