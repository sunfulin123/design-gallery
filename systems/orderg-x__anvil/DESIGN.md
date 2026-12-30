# Anvil

A rugged design system for industrial HMI touchscreens, precision instruments, energy control rooms and smart device panels: forged-steel dark surfaces, machined aluminium edges and four safety colours that are never used as decoration. Built against mis-taps, long viewing distance and harsh light: glove-friendly 48px keys, tabular big-number readouts, segmented LED meters, interlock alarms, an e-stop key and a sunlight-ready light theme.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.
Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

Predator / Anvil Control It’s a fake brand, The location in the, Equipment and data are presented.

## Principles

1. **Color is Safe**. The whole page is steel ash, Without colour. Green = Uptime / Online, Cold blue = Master control / Selected / Set Point, Amber = Alert / Manual takeover / To check, Warning Red = Stop / Link failure / E-stop. The color does not give the title, Border, Icons.
2. **The state always has a triple clue**. Light + Text + Shape (Or Icon)Appear together. Line is a vacuum, Waiting for the spot is ash, The broken lights will flash; Weakness, Light, It is clear under the old screen.
3. **Distance read**. Minimum interface 12px, Body 14px, Key 16px, Read 36–56px. The numbers are wide (`tabular-nums`), Unit Makes an Corner; Small numbers of full pages.
4. **Intrusive**. Default key 48px, Key execution key 56px, E-stop 72px; At least between the controls 12px. Emergency to Independent Group, Curved Curves.
5. **The mechanical sense comes from the bumps, Not from optics**. Panel float, Key is thick, The instrument window is shrinking, All in the shadow; Circle Only 2px / 4px. No extensive projection, No neon, No purple.

## Colors

Deep steel dark (Default, `data-theme="dark"`). Press All Contrast WCAG Formula is real, Keep a decimal.

| Roles | Variables | Value | Contrast (Actual) | Where to use |
| --- | --- | --- | --- | --- |
| Deep steel underground | `--color-bg` | `#0D1116` | White text 16.8:1 | Page |
| Instrument Panel | `--color-surface` | `#151B22` | White text 15.4:1 | Cards, Keyboard Bottom, Dialogs |
| Floating Panel | `--color-surface-2` | `#1C242D` | White text 13.9:1, Next Greyword 6.1:1 | Header, By keyboard, Tip |
| Key Suspend | `--color-surface-3` | `#232D38` | White text 12.4:1 | Key Suspend |
| Dirt instrument windows | `--color-window` | `#090C10` | White text 17.4:1 | Read, Input, Taste |
| Clear Highlights | `--color-text` | `#EDF2F7` | Yes bg 16.8:1 | Body, Read; Not to be pure |
| Project sub-ash | `--color-muted` | `#94A3B8` | Yes bg 7.4:1, Yes surface 6.8:1, Yes surface-2 6.1:1 | Tags, Company, Time stamp |
| Aluminium ash line | `--color-line` | `#2B3542` | Decorative Separation, Not to identify the control | Lines, Card Side |
| Control Edge | `--color-line-strong` / `--color-dim` | `#64748B` | Yes bg 4.0:1, Yes surface 3.6:1 (≥ 3:1) | Input, Sub-keys, Temperature |
| Uptime · Industrial green | `--color-success` | `#22C55E` | Yes bg 8.3:1, Yes surface 7.6:1; Instant Words 8.3:1 | Run the light, Green column, Normal Signs |
| Control · Precision cold | `--color-primary` | `#0EA5E9` | Yes bg 6.8:1; Instant Words 6.8:1 | Start Key, Selected, Set Point, Trend Line |
| Control Small Words | `--color-primary-text` | `#38BDF8` | Yes bg 8.8:1, Yes surface-2 7.3:1 | Cold blue words deep, ID |
| Alert · Safe amber | `--color-warning` | `#F59E0B` | Yes bg 8.8:1; Black on the bottom 8.8:1 | Alert light, Amber pillar, Manual takeover |
| Stop · Warning Red | `--color-danger` | `#EF4444` | Yes bg 5.0:1, Yes surface 4.6:1 | Glimmer, Red Column, Icons, Bold |
| Cutting down | `--color-danger-text` | `#F87171` | Yes bg 6.8:1, Yes surface-2 5.7:1 | It’s the red word on the bottom |
| Focus Box | `--color-focus` | `#38BDF8` | 2px Stroke, Leave Elements 2px | Keyboard and remote control operations |

- **Shallow badge**: `*-soft` Yes 12%–20% Same color, Same color above `-text` Sword. Actual: Green 5.8:1, Cold blue 6.3:1, Amber 6.1:1, Red 5.3:1, All over 4.5:1.
- **The only real sign is Amber**“Manual takeover”, Black 8.8:1. Red does not make a little word: `#EF4444` Only the white word 3.8:1, Just to stop the key 20px Bold Large Words and Icons (WCAG Display: Bold ≥ 18.66px, Just 3:1).
- **`--color-danger` Not to be small**Place at surface-2 / surface-3 Up (4.2:1, 3.7:1). Words `--color-danger-text`.
- **`--color-dim` For non-text only**: Control Edge, Temperature, Disable Icon. It’s bg 4.0:1, Not enough words.
- **Nine steps of steel** `--steel-1`…`--steel-9` (`#090C10` `#0D1116` `#151B22` `#1C242D` `#2B3542` `#70819A` `#94A3B8` `#CBD5E1` `#EDF2F7`)Give chart sequences, Positioning and map use. They’re back on the other side, No need to repaint.
- Amount is approximately: Steel 88%, Minor ash 9%, Four words are not counted 3%. Red in one screen more than two, The operator does not know which is the most urgent.

Outdoor light (`data-theme="light"`). Deep, Bold Edge, The word is deep to the word 4.5:1; LED, Keep bright fills of columns and stopovers.

| Roles | Variables | Lighted value | Contrast (Actual) |
| --- | --- | --- | --- |
| Industrial paper background | `--color-bg` | `#EEF1F4` | Deep 16.7:1 |
| Instrument Panel / Dirt | `--color-surface` / `--color-window` | `#FAFBFC` / `#D9DFE6` | Deep 18.3:1 / 14.1:1 |
| Body / Minor ash | `--color-text` / `--color-muted` | `#0D1116` / `#475569` | Next Ash bg 6.7:1, Yes window 5.6:1 |
| Control Edge | `--color-line-strong` | `#68788A` | Yes bg 4.0:1, Yes window 3.4:1 |
| Uptime | `--color-success` / `-fill` | `#166534` / `#16A34A` | Words bg 6.3:1; Fill with deep words 5.7:1 |
| Control | `--color-primary` | `#075985` | Yes bg 6.7:1; In fact, white 7.6:1 |
| Alert | `--color-warning` / `-fill` | `#92400E` / `#F59E0B` | Words bg 6.3:1; Fill with Black 8.8:1 |
| Stop | `--color-danger` / `-fill` | `#B91C1C` / `#DC2626` | Words bg 5.7:1; Stop writing white words 4.8:1 |

## Type

- Interface `--font-sans`: System bold (system-ui, Chinese in the apple / Throat / Microsoft is Yahoo). Tags, Key, Tables, It’s all there, Weight 400 / 500 / 600 / 700.
- Read `--font-num`: DIN Narrow Body Numbers (DIN Alternate → Bahnschrift → Roboto Condensed), Use only 700. All of the system is a signature, Unconnected, No font files.
- Mono `--font-mono`: Channel number, Alarm number, Time stamp, Process.
- Type scale (px): xs 12 · sm 13 · md 14 (Interface Body)· lg 16 (Keywords, Input)· xl 20 · 2xl 24 · 3xl 32 · 4xl 44 · 5xl 56. Read the number `--read-sm` 36 · `--read-md` 44 · `--read-lg` 56.
- Line height: Read 1, Title 1.2, Key and Table 1.4, Body 1.6. Small signs of full scripts 0.1em, Key and title 0.04em.
- Numbers: `.num` / `.readout` By self `tabular-nums`. Aligning decimals across the same point; Over 4 Change integer number to k / M Prefix, No change in number.
- Company: `.unit`, 12px, 600, Minor ash, The top of the number is a corner (`kW` `MPa` `℃` `RPM` `%`).

## Spacing, Rule, Radius, Blank

- Spacing 4px Started: `--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 24 · `-6` 32 · `-7` 48 · `-8` 64 · `-9` 96 · `-10` 128. Panel within 16, Between panels 24, Between Divisions 48 and up.
- Rule: `--rule-thin` 1px The side and card · `--rule-mid` 2px Opening area, Call the watch · `--rule-thick` 3px Only to the highest level of the link failure.
- Radius: `--radius-sm` 2px (Key, Input, Insignia)· `--radius-md` 4px (Panel, Dialogs)· `--radius-full` Lights and stoppages.
- The shadow is all inside: `--shadow-raise` Panel float · `--shadow-key` Key thickness · `--shadow-recess` Dirt instrument windows · `--shadow-press` Pressed · `--shadow-pop` Just pop windows and light tips.
- Temperature: `.ticks` One of each 5% G, Every 25% A master degree; LED The stage of the column table itself is the point of point.
- Motion: `--dur-fast` 80ms (Pressing Process)· `--dur` 160ms (Colors, Slider)· `--dur-blink` 1000ms (Only unidentified flashlights). System opened“Reducing dynamic effects”Time to close everything.

## Touch and security norms

1. **Point to target**: Default 48 × 48px Started; Start, Stop, Write such key execution keys 56px; E-stop 72px Circle plus 104px Warning Circle. `--control-sm` 40px No key toolbar to only operate the mouse, Don’t touch the screen.
2. **Spacing**: At least between the controls `--tap-gap` 12px, Recommendations between two close execution keys 16px and up. Don’t take“Start”“Stop”Make a tight pair.
3. **E-stop**: Independent grouping, Not with other keys in the same button line; Curved Curves (`--hazard`), Stay around 24px In the upper slot. Suspend No Disable Status, Not in the menu.
4. **Lock each other**: Double switch `.interlock` Use single-selection structures, Two states in the structure can only open one (Auto / Manual, Input / Bypass). Cut to“Manual / Bypass”Hour amber, Remind them to take over now.
5. **Status confirmed**: Press the key to get a travel feedback (Get in 1–3px); With the lock key (Start, Hold)Use `aria-pressed="true"` Light the lights, Let the operator see“Has entered into effect”.
6. **Alert priority**: The most serious one is fixed on top of the screen; Uncertain flashes, Confirmed light, Resetd Ashes. Police must carry a serious grade label, Time stamp, Channel Number, Confirm the state.
7. **Readable Distance**: The least information to read within 3 meters 12px; Main readings 36px from, Key Points 44–56px. The readings are embedded in the slot window, With deeper shadows and deeper darkness.
8. **Focus**: Keyboards and remote controls are used alike 2px Cold-Cool Focus Box, Leave Elements 2px; Hide original options / Tick box to move the focus box to the visible key.
9. **Safe border**: Red is a stop, Link failure, E-stop, No promotions, Decorate or Decorates; Green only means running and online, Not to say“Selected” (Select Cold Cyan).
10. **Be nice to the weak**: The light is always with the word; Different shapes and shapes (Truth, Ashpoint, Empty circle, Blink).

## Components

**Base and Panel** `<body class="hmi">` Blank and Font; `.panel` (`.panel-head` `.panel-title` `.panel-body` `.panel-foot`, `[data-theme]` Make yourself color and word); Dirt instrument windows `.window`; Lace Panel `.bezel` (Quadrant `.screw .screw-tl` Wait for the screw); Scale `.ticks`.
- Use: Any of the bands `data-theme` The area will change itself into the bottom and word of the topic, You can enter a part of the page.
- Not: Out of the panel to increase the projection to the level; The shadow is only inside.

**Text and Icons** `.label` (Small Label All)`.num` `.mono` `.unit` `.muted` `.h1` `.h2` `.h3` `.kv` (Key Right); Icons `.ico` (`.ico-sm` `.ico-lg`), All of them SVG.
- Use: Tags, Company, Time stamp `.label` / `.mono`, Do not write another name.
- Not: Write the unit as big as a number; Icon without `aria-hidden` Or buttons without `aria-label`.

**Status light** `.lamp` + `is-on` `is-run` `is-ctrl` `is-warn` `is-danger` `is-idle` `is-off` `is-blink`, Size `.lamp-sm` 8 · Default 10 · `.lamp-lg` 14 · `.lamp-xl` 22.
- Use: Light and text are always in touch; `is-blink` Only for uncertain failures.
- Not: Just a row of unwritten lights; Keep the normal lighting running.

**Read** `.readout` (Default 44px)`.readout-sm` 36 · `.readout-lg` 56; Status `is-ok` `is-warn` `is-danger` `is-ctrl`; Embedded `.window.slot` in.
- Use: Unit `<span class="unit">` Do the horns; Same point decimal fixed.
- Not: Read Word Wrap; Use uneven numbers; Put the unit in the middle of the number.

**Telemetry reading card** `.gauge` (`is-warn` `is-danger`)Next is `.gauge-head` (`.gauge-title` `.gauge-code` + Light)→ `.gauge-value` (`.readout` + `.gauge-set` Set / Limits)→ `.range` Security of the area → `.range-scale` → `.spark` Trend minibus → `.gauge-foot` (Low / High / Trends).
- `.range` Located with four variables: `--lo` `--hi` Safe zone (Green Belt), `--sp` Set Point (Cyan), `--v` Current (Arrow Down), Writing a percentage, For example `style="--lo: 20%; --hi: 70.8%; --sp: 54.2%; --v: 52%"`.
- Use: Screen 3–4 Zhang Side; Over time CAG `is-warn` / `is-danger`, Read, Arrow, Border, Changing the color together.
- Not: Imagine the scale and does not match the actual; Second point in Carlisle.

**Parts LED Cylindrical scale** `.ledbar` Each part is one `<i>`: Lighting added `.on`, Falling in the Amber area `.on.warn`, In the red zone `.on.danger`; Thin `.ledbar.thin`, Toward `.ledbar-v`; Below `.ledbar-scale` Rating. Whole column `role="img"` and `aria-label`.
- Use: A column fixed with a three-point threshold (For example 20 Parts = 12 Green / 5 Amber / 3 Red), All stations are consistent; Read and Columns, Read the highest number of bright colors.
- Not: In different parts per pillar; Draw only columns, not values.

**Insignia** `.badge` + `.badge-ok` `.badge-warn` `.badge-danger` `.badge-ctrl`, In fact only `.badge-solid` (Amber + Black).
- Use: The badge only expresses state, Not to look like a power point.
- Not: The word is placed on the red bottom (3.8:1).

**Key** `.btn` Default is the steel key 48px; `.btn-start` Cold Start Key · `.btn-warn` Amber (Manual takeover, One screen at most)· `.btn-ghost` Text Keys · `.btn-danger` Redside (Only in the confirmation box)· `.btn-icon` Square Icon Keys (Must be written `aria-label`); Size `.btn-sm` 40 · Default 48 · `.btn-lg` 56; Put the lock in `<span class="btn-led">` And use `aria-pressed="true"` Light; Disable writing `disabled` Or `aria-disabled="true"`.
- Use: The word begins, Tell the result (“Start”“Write Setpoint”“Confirm”); Go on to have a journey.
- Not: A row of three real-colour keys; Capsule Key; Start and stop on a line.

**E-stop** `.estop-unit` > `.estop-wrap` (Warming Circle)> `button.estop` (72px Red mushroom head, White text + Warning symbols)+ `.estop-label`.
- Use: Put alone, Lacking around; Always in the operating position.
- Not: Immediately stop for prohibition; Put the general key next to it.

**Double interlock switch** `.interlock` (`role="radiogroup"`)It’s a pair `<input type="radio">` + `<label for>`; Second tab `.is-manual`, The hour of the amber. **Arrange Selector** `.selector` Three-level version, There are cards between the archives.
- Use: Auto / Manual, Locked in / Bypass, On land / Remote / Repair such“Only one to choose”Status.
- Not: Put two separate switches together and lock each other.

**Step-by-step modem and dial switch** `.stepper` = `−` Keys + `.stepper-val` (Value + Company)+ `+` Keys, `is-warn` Time value becomes amber; `.toggle` Use `<label>` Covered `<input type="checkbox">` + `<i>` + Text.
- Use: Step Keys 48 × 48; Number fixed small number and with unit corner.
- Not: Smallen the step-by-step key 32px; The number can be misleading.

**Warning and listing** Top `.banner` (Red)`.banner-warn`: `.banner-icon` + Serious Level Insignia + `.banner-code` + `.banner-title` + `.banner-meta` (Time · Channel · Confirmed)+ `.banner-actions`. List `.alarms > .alarm`, Added to Serious Level `.alarm-crit` `.alarm-warn` `.alarm-info`, Add by Process Status `is-ack` `is-cleared`; There is a light, Insignia, `.alarm-time`, `.alarm-code`, `.alarm-ch`, `.alarm-text`, `.alarm-state` And operation keys.
- Use: Reverse by Time; Each one has a grade, Time, Channel, Confirmed state; Unidentified flash.
- Not: Three shots at once; Keep the re-signed police on the red.

**State lamp** `.lampgrid > .lampcell` (`.lampcell-head` Light + ID, `.lampcell-name`, `.lampcell-reading`), The state is added `is-warn` / `is-danger`.
- Use: A one equipment, Next to the light and text status and readings; Four or two columns.
- Not: Just the lights, not the text; Differentiate by Color“Standby”and“Offline” (One is the gray, One is an empty circle).

**Channel Parameters** `.table-wrap > table.table`: `caption` Write the name, Number of `.num` Right, Unit `.unit`, Volume `.mono`, Statebar with badge or `.ledbar.thin`, To mark `tr.is-warn`; Table `.table-note` Write a note.
- Use: Header 40px, Row 52px; One of the units, Units written on a table or a single column.
- Not: The number left or left; Combining two units in one cell.

**Forms** `.field` (Label on top, Explain below)+ `.input` `.select` `.textarea`; Use the entrance box `.input-group` + `.input-suffix`; Down `.select-wrap` Drop Arrow Icon; Error Writing `aria-invalid="true"`, Input Box Add `.is-error`, `.hint.is-error` Write the scope, Use correctly `.is-ok`; `.check` / `.radio` The square key (Selected = Whole light, Tick Boxes, Choose a single point), `.toggle` It is a switch; Multiple use `.field-grid`, Transrega `.span-2`.
- Use: Input 16px (No automatic magnification on the phone), 48px High; `<form>` Not to send the address.
- Not: Only with the word label; Mix two controls in a form; The mistake is red and not writing.

**Tip, Toast, Confirmation Box, Empty, Progress** `.notice` (Cold blue)+ `.notice-success` `.notice-warning` `.notice-danger`; `.toast` (`.toast-danger`); `.dialog-scrim > .dialog` (`.dialog-head` `.dialog-body` `.dialog-foot`, Width 480); `.empty` (`.empty-art` + `.empty-title` + `.empty-text` + One key); `.progress` (`style="--p: 72%"`, `is-warn` `is-ok`).
- Use: Confirming the box title is a problem, Write the consequences (“Confirm the down”Not“OK”); Dangerous key on the right, but not the default focus; The empty state says why it is empty, Next step to where.
- Not: Reporting the errors to be dealt with; Put long forms in the confirmation box; Empty state only“No data”.

**Nav** `.appbar` (`.brand` + `.brand-mark`, `.appbar-nav`, `.appbar-meta`, `.clock`); Tabs `.tabs > .tab` (`aria-selected="true"`).
- Use: The top wall system state lamp, Site Name, Clock and Clock; Tabs are used to cut images.
- Not: There are over nine entrances in the top; Just put the alarm numbers on the icon.

## Theme

- Deep steel dark (Default, Can also be written `data-theme="dark"`): Control Room, Night duty, Dark Light Workshop.
- Outdoor light (`data-theme="light"`): Open-air device panel, Strong light in the day. Deep, Bold Edge, Colour depth; LED Keep bright fills with columns.
- To `<html>` Or any additional `data-theme`, The same variable value, Components need to be changed. When the web page follows the system, pcs `[data-theme="dark"]` Change to `@media (prefers-color-scheme: dark) { :root { … } }`.
- Charts and designs only paint with variables, No need to paint on two subjects.

## Fit / Not suitable

- Fit: Industry HMI Touch screen, Precision instrumentation, Energy central and dispatch screens, Building and equipment panel, Monitoring of the environmental power, Laboratory instrument software.
- Not very suitable: Consumer Marketing Page, Read the product, Child products——It’ll look too hard, TAC.

## In English

Anvil is built for control rooms and shop floors. Forged-steel dark surfaces (`#0D1116` page, `#151B22` panels, `#090C10` recessed instrument windows) with machined aluminium edges and 16.8:1 body text. Colour means safety and nothing else: green `#22C55E` running, cyan `#0EA5E9` control and setpoints, amber `#F59E0B` warnings and manual override (always with black text, 8.8:1), red `#EF4444` trips, interlocks and the e-stop. Every status pairs a lamp with a word and a shape, so colour is never the only cue. Keys are 48px by default and 56px for critical actions, taps are spaced 12px apart, and the 72px e-stop sits alone inside a hazard-striped ring. Readouts use DIN-style tabular numerals at 36 / 44 / 56px with small unit tags; LED bar meters split into fixed green / amber / red zones; interlock toggles are radio groups so two states can never be on at once; alarms always carry severity, time, channel and acknowledgement state. Corners are 2 / 4px, relief comes from inset shadows, and there are no glows or purple. Dark steel is the default; `data-theme="light"` gives a high-contrast sunlight theme where every text colour still clears 4.5:1.
