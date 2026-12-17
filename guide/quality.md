# Review and release checklist

## Run a repeatable review

Record the commit, browser, theme, width, zoom, input method and expected task. Capture the same state before and after the change. Use synthetic information. Keep user data out of public screenshots and issues.

| Scenario | Steps | Expected result |
| --- | --- | --- |
| Switch styles | Change the number of hikers, switch to Editorial and open Focus | The selection and total survive the style change and closing Focus |
| Check variants | Find the Button, select Pending, change the preview theme and copy | The markup matches the selected variant and theme |
| Test a type role | Set body, edit tracking and reset | The specimen and copied CSS reflect the controls |
| Review a study | Try both versions of the same form and resize the page | Labels and entered values remain understandable in the improved example |
| Check a guide | Save a checklist item, switch chapters, return, then reset | When storage is available the item remains checked until reset |
| Find a component | Open search, type “tabs”, press Enter | The component page loads and search closes |
| Move through tabs | Use Left, Right, Home, End and Tab | One selected tab, one panel, visible focus |
| Check the project board | Filter, enter a query with no results, create a project | Empty state then new row, filters reset |
| Check order review | Choose two books and express delivery | Total is $68.00, cancel returns to review |
| Correct an error | Submit a blank display name, then correct it | The field receives focus and the error clears |
| Check a chart | Change the period and open daily revenue | Daily rows and displayed total agree |
| Check both themes | Inspect the same control on canvas, panel and wash | Action, focus and error remain distinct |
| Reduce motion | Enable reduced motion and open tabs and spinners | Meaning remains without movement |
| Narrow layout | Test 320, 390, 768 and 1440 CSS pixels | No page-level horizontal scroll |
| Keyboard only | Open a dialog, move through it, then Escape | No background focus while modal, focus returns on close |

## Review beyond automation

- Inspect text at 200% zoom and reflow at a 320 CSS pixel equivalent width. Increase default font size separately.
- Inspect names, roles, values, focus order, form recovery and status announcements using a screen reader. Try VoiceOver with Safari and NVDA with Firefox.
- Check color contrast at the actual foreground/background boundary. Normal text needs 4.5 to 1 at AA, large text 3 to 1. Check essential control boundaries and state indicators against adjacent surfaces. Never round up to pass.
- The system’s preferred control height is 44 CSS pixels. WCAG 2.2 target-size minimum has a 24 CSS pixel rule and exceptions. Test hit regions and spacing rather than using visible icon size as a proxy.
- For sample UI that intentionally shows a poor choice, provide a readable explanation and a corrected example.

[WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/) · [Contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) · [Focus visibility](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum)

## Decision record

Write down the observed difficulty, proposed change, possible regression, evidence, unresolved risks and a rollback path. For a change to the primary action, compare task completion, mistakes and recovery time. Do not convert an improvement in appearance into a conversion claim.

## Export checks

The browser tests start a loopback-only test server on port 4179. In an isolated Chromium context they exercise Copy full code for each example and style. Each resulting document opens in a second offline context. The checks compare the live and exported typography and colors, inspect images, test 320 px and 1440 px for horizontal overflow and exercise one task per design. One representative downloaded file is compared byte for byte with the displayed and copied source. Check mobile clipboard restrictions and manual text selection on a physical device before depending on a specific browser.
