# Slate

A calm blue-grey system for consoles, admin panels and data tools: dense but never cramped, with numbers that line up.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **Info before Decoration**. 90% of the interface is neutral color and text, Only the main color“Next step is something”and“_Other Organiser”.
2. **And, But there is a rhythm**. Body 14px, Controls 32 High, Table 40; Group 8, Group 16, Blocks 24–32, Distance group, Not on the box.
3. **Numbers have to match**. All numbers in equal width (`.num` Or `font-variant-numeric: tabular-nums`), Right alignment of the grids; ID, Submitted number, Commands in equivalent fonts (`.mono`).
4. **Border Layer, The shadow only floats**. Cards, Table 1px Rule; Down, Dialogs, A lightning point is shadow.

## Colors

| Roles | Variables | Value | Where to use |
| --- | --- | --- | --- |
| Page | `--color-bg` | `#F3F5F8` | Bottom Page |
| Surface | `--color-surface` | `#FFFFFF` | Cards, Tables, Dialogs, Input |
| Subsurface | `--color-surface-2` | `#ECEFF3` | Header, Sidebar, Subsection Controls, Disabled |
| Body | `--color-text` | `#17202B` | Yes bg 15.1:1 |
| Secondary Text | `--color-muted` | `#536073` | Notes, Header, Time; Yes bg 5.9:1, Don’t be lower |
| Divider | `--color-line` | `#DCE1E8` | Card Side, Line |
| Control Edge | `--color-line-strong` | `#A9B3C0` | Input, Check box, Drawside Button |
| Primary · Cyan | `--color-primary` | `#2D5E91` | Primary, Selected, Links, Focus; White text 6.7:1 |
| Main Light | `--color-primary-soft` | `#E5EDF6` | Selected rows, Current Navigation, Infotips |
| Dots · Rusty copper | `--color-accent` | `#B4572A` | “New”Tags, Second line of comparison of data; Two tops of one screen |
| Success | `--color-success` / `-soft` | `#1C7A4D` / `#E2F2E9` | Success Label, Caption |
| Warning | `--color-warning` / `-soft` | `#8F6000` / `#FBF0D6` | Word warning, Point and progress `--color-warning-fill` (`#D09A1E`) |
| Error | `--color-danger` / `-soft` | `#BF3B30` / `#FBE8E5` | Failed, Delete; The word on the red bottom `--color-danger-ink` |
| Inverse | `--color-inverse` | `#1E2833` | The deepest of the light |
| Mask | `--color-overlay` | 48% Deep Blue Grey | Behind the window |

- All of the state“Light + Coloured Dark” (soft Bottom success / warning / danger chars), Contrast is 4.5:1 and up, The whole line does not look.
- Approximate use: bg and surface 8 percent, surface-2 Around a hundred, Primary 5–6%, The color and red are not combined 5%.
- Neutral color is a little blue, Do not mix in pure gray (`#888`, `#ccc` Such).

## Type

- Body `--font-sans`: System UI Type, Chinese in the apple / Black Body / MiSans. Same title and text, Open the letter and the letter.
- Mono `--font-mono`: Submitted number, Example Name, Command, Shortcuts.
- Type scale (px): xs 12 · sm 13 · md 14 (Body)· lg 16 · xl 18 · 2xl 22 · 3xl 28 · 4xl 36. A maximum of four scenes.
- Weight: 400 Body, 500 Button and label, 600 Title and numbers; 700 Not really.
- Line height: Title 1.25, Control and Table 1.4, Body 1.55, Long Paragraph 1.7.
- A little bit of title (-0.02em); Chinese no need to be.

## Spacing, Radius, Shadow

- 8px Grid: `--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 24 · `-6` 32 · `-7` 48 · `-8` 64. 4 and 12 Only within the control.
- Control High: `--control-sm` 28 (Table Rows, Toolbar)· `--control-md` 32 (Default)· `--control-lg` 40 (Bottom of form, Empty).
- Radius: sm 4 (Tags, Check box)· md 6 (Buttons, Input)· lg 8 (Cards, Tables)· xl 12 (Dialogs). No capsule buttons.
- Shadow: `--shadow-sm` Buttons · `--shadow-md` Down, Suspended card · `--shadow-lg` Dialogs, Toast. Focus Halo `--ring` (3px Primary 32%).

## Components

**Text** `.display` `.h1` `.h2` `.h3` `.body` `.caption` `.overline` `.num` `.mono` `.link` `.kbd`

**Buttons** `.btn` (Lord)`.btn-secondary` (Stroke)`.btn-ghost` (Text)`.btn-danger`; Size `.btn-sm` `.btn-lg`; `.btn-icon` Square Icon Button; `.btn-block` Fill the line; Disable writing `disabled` Or `aria-disabled="true"`.
- Use: One area one main button, To the right; The word begins, Tell the result (“New deployment”“Export CSV”).
- Not: Three solid buttons at a time; Dangerous operation as default focus; Only icons not written `aria-label`.

**Forms** `.field` Covered `.label` + Controls + `.hint`; Controls `.input` `.textarea` `.select` (`.input-sm` Little One); `.input-wrap` Add an icon or shortcut to the input box; `.check` `.radio` `.switch` Use `<label>` Covered `<input>`.
- Use: Label on top, Explain below; Error Writing `aria-invalid="true"`, Below `.hint.is-error` One word to say how to change.
- Use: Setup with immediate effect `.switch`; Use the option to be saved `.check`.
- Not: Only with the word label; Mix two heights in the same form.

**Label and Status** `.tag` + `.tag-primary` `.tag-success` `.tag-warning` `.tag-danger` `.tag-accent` `.tag-outline`; Corner `.badge` (`.badge-muted`); Status point `.dot` + `.dot-success` Wait; Progress `.progress > i`.
- Use: The table is often used“Status point + chars”, Queue of labels.
- Not: Make the label a power point; Can be used `.btn-sm`.

**Cards** `.card`, Optional `.card-header` `.card-title` `.card-meta` `.card-footer`; `.card-flush` To the inside distance; `.card-raised` Suspended. Indicator card `.stat-row` `.stat-label` `.stat-value` `.stat-delta.up/.down`.
- Use: 1px Ed, No Shadow; The same card is high.
- Not: Add a card with a boundary.

**Tables** `.table-wrap > .table`; Number Lega `.num` (Right, Mono); Selected rows `tr.is-selected`; Condensed version `.table-dense` (Line height 32); Checkbar `.col-check`. Top Toolbar Search, Filtering and mass operations, The number below and `.pagination`.
- Not: Add each line; Number in.

**Caption** `.alert` + `.alert-success` `.alert-warning` `.alert-danger` (Default is information); Inside `svg` Icons, `.alert-title`, `.alert-text`, Optional `.alert-action`.
**Toast** `.toast` (`.toast-danger`): Bottom right white, 3 Seconds disappear, Can bring one“Undo”.
- Use: Title says results, The text says the next step; Wrong to get to the point.
- Not: Reporting the errors to be dealt with.

**Tab and Navigator** `.tabs > .tab` (`aria-selected="true"` Current); `.segmented` Subsection Toggle; Top Bar `.navbar` (48 High); Sidebar `.nav > .nav-item` (`aria-current="page"`)and `.nav-title`; `.breadcrumb`; `.pagination`.
- Use: Same Page Cut View Tab, Cut Time Range, Selection of Sections, Cut Page With Sidebar.

**Dialogs** `.modal-scrim > .modal`, Inside `.modal-header` (`.modal-title`)`.modal-body` `.modal-footer`. Width 480.
- Use: Only if you have to decide immediately; Title is a problem, Buttons write the consequences (“Remove Environment”Not“OK”).
- Not: Open the window again; Long form (Use new pages or drawers).

**Avatar** `.avatar` (`.avatar-sm` 24 · Default 32 · `.avatar-lg` 40); `.avatar-square` For a team, Projects; Colors `.avatar-accent` `.avatar-success` `.avatar-neutral` Rotation; `.avatar-group` Stack. No photo to name the name.

**Empty** `.empty > .empty-art + .empty-title + .empty-text + Buttons`. Tell me why it’s empty, What’s next, Just one main button.

## Dark

To `<html>` Or some added `data-theme="dark"`, The same variable value, Components need to be changed. The dark down by brighter surface layers, Not in shadow.

## Fit / Not suitable

- Fit: Carrier Console, Data back, Internal tools, Developer products, Tables SaaS.
- Not very suitable: Marketing page to the public, Lifestyle brands, Child products——It’ll look too cold.
