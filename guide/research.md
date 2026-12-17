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
