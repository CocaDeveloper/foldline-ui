---
name: foldline-ui
description: Design, implement or audit a product interface using Foldline UI. Use for component choices, responsive layouts, accessibility reviews and before-and-after design comparisons.
---

# Foldline UI review

Start with the requested product task, its current screen and its actual implementation. Preserve data, navigation, permissions, localization and working interactions.

## Inspect

- Identify the user, decision, primary action and information required to make it. Record observed issues separately from hypotheses.
- Inspect existing tokens and components. In the Foldline repository consult guide/design.md, guide/integration.md and docs/catalog.js. In another repository, map these roles to its existing system and preserve product conventions.
- Choose one example state, such as an entered email, a long item name or a checkout with shipping. Compare like with like.

## Implement

1. Arrange content in reading order. Bring comparable values together. Keep optional metadata secondary. Use one primary action per decision group.
2. Keep labels visible after input. Place errors near the responsible controls. Give icons accessible names or hide decorative paths.
3. Pair text and surface roles in both themes. Keep the focus indicator visible. Respect reduced motion. Use native controls where possible.
4. Preserve empty, loading, invalid, disabled, success and recovery states relevant to the task. Prevent duplicate submission. Avoid sending real messages or orders from a demo.
5. Check narrow and wide layouts, keyboard interaction, overflow and contrast. Use the repository’s tests. If the task is an audit, present findings with evidence and avoid editing without a request to implement.

## Report

Describe the original difficulty, what changed, what remains uncertain and how to reproduce the checks. Include a before-and-after comparison when possible. Keep unmeasured outcomes explicit.
