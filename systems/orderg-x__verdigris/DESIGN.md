# Verdigris

A calm, precise system for clinical care, digital health, life sciences and personal health tracking: a porcelain-white canvas, mint stone surfaces, deep teal-ink type, celadon reserved for actions, and three strict triage colors reserved for vitals, lab flags and alerts.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **Colour is disciplined**. Cyan Ceramic `#0F766E` Just give the button, Links, Selected, Switch, Focus; OK / Attention / Critical only to sign, Inspection and Police Recruitment. Process state (In the hall, Active, Booked)Neutral or blue capsules, Never borrowing the color.
2. **It is never just color**. All of the diagnosis“Colors + Shape + Text”Triple Encoding: Normal is a round, The focus is triangular, Crisis is an octopus; Anomalous values plus arrows ↑↓ and“High / Low”.
3. **Numbers before Decoration**. All numbers equal (`tabular-nums`), Body value 40–56px Bold, Unit down 12–14px Subcolour; Intersection“3.9–6.1”, Ceiling“< 3.4”.
4. **Level of material, Not in shadow**. The white painting on the shell of the thin stone, Put a white card in the tank; Maximum two shadows, Transparency is not more 12%, Only for the things that really float.
5. **The hospital is clear**. Body ≥ 4.5 : 1 (Actual 16.62 : 1), Minimal 12px, Click the target ≥ 24×24; Nightroom hospital dark theme low glowing, No purely black and white.

## Colors

All Contrast By WCAG 2.x Relative Brightness Formula, Take two small numbers, and `components.html` The matrix is consistent.

### Day clinics (Light, Default)

| Roles | Variables | Hex | Where to use · Contrast |
| --- | --- | --- | --- |
| Medical clothes · Canvas | `--color-bg` | `#FAFDFC` | Bottom Page; Deep Tape 16.62 : 1 |
| Mint Stone · Surface | `--color-surface` | `#EFF5F3` | Card Slot, Groups, Sidebar; Deep Tape 15.41 : 1 |
| Subsurface | `--color-surface-2` | `#E3EDEA` | Header, Paragraph slots, Press the down; Deep Tape 14.23 : 1, Subwords 5.68 : 1 |
| Floating pure white | `--color-elevated` | `#FFFFFF` | White card in the tank, Guardian cards, Blast layer; Deep Tape 17.01 : 1 |
| Light Edge Line | `--color-line` | `#D5E2DE` | Separation, Cardside, Bottom; Deep Tape 12.77 : 1 |
| Control Edge | `--color-line-strong` | `#6B8781` | Input, Radio, Checkbox; To the white 3.79 : 1, On the stone 3.51 : 1, Fairness 3.88 : 1 (Non-Text ≥ 3 : 1) |
| Deep thin · Main Text | `--color-text` | `#0F1F1D` | Title, Body, Body values; To the white 16.62 / On the stone 15.41 / Fairness 17.01 |
| Subtext | `--color-muted` | `#47605B` | Company, Notes, Header; To the white 6.63 / On the stone 6.15 / Fairness 6.79 |
| Cyan Ceramic · Main interactive | `--color-primary` | `#0F766E` | Primary, Switch, Selected; White text 5.47 : 1 |
| Ceramic suspension | `--color-primary-hover` | `#115E59` | Hover, Pressed; White text 7.58 : 1 |
| Blue bottom | `--color-primary-soft` | `#E1F1EE` | Selected rows, Current Navigation, Flow capsules; Clement 4.69 : 1 |
| Blue to text | `--color-primary-text` | `#0F766E` | Links, Ghost Button; To the white 5.34 / On the stone 4.95 / Fairness 5.47 |

### Diagnosis of language (Just the signs, Testing to read, Alerts)

| Level | Variables | Deep down · White text | Text (To the white / Rock / White) | Word below | Shape |
| --- | --- | --- | --- | --- | --- |
| OK | `--color-normal` `#15803D` | 5.01 : 1 | 4.90 / 4.54 / 5.01 | `-strong #166534` Yes `-soft #E7F4EB` 6.29 : 1 | Circle + Check |
| Attention | `--color-caution` `#B45309` | 5.02 : 1 | 4.90 / 4.54 / 5.02 | `-strong #92400E` Yes `-soft #FBF0E1` 6.29 : 1 | Triangle + Regret |
| Critical | `--color-critical` `#B91C1C` | 6.47 : 1 | 6.32 / 5.86 / 6.47 | `-strong #991B1B` Yes `-soft #FBEBEB` 7.19 : 1 | Octagon + Regret |

- Solid logo, Use the button `--color-status-ink` (White theme); The word on the bottom is all changed `-strong`, Don’t take `#15803D` / `#B45309` Right on the bottom.
- Measure normal area use `--color-normal` 34% Opacity; The point mark is default deep, Attention / Change in critical times.
- General usage: White and Stone 80%, Dark ink with subwords 15%, Verdigris 4% Within, The color is only present in clinical areas.

### Night ward (Dark, `data-theme="dark"`)

| Roles | Variables | Hex | Contrast |
| --- | --- | --- | --- |
| Deep thin · Canvas | `--color-bg` | `#0C1514` | Body 15.94 : 1 |
| Panel | `--color-surface` | `#13211F` | Body 14.27 : 1 |
| Subsurface | `--color-surface-2` | `#1B2E2B` | Body 12.26 : 1, Subwords 6.56 : 1 |
| Floating | `--color-elevated` | `#182826` | Body 13.18 : 1 |
| Light Edge Line / Control Edge | `--color-line` / `--color-line-strong` | `#26403C` / `#5E7D77` | Control Side-to-Dribble 4.12 : 1, Facing panel 3.69 : 1 |
| Body | `--color-text` | `#E6F0EE` | To deep thin 15.94 / Panel 14.27 / Floating 13.18 |
| Subtext | `--color-muted` | `#9DB5B0` | To deep thin 8.53 / Panel 7.64 / Floating 7.05 |
| Cyan Clement · Main interactive | `--color-primary` | `#2DD4BF` | Solid with deep ink 9.95 : 1; Text to deep scratch 9.95 / Panel 8.91 / Floating 8.23 |
| Cyan Ceramic Suspend | `--color-primary-hover` | `#5EEAD4` | Dark Ink 12.52 : 1 |
| Cyan Ceramic Deep | `--color-primary-soft` | `#0F2E2A` | Cyan Ceramics 7.80 : 1 |
| OK | `--color-normal` | `#4ADE80` | Dark Ink 10.63; Text 10.63 / 9.52 / 8.79; `-strong #86EFAC` Yes `-soft #10291B` 11.03 |
| Attention | `--color-caution` | `#FBBF24` | Dark Ink 11.10; Text 11.10 / 9.94 / 9.17; `-strong #FCD34D` Yes `-soft #2B2210` 10.87 |
| Critical | `--color-critical` | `#F87171` | Dark Ink 6.70; Text 6.70 / 6.00 / 5.54; `-strong #FCA5A5` Yes `-soft #311718` 8.73 |

- The dark core buttons and the diagnosing heart are always ink `#0C1514` (`--color-primary-ink` / `--color-status-ink`), No White Words.
- Dark height leans on“A bright surface + A very bright side”, Not in shadow.

## Type

- System font only: `--font-sans` Latin letter goes `system-ui`, Chinese in the apple / Holly Bold / Throat; `--font-mono` For colour values, ID. No Network Fonts.
- Numbers: `.num` Or `font-variant-numeric: var(--numeric)` (`tabular-nums`). Sign, Doses, Test value, Time, All Equivalent Dates.

| Queue | Variables | Size / Line height · Weight | Use |
| --- | --- | --- | --- |
| First Screen | `--text-5xl` | 48 / 1.15 · 700 | `.title-display` |
| Page Title | `--text-4xl` | 36 / 1.2 · 700 | `.title-1` |
| Block Title | `--text-3xl` | 28 / 1.25 · 700 | `.title-2` |
| Section | `--text-2xl` | 21 / 1.35 · 600 | `.title-3`, Patient Name |
| Card title | `--text-xl` | 18 / 1.4 · 600 | `.headline` |
| Body | `--text-lg` | 16 / 1.75 · 400 | `.body` |
| Interface | `--text-md` | 14 / 1.6 · 400 | Buttons, Tables, Input `.callout` |
| Notes | `--text-sm` | 13 / 1.6 · 400 | Time stamp, References `.footnote` |
| Company · Temperature | `--text-xs` | 12 / 1.4 · 500 | Company, Corner `.caption`; Smallest is 12 |
| Body values | `--text-vital` / `--text-vital-lg` | 40 / 56 · 700 · -0.02em | `.vital-value`, Guardian screen |

## Spacing, Radius, Shadow, Goal

- Spacing 4px Started: `--space-1` 4 · 2 8 · 3 12 · 4 16 · 5 20 · 6 24 · 7 32 · 8 40 · 9 48 · 10 64 · 11 80 · 12 96. Inner Component 8–20, Between the cards 16–20, Between Blocks 64–96.
- Cracker `--container` 1200px, Both sides `--gutter` 32px.
- Controls: `--control-sm` 32 · `md` 40 · `lg` 48; Click the target limit `--target-min` 24px (Radio, Checkbox, The range of tracks is 24×24).
- Radius: `--radius-xs` 4 · `sm` 6 (Logo)· `md` 8 (Controls, Buttons)· `lg` 12 (Cards, Guard)· `xl` 16 (Large Panel)· `full` (Capsule, Switch).
- Shadow: `--shadow-xs` (Card Bottom)· `sm` (Little float)· `md` (Hover, Menu). Dark theme to bright edge + Deep Projection.
- Motion: `--dur-fast` 120ms, `--dur` 200ms, `--ease` cubic-bezier(.2, .7, .2, 1); Not playing, No, The area of the disease screen does not flash alarm animation.

## Components

### Topbar `.topbar`
Top 56px, 90% porcelain + Background is blurred, A light line below. Structure: `.topbar-inner` > `.brand` (`.brand-mark` + Name), `.topbar-links` (Current item `aria-current` Blue shell), `.topbar-actions`. **The card must be placed in the presentation `.topbar-static`** (`position: static`), Otherwise, it will be covered when rolling.

### Buttons `.btn`
`.btn-primary` (True grain)→ `.btn-secondary` (White + Control Edge)→ `.btn-ghost` (Clement); Critical Operation `.btn-critical` (Real Critique Red), `.btn-critical-soft` (Light). Size `.btn-sm` 32 / Default 40 / `.btn-lg` 48; `.btn-icon` Square Icon Button; `aria-disabled="true"` For unusable (Subsurface + Subwords 5.68 : 1).
- Do: A true green; Button Write Action“Confirm the medical order”“Organisation”.
- Avoid: Do with green clarification“Submit”Buttons; Red Crime is Normal Removal.

### State capsule `.pill` And the identity logo `.triage`
- `.pill` Process: Neutrality is, `.pill-primary` (In the hall, Active), `.pill-outline` (Pending). Clinical reminder (Allergy, Falling risk)It’s a warning, Available `.pill-critical` `.pill-caution` `.pill-normal`.
- `.triage` Judgment: `.triage-normal` `.triage-caution` `.triage-critical` Solid; Add `.triage-soft` For the low; `.triage-sm` Use in the tables and symbols of Grey. Always wear shape icons and text.

### Warning `.alert`
`.alert-normal` / `-caution` / `-critical`: Light + Left 4px Color of + Shape Icon + Title + One word“What to do”. Critical Police `role="alert"`, Must be matched“Known”Class confirmation action.

### Forms `.field`
`.label` (Yes `<small>` Unit or mandatory), `.input` / `.select` (Put into `.select-wrap`)40px High, 8px Radius, Control Edge `#6B8781`; With unit `.input-group` + `.affix`. Focus: Cyan china + 3px Glossy. Exam failed `.field.is-invalid` Change the red edge, And below `.error-text` (Icons + Can be included + How to change). The word is colored, No smaller ashes.

### Scope Filter `.range`, Switch `.switch`, Single Selection `.choice`, Parts `.segmented`
- `.range` D `--from` / `--to` (0–100), Two 24px Thong `role="slider"`; Below `.range-labels` Write both ends and current value.
- `.switch`: 44×26, `role="switch"` + `aria-checked`; Put into `.toggle-row` And write an influence.
- `.choice`: 24px Radio / Checkbox, Complete to Point. `.segmented`: 2–4 Mutual view.

### Patient information `.patient`
Headword + Name (Gender · Age)+ `.patient-meta` (Hospital number, Bed, In hospital day, Lord, Diagnosis, Worth deep and thick)+ Right reminder capsule. Allergies always come first.

### Vital signs monitor `.monitor` > `.vital`
`.monitor-head` (Title, Recent measurement time, View Switch)+ `.monitor-grid` 4G. Every cell: `.vital-head` (Tags + Discreet logo)→ `.vital-value` (40px Equivalent + `.vital-unit`)→ `.vital-viz` (`.vital-wave` Wave, Or `.scale` Interval Ruler)→ `.vital-foot` (References, 24 Hours, Location).
- Wave: SVG `preserveAspectRatio="none"` + `vector-effect="non-scaling-stroke"`, Line `--color-wave`, Grid `--color-wave-grid`.

### Testing the reference area `.lab` + `.scale`
Each row: `.lab-name` (Chinese name + Short), `.lab-value` (Equivalent value + Company; Unusual `.is-high` and ↑), Ruler + Reference value + Read the label. `.scale` D `--lo` `--hi` (Normal)and `--pos` (Drop), Convert All To Display Process 0–100.

### Medical instructions and follow-up `.table`
Top surface of the table 12px Subwords; Doses, Frequency, Time breakdown, Digital Equivalence; 2nd line exposition `<small>`. The status bar only uses flow capsules. Doses, Frequency, The date is to match each other (If you add Tuttin 4 Review after week).

### Clinical timeline `.timeline` > `.tl`
Left time (Date + `<small>` Time), Middle Node `.tl-dot` (`.is-done` Solid, `.is-caution` Watch the color), Title right + Statement. Strictly ordered in time.

## Night ward (Dark Theme)

To `<html>` Or some added `data-theme="dark"`: Canvas `#0C1514`, Panel `#13211F`, Floating `#182826`; Body `#E6F0EE` (15.94 : 1), Sub `#9DB5B0` (8.53 : 1); Interacting high-resolution blue ceramic light `#2DD4BF`, The button is deep 9.95 : 1. The whole color is clear, The bottom is changed to the same color. Following the system, Replace Selector with `@media (prefers-color-scheme: dark) { :root { … } }`.

## Do / Fast Check

- Do: A value with a unit, A reference range, One reading; The numbers are straight.
- Do: Division = Colors + Shape + Text; Add the abnormal value ↑↓.
- Do: The display bar in the card `.topbar-static`; Example data are all fictional.
- Avoid: Make the color a brand, Decorate or process state; pcs `#15803D` Put the text on the bottom.
- Avoid: More than 12px Less Words, More than 24px Less than a target, Alarm Animation.
- Avoid: A real medical establishment name appears in a sample or actual design, Brand name or scanned code.
