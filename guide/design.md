# Designing with Foldline

## Start with the task

Write one sentence in the user's language. “I need to know how much this order costs before I pay” gives a screen an order of importance. Show the item and quantity, show delivery options, then group the final amount with the review action. Keep payment details behind a deliberate confirmation.

Ask three questions before drawing.

1. Which detail must someone notice first?
2. Which facts need to be compared together?
3. What can safely wait until the next interaction?

## Type and reading order

| Role | Reference size | Use |
| --- | --- | --- |
| Display | 72 px | A short introduction, usually one per page |
| Heading | 40 px | A destination or task |
| Section | 28 px | A collection of related objects |
| Title | 20 px | One object or decision |
| Body | 16 px | Instructions and entered values |
| Label | 14 px | Buttons, labels and table contents |
| Caption | 12 px | Supporting metadata |

The gallery uses a fluid display size for the landing page. Keep paragraphs near 45–70 characters when the layout allows. Use sentence case. Align long text to its natural reading edge and numeric comparisons to the end. Avoid clipping a currency value or hiding a negative sign. When labels wrap, align controls with the relevant field.

## Space, shape and composition

Start with 4–8 px between a field name and its value, 12–16 px between related controls, 20–24 px inside a group and 32–64 px between sections. These are starting points for visual review. A separator earns its place when people otherwise merge unrelated groups. Leave plain lists open when alignment already communicates the structure.

For nested circular corners, use the actual inner radius plus the uniform inset to find the outer radius. Count any border included in the inset once. At 12 px and 16 px the outer radius is 28 px. A pill is limited by half its rendered height. Different horizontal and vertical insets may need different radii or an optical adjustment.

## Color and state

Use canvas for the page, panel for elevated content, wash for a preview and layer for quiet fills. Pair strong controls with on-action and links with accent. A decorative border is deliberately subtle. Use edge or a stronger verified stroke when the boundary carries essential information.

| State | Visual response | Behavior |
| --- | --- | --- |
| Resting | A concise verb with one identifiable target | Native button for actions, link for destinations |
| Hover | Slight tonal change | Critical controls remain visible on touch |
| Focus | Offset ring | Visible above sticky content, with a clear return path |
| Pending | Operation label plus indicator | Prevent duplicate work and announce meaningful changes |
| Disabled | Subdued text and related explanation | Use a native disabled control where appropriate |
| Invalid | Message with a correction and field name | Preserve input and connect the message to the field |
| Complete | Specific result or confirmation | Persist the outcome for as long as it affects a decision |
| Empty | What is missing and how to begin | Distinguish a new workspace from zero search matches |
| Offline | Explain what can still be done | Preserve edits and expose a deliberate retry |

## Screen recipes

### Dashboards

Keep period selection beside the headline metric. Say which unit is being counted. Provide the underlying table for charts, including when the trend is mostly decorative. Avoid comparing an incomplete day with a full day without a warning.

### Lists and editors

Keep query and filter state visible. Add an empty result message with a recovery path. Provide equivalent keyboard access to row actions. Use a visible unit beside dimensions. When multi-select values differ, show a mixed state until a deliberate edit. Keep destructive operations separate from save.

### Forms and authentication

Prefer visible labels and short hints. Use the native input type, autocomplete purpose and input mode for the task. State formatting constraints ahead of time. A switch applies immediately. A checkbox can be part of a saved group. Radio controls expose short sets of choices. If a field becomes unavailable, explain why near its label.

### Dialogs and feedback

Reserve a modal for decisions that interrupt the current task. Put focus at a useful starting point, expose a safe exit and restore focus on dismissal. Use an inline message for persistent problems and a status region for short acknowledgments. A transient message is insufficient proof of payment.

### Mobile, motion and localization

At narrow widths, stack text and controls in reading order, keep related data visible and allow horizontal scrolling only inside wide structures such as data tables. Test a long translation and a right-to-left layout before shipping a locale. Use logical spacing in application layouts and format numbers, dates and currencies for the user. Use the quick timing for press feedback and the standard timing for panels. Reduced motion keeps the state change and removes the travel.
