# Design references and decisions

Foldline UI is an independent implementation by CocaDeveloper. This comparison documents the ideas that shaped the system. The spacing values, palette, code, diagrams and sample screens are local choices.

| Reference | Design question | Foldline decision | Test |
| --- | --- | --- | --- |
| [Memorisely UI Design](https://www.memorisely.com/bootcamps/ui-design) | How can someone learn to spot weak hierarchy? | Eight comparisons each isolate a single change. The gallery shows neutral surfaces and gives the primary task more space. | Have someone find the price, recipient or action before reading the explanation. |
| [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/typography) | What stays prominent when text grows? | Type roles scale with the root font. Cards grow with content and actions wrap. Large headlines are confined to overview pages. | Zoom to 200% and compare the first two levels of information. |
| [Material Design 3](https://m3.material.io/styles/color/the-color-system/) | How should contrast survive a theme switch? | Use paired roles such as action/on-action and success/positive. Accent is independent of the primary action. | Check every pair numerically in both themes, then inspect hover and focus. |
| [Material motion](https://m3.material.io/styles/motion/overview/how-it-works) | How much movement helps a transition? | Use three timing values. Panel entry is brief. A persistent line explains tab choice when motion is reduced. | Toggle reduced motion and navigate tabs rapidly. |
| [IBM Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview) | How do dense and expressive layouts share a rhythm? | A four-pixel base with larger jumps at section boundaries. Product tables use a denser rhythm than the gallery. | Compare gaps within a form and between sections. |
| [GitHub Primer](https://primer.style/product/getting-started/foundations/typography/) | How do we preserve browser text preferences? | Generated type tokens use rem. Readable text stays separate from compact metadata. | Change default browser font size and check labels and helpers. |
| [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/accessibility) | Where does focus go when an overlay opens? | Prefer native dialog and popover behavior. Script the tab list with one tab stop and arrow navigation. | Open from the keyboard, dismiss with Escape, then activate the original control again. |
| [GOV.UK Design System](https://design-system.service.gov.uk/patterns/validation/) | How do users recover from an invalid entry? | Explain the fix near the field. Keep the submitted values, associate the error and focus the first invalid control. | Submit a malformed address in the account example. |
| [Shopify Polaris](https://polaris-react.shopify.com/content/fundamentals/) | How much content belongs beside a commercial action? | The order summary groups total, delivery costs and review. The confirmation describes what will happen. | Ask for the exact charge before the user confirms. |

## Field observations

The original design study examined a dark mobile landing page, a light desktop view and a set of public design demonstrations. The light layout used a large headline with compact tracking, generous separation above the lead and a denser course catalog underneath. The dark view reserved strong color for a small trust signal. Foldline translates those observations into its own type sizes, folded ribbon and periwinkle highlight. Live sites can change, and a screenshot alone cannot establish a full responsive system.

| Demonstration | Adaptation |
| --- | --- |
| [Persistent labels](https://www.instagram.com/memorisely/reel/DhAwtn1oJjj/) | Give a recovery email its own label, even when already populated. |
| [Nested corners](https://www.instagram.com/memorisely/reel/Dg-Z4oqI9Ub/) | Compare a 12 px inner radius and 16 px gap with a 28 px exterior. |
| [Product alignment](https://www.instagram.com/memorisely/reel/Dg7XG1OoO1u/) | Place a notebook’s price beside the action. |
| [Portfolio evidence](https://www.instagram.com/memorisely/reel/DguZgSwt8FA/) | Turn an outcome claim into a testable question when results are unavailable. |
| [Action priority](https://www.instagram.com/memorisely/reel/DgsJW_qti_g/) | Reduce the visual weight of preview and cancellation. |
| [Information groups](https://www.instagram.com/memorisely/reel/DgpjrX_NZsi/) | Put a run’s distance and time beside their labels. |
| [Tab transition](https://www.instagram.com/memorisely/reel/Dgh6RUYotd-/) | Maintain a visible selection even without animation. |
| [Brand color](https://www.instagram.com/memorisely/reel/Dgc2Py4obpz/) | Test two orange surfaces with the same white foreground. |

## Standards and limitations

The [WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/) informs our checks for contrast, keyboard access, reflow, labeling and visible focus. The [tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) informs the keyboard contract. Passing a pair of color tokens or a browser test does not certify the full product. No user study, conversion result or endorsement is claimed.

## Gallery expansion · 1.1

The original study concentrated on individual controls. This pass asks how the same system supports a public website, a dense workspace and a media experience. These are design interpretations for a fictional product suite. Their effects on task success still need user testing.

| Source | Decision in the working examples | What to challenge |
| --- | --- | --- |
| [Cooper Hewitt · Swiss Style](https://www.cooperhewitt.org/2018/08/05/aharmonyofcontrasts/) | The Swiss grid recipe sets an asymmetric photograph opposite tightly aligned sans-serif text. | Check whether a longer destination still fits at 320 px. |
| [MoMA · The New Typography](https://www.moma.org/calendar/exhibitions/1013) | Keep one reading order across different image placements. Explore how moving the photograph changes the point of entry. | Switch between Editorial and Swiss grid. Find price and action in each. |
| [Fluent 2 · Layout](https://fluent2.microsoft.design/layout) | Use close spacing for a label and its control. Leave larger gaps between projects, product areas and checkout stages. | Remove the separators temporarily. Can you still identify the groups? |
| [Atlassian · Elevation](https://atlassian.design/foundations/elevation/) | Use different surface tones in dark mode for the canvas, controls and preview. Save strong shadows for floating cards. | Inspect a dark display at low brightness. |
| [Apple · Material legibility](https://developer.apple.com/videos/play/wwdc2025/219/?time=631) | The dark glass recipe keeps a high-opacity backing even when blur is unavailable. The media example darkens the lower edge of the artwork. | Test white imagery and disable backdrop blur. This CSS recipe is a visual experiment, independent of native platform APIs. |
| [Linear · UI refresh](https://linear.app/changelog/2026-03-12-ui-refresh) | Keep narrow view, reset, bookmark and source access in predictable positions across the studio. | Switch from the cabinet planner to the service monitor using search. |
| [USWDS · Data visualizations](https://designsystem.digital.gov/components/data-visualizations/) and [Carbon · Dashboards](https://www.carbondesignsystem.com/building-blocks/data-visualization/dashboards) | Put the revenue total first. The full table, trend and daily values derive from the same weekly records. | Compare the peak on the chart with the highest row. |
| [Android TV · UI design](https://developer.android.com/design/ui/tv) | Group the selected episode with a large still and a separate action. Keep any saved episode visible while another is inspected. | Navigate only by keyboard. This is a web pattern, untested on a TV remote. |
| [Apple · Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games) | Quest selection and tracking are separate. Tapping, clicking and keyboard activation all use native buttons. | Select a second quest without changing which one is tracked. |
| [Neobrutalism · Design traits](https://neobrutalism.com/docs) | The most expressive style uses a solid offset shadow, heavy outline and yellow action. | Check how those edges compete with dense data. Prefer this treatment for short, isolated decisions. |

### Which direction to choose

Use the [Style lab](https://cocadeveloper.github.io/foldline-ui/#styles) with one fixed task. Compare the same photo, itinerary, duration and price in each treatment. Use the save button as a test of state continuity.

- **Quiet minimal** works for a focused decision. Give the secondary details enough contrast.
- **Editorial** suits a catalog with strong photos. Keep the task text independent of the image.
- **Swiss grid** makes labels easy to line up. Remove all caps from long passages.
- **Dark glass** can retain the scene behind an overlay. Test contrast on the brightest possible background.
- **Soft color** can group related settings. Preserve a clear difference between decoration and selected state.
- **Neo-brutalist** can make a single action prominent. Limit heavy borders on multi-row screens.
