# Alabaster

A high-whitespace system for consumer hardware, product showcases, personal productivity apps and minimal marketing sites: a pure white canvas, porcelain-gray material layers, charcoal type, and a single precise blue reserved for anything interactive.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **White is material**. 90% white and fog. Levels“White card mist groove, The dark shade of painting”This material is layered, Not to paint, Colors and Shadows. Between Blocks 48–80px, The screen can be bigger.
2. **Only one color can speak**. Precision sea blue `#0066CC` Only on interacting things: Primary, Links, Selected, Switch, Progress. Title is not colored, The background does not evolve, No need for sea blue.
3. **Words Strength, Word relax**. Title 600 / 700 Weight, Tracking -0.025em, Body 17px, Line height 1.75. The numbers are wide, A big number of words is received -0.035em.
4. **Round corner to level**. Controls 10px, Cards 18px, Show stand and flashcards 28px; Button or full capsule (Marketing Page), Or 10px Set round angles (Tool Software), The same interface only chooses one.
5. **Only the things that float have shadows**. The shadows are scattered, Transparency is not more 16%; Fogface (72% Translucency + 16px Blur)Only to navigate, Light tips and floating tools.

## Colors

| Roles | Variables | Light | Deep coal ash | Where to use · Contrast |
| --- | --- | --- | --- | --- |
| Canvas | `--color-bg` | `#FFFFFF` | `#111113` | Bottom Page; Dark Carbon 16.8:1, Dark Under Mist White 17.3:1 |
| Porcelain mist · Surface | `--color-surface` | `#F5F5F7` | `#1C1C1F` | Cards, Show stand, Slots for Group Lists; Dark Carbon 15.5:1 |
| Subsurface | `--color-surface-2` | `#EAEAEF` | `#2A2A2F` | Part Control Slot, Header, Secondary buttons; Dark Carbon 14.0:1 |
| Floating | `--color-elevated` | `#FFFFFF` | `#232327` | White card in the tank, Dialogs, Menu; Height in the dark |
| Deep coal · Main Text | `--color-text` | `#1D1D1F` | `#F5F5F7` | Title, Body, Dark light card |
| Subtext | `--color-muted` | `#5E5E66` | `#A1A1AA` | Notes, Company, Group Title; Yes bg 6.4:1, Yes surface 5.9:1, Yes surface-2 5.4:1 (Dark 7.4 / 6.6 / 5.6) |
| Level III | `--color-subtle` | `#86868E` | `#75757F` | Placeholder, Disabled, Icons; Yes bg 3.6:1, Do not type text |
| Wiring | `--color-line` | `#E3E3E8` | `#2E2E33` | Separation, Cardside |
| Control Edge | `--color-line-strong` | `#A4A4AC` | `#5C5C64` | Input, Check box; Yes bg 2.5:1, Focus on the sea blue |
| Precision sea blue · Primary | `--color-primary` | `#0066CC` | `#1F6FD6` | Primary, Switch, Selected; White text 5.6:1 (Dark 4.9:1) |
| Sea blue suspended | `--color-primary-hover` | `#004FA3` | `#185FBF` | Hover, Pressed; White text 7.9:1 |
| Blue sea | `--color-primary-soft` | `#EAF3FC` | `#132A44` | Recommended Lines, Selected rows, Infotips; Sea blue 5.0:1 (Dark 5.2:1) |
| Sea Blue Text | `--color-primary-text` | `#0066CC` | `#4C9EF7` | Links, Text Button; Yes bg 5.6:1 (Dark 6.8:1) |
| Green · Success | `--color-success` / `-soft` | `#1E7B3E` / `#E9F5EC` | `#5FC47E` / `#15291C` | Done, Connected; Fairness 5.3:1, On the bottom 4.7:1 |
| Amber · Remembered | `--color-warning` / `-soft` | `#8C5A00` / `#FCF3E1` | `#E5A846` / `#2E2412` | Pending, Low power; Fairness 5.9:1, On the bottom 5.3:1; Point and power `--color-warning-fill` |
| Coral Red · Error | `--color-danger` / `-soft` | `#C4262E` / `#FCEBEC` | `#FF7A72` / `#3A1A1A` | Error, Remove it, Remove; Fairness 5.7:1, Solid white 5.7:1 |
| Inverse | `--color-inverse` | `#1D1D1F` | `#F5F5F7` | Dark Light Tips, Tooltips |
| Mask | `--color-overlay` | 36% Deep coal | 56% Black | Behind Model Box; Light, No blacking |
| Fogface | `--color-nav` / `--color-glass` | 72% / 78% White | 72% / 78% Charcoal Ash | Match `backdrop-filter` Use |
| Focus | `--color-focus` | 38% Sea blue | 50% Blue sea | 3px Focused Light |

- **Hardware Imaging Variable** `--device-body` `--device-body-2` `--device-edge` `--device-glass` `--device-wall` `--device-wall-2` `--device-wall-3` `--device-ui` `--device-shine` `--device-floor`: Airframe, Screen, Wallpaper, High Light, Landed project. I only use these variables (Matching class `.dv-body` `.dv-glass` …)Color, The dark theme automatically changes to a dark ash body.
- All of the state“Light + Coloured Dark”, Contrast is 4.7:1 and up. Errors must be accompanied by icons and a sentence“How to change”.
- General usage: Canvas 70%, Fog 18%, Deep coal 8%, Sea blue 4% Within.

## Type

- Bold `--font-sans`: System Interface Fonts, The Latin alphabet system UI Type, Chinese in the apple / Holly Bold / Throat. No Network Fonts.
- `--font-display` Default bold, The word is higher, Word is tighter.
- Mono `--font-mono`: Code, Serial number, Hex.
- Numbers: `.num` Or `--numeric` (tabular-nums), Price, Specifications, The indicators are widely matched.

Type scale (px):

| Queue | Variables | Size / Line height · Weight | Use |
| --- | --- | --- | --- |
| Display | `--text-8xl` | 80 / 1.06 · 700 · -0.025em | First Screen Header `.display` |
| Title 1 | `--text-6xl` (Product Name `--text-7xl` 56) | 48 / 1.18 · 700 · -0.025em | Product Name, Page Title `.title-1` |
| Title 2 | `--text-5xl` | 40 / 1.18 · 600 · -0.025em | Block Title `.title-2` |
| Title 3 | `--text-3xl` | 28 / 1.25 · 600 · -0.015em | Section, Set Page Title `.title-3` |
| Headline | `--text-xl` | 21 / 1.35 · 600 | Card title `.headline`, Guide `.lead` |
| Body | `--text-lg` | 17 / 1.75 · 400 | Body `.body` |
| Callout | `--text-md` | 15 / 1.6 · 400 | Interface, List, Buttons `.callout` |
| Footnote | `--text-sm` | 13 / 1.6 · 400 | Footnote, Group Title `.footnote` |
| Caption | `--text-xs` | 12 / 1.4 · 500 | Corner, Company `.caption` |

- Big numbers `.metric-value`: 56px (`-md` 48, `-xl` 104), Tracking -0.035em, Company `.metric-unit` Down 24px Subtext.
- Chinese Details: Captions without stop; Chinese and numeric, Away between the West; Quote“”.

## Spacing, Radius, Shadow

- Spacing 4px Started: `--space-1` 4 · 2 8 · 3 12 · 4 16 · 5 20 · 6 24 · 7 32 · 8 40 · 9 48 · 10 64 · 11 80 · 12 96 · 13 128. Inner Component 8–24, Between the cards 16–20, Between Blocks 48–80, First Screen 96–128.
- Cracker `--container` 1200px, Both sides `--gutter` 40px; Text line `--measure` 34em.
- Control height: `--control-sm` 32 · `md` 40 · `lg` 48 · `xl` 56; Input 44.
- Radius: `--radius-xs` 6 (Corner)· `sm` 8 (Small button, Menu Item)· `md` 10 (Controls, Set Button)· `lg` 14 (Menu, Group List)· `xl` 18 (Cards, Model Box)· `2xl` 28 (Show stand, Bento)· `full` 999 (Caption Button, Switch, Block controller).
- Shadow: `--shadow-xs` (White card mist)· `sm` (Little float)· `md` (Card Suspended, Menu)· `lg` (Model Box, Toast). The dark theme is changed 6% Bright Edge + Deep Projection. White card when placed `--ring-hairline` Round of the line, No shadow.
- Fogface: `--blur-nav` 16px + `--saturate-nav` 180%.
- Motion: `--ease` cubic-bezier(.32, .72, 0, 1), `--dur-fast` 140ms, `--dur` 220ms, `--dur-slow` 420ms; Pressed 0.98 To reduce, Not playing, Not to move.

## Components

### Fog Top Bar `.navbar`
Top 52px, `--color-nav` Half understand + Background is blurred, A line down. Structure: `.navbar-inner` > `.navbar-brand` (`.brand-mark` + Name), `.navbar-links` (Current item `aria-current` Smog ash capsules), `.navbar-actions` (A small capsule master button). Showing in the card `.navbar-static`.
- Do: Links 5–8 pcs, 13px Subtext; Up to one solid button on the right.
- Avoid: Navigator line coloured or thickly projected; Use it in the middle of the page.

### First Screen Show Card `.showcase`
Fog bottom, 28px Radius, Center Text Top, Hardware intubation at bottom. `.new-tag` Small capsules +`.title-1` (56px Product Name)+ `.lead` One word + Two capsule buttons (Main + Stroke). Right to the bar `.showcase-split`. Injection of `<svg class="device">`, Forms of `.dv-*`, Put into `<symbol>` For use `<use>` Citation, Automatic change of color.
- Do: A word about a sale; At least four times 64px.
- Avoid: The image changes background, Lighting and reflection.

### Product card `.product-card`
Fog bottom 18px Radius: Topic above + Name + One word, Middle picture, Bottom price + Small capsule button. Suspend 2px And add `--shadow-md`. External Choice `.finishes` > `.finish` (`--sw` Filled Colour, `aria-pressed` Choose the blue outer).

### Comparison of Matrix `.compare`
`<table class="compare">`, The first column is specific name (Subtext). Group `.compare-group`: 13px Group name, Down there 2px Deep Carbon Line. Recommended lists for each cell `.is-featured` Blue sea bottom, Heads up `.badge-pill`“Picks”, Put the button on the end, The first-end cell is automatic round. Yes / No use `.yes` (Blue Sea is true)and `.no` (Short ash).
- Do: 3–4 Columns; Additional Explanation `<small>` Put the value below.
- Avoid: Use red forks“None”; Recommended column with rough border.

### Buttons `.btn`
Level from weight to light: `.btn-primary` (Blue Sea)→ `.btn-secondary` (Fog)→ `.btn-tinted` (Blue sea)→ `.btn-outline` (Stroke)→ `.btn-plain` (Pure Text). Destroyable: `.btn-danger` (Light), `.btn-danger-solid` (Only in the confirmation box). Dark Button `.btn-dark`. Shape: Default 10px, `.btn-pill` Capsule; Size `.btn-sm` `.btn-lg` `.btn-xl`; `.btn-icon` Circle Icon Button; `.btn-block` Filled; `.btn-group` Side.
- Do: A real blue sea; Button writing action (“Remove it”“Buy”).
- Avoid: Capsules and squares; Button Gradient, Lighting out.

### Capsule controller `.segmented`
Misty Slot, 3px Padding, The middle section is the floating white piece (`aria-pressed="true"`). Variants: `.segmented-rect` (10px Rules), `.segmented-lg`, `.segmented-block` (Filled). Pipe 2–5 Mutual option.

### Circular to switch `.switch`
51×31, `role="switch"` + `aria-checked`; It’s sea blue, Yes `--color-track`, The white dots are very lightly projected. `.switch-sm` Use in table line. The switch is immediately in effect; Use the re-selection box to be saved.

### Step Slider `.slider`
Static CSS Track: `.slider` Upset `--value` (0–100), It’s inside `.slider-track` > `.slider-fill`, Optional `.slider-steps` (Temperature)and `.slider-thumb`. Side icons `.slider-row`, Sub-arcial Name `.slider-labels`. Stepr `.stepper`: Minus sign, `<output>`, Add.

### Set Group List `.settings-group`
Indented 14px Round Group, Group Title `.settings-title` Outside (13px Subtext, Left Indent 16px), Notes `.settings-note` At the bottom. Each row `.settings-row`: `.settings-icon` (Fog bottom + Deep Carbon Line; The most important available `.settings-icon-blue`), `.settings-label`, Right `.settings-value` / `.switch` / `.chevron` Three Choices. Group with icons `.settings-group-icons`, Separator starts with text, Do not cross icons. Dangerous operations separately `.settings-row-danger` Centred Red.
- Do: Group 3–7 Row; Value Subtext.
- Avoid: A color for each icon.

### Metrics Bento `.bento`
12 Bar Grid, 16px Spacing. `.tile` (4 column), `.tile-half` (6), `.tile-wide` (8), `.tile-full`, `.tile-tall` (Cross two lines); Base `.tile` (Fog), `.tile-white`, `.tile-blue` (Blue sea, Numbers to Sea Blue), `.tile-ink` (Deep coal). It’s inside `.metric` (`.metric-eyebrow` + `.metric-value` + `.metric-unit`)And one word `.metric-label`; Fitable `.spark` Line, `.ring` Circle, `.meter` Bar Contrast, `.delta` Increase.
- Do: A number one, And who to write. Deep Carbon Card, Sea blue cards, one at the most.
- Avoid: Three numbers; No numbers and no units.

### Forms `.field`
`.label` Up (Yes `<small>` Selection of the description), `.input` / `.select` / `.textarea` 44px High, 10px Radius, 1px Control Edge. Focus: 1.5px Sea blue + 4px Glossy. Check: `.field.is-invalid` Change the coral red edge and put it down `.error-text` (Icons + How to change); `.is-valid` Taste + `.state-ico`; Tip `.hint`; Count `.counter`. With icons or units `.input-group` (`.input-affix`). Search `.search`. Checkbox / Radio `.check` `.radio`, Large tab card `.option`.

### Feedback
- Caption `.notice` (Info)/ `-success` / `-warning` / `-danger` / `-neutral`: Light + Icons + Title + Statement + Optional Actions.
- Toast `.toast`: Misty capsules + `--shadow-lg`, Two or four seconds to disappear, Just the results; Dark `.toast-dark`.
- Model Box `.scrim` > `.modal`: White card 18px Radius, `--shadow-lg`; Title is a problem, Text says the consequences, Bottom right button, Disruption to the right. Static Presentation `.scrim-inline` Put in a relative position box.
- Popup Menu `.menu` > `.menu-item` (Hover / Choose the sea blue), Separated `.menu-sep`, Dangerous `.is-danger`.
- Progress `.progress`, Circle `.ring`, Load `.spinner`, Empty `.empty`, Avatar `.avatar`, Bones `.skeleton`, Tags `.tag`, Corner `.badge`, Status point `.dot`, Tabs `.tabs`, Bread chips `.breadcrumb`, Filter `.chip`.

## Deep coal ash (Dark Theme)

To `<html>` Or some added `data-theme="dark"`: Canvas `#111113`, Surface `#1C1C1F`, Subsurface `#2A2A2F`, Floating `#232327`; Misty White `#F5F5F7` (17.3:1), Subtext `#A1A1AA` (7.4:1). For solid sea blue `#1F6FD6` (White text 4.9:1), The blue word is lighting `#4C9EF7` (6.8:1). Dark height leans on“A bright surface + 6% Bright Edge”, Not in shadow. When the web page follows the system, Replace Selector with `@media (prefers-color-scheme: dark) { :root { … } }`.

## Do / Fast Check

- Do: Lot of white, Block spacing 48–80px; White card mist, The clouds are white.
- Do: Header Threshold, Digital Equivalence; A blue button.
- Do: Error Matching Icons and“How to change”; Destroyable operations are always there“Cancel”.
- Avoid: Second brand, Gradient Buttons, Neon glitter, Crude Projection.
- Avoid: Rainbow Icon, Capsules and rounds mixed, Inform the result using a template box.
- Avoid: Real brand names appear in sample or real design; Example of the mailbox hello@example.com.
