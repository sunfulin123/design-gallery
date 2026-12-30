# Bullion

A restrained finance system for wealth management, asset allocation, bookkeeping and serious reporting: ivory paper, white ledger cards, deep pine green and a touch of matte gold. Song serif for headlines and totals, a clean sans for the interface, tabular lining numerals that are right-aligned and never wrap, and gains or losses that always carry a triangle and a sign. Calm and trustworthy, like a ledger that balances.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **Numbers are sacred**. Amount, Net value, Rate of return, Compared to all `tabular-nums lining-nums`, Right, No line break, No word length, No decimal places saved. Small numbers to one, It’s as big as it gets.
2. **Paper, Ink, Kim, Just three**. Ivory paper, White Account Card Data, Deep green speech, The gold is only for the rank badge, Important rule lines and seals. 9% of the screen is paper and card.
3. **Wire is hard, Angle is square**. 1px Stone line, 2px Green rules line opening head and collection, A double line below. Circle Only 2px and 4px, Card is not projected.
4. **The fall does not say dark words**. Outside of the red green must be a direction triangle and a positive number; Red up green fall (Default)The international green up and red fall only four variables.
5. **Prejudice is dignity**. No gradient, No large area of gold, No capsule button. Honor is from the match, White and consistent numbers.

## Colors

Contrast by WCAG Yes, All is the real value measured. Sword (Less than 18px Bold or 24px General)To 4.5:1 and up, Lines and Graphics 3:1 and up.

### Ivory (Default)

| Roles | Variables | Value | Contrast and Usage |
| --- | --- | --- | --- |
| Ivory paper · Page | `--color-bg` | `#F7F6F2` | Pine-to-Paper 15.7:1; Not to be pure |
| Book Card · Surface | `--color-surface` | `#FFFFFF` | Ink 17.0:1; Cards, Tables, Blast layer |
| Late · Subsurface | `--color-surface-2` | `#EFECE4` | Ink 14.4:1; Header, Groups, Read-only Input Box |
| Pine ink · Body | `--color-text` | `#121F1A` | On paper 15.7:1, To the Late 14.4:1 |
| Ashes and lime · Minor | `--color-muted` | `#5F6B63` | On paper 5.2:1, Right 5.6:1, To the Late 4.7:1, Don’t be low |
| Stone Line | `--color-line` | `#DDD8CC` | Decorated line (Right 1.4:1), Not to take information alone |
| Control Edge | `--color-line-strong` | `#7A827A` | Right 4.0:1, To the Late 3.4:1; Input, Check box |
| Rule line | `--color-rule` | `#0F2E26` | Header 2px Top Line, Total line, Line |
| Deep green · Primary | `--color-primary` | `#0F2E26` | On paper 13.5:1; Primary, Selected, Current item |
| Green suspension | `--color-primary-hover` | `#184237` | Ivory against it 10.4:1 |
| Green bottom | `--color-primary-soft` | `#E3EAE5` | Ink 13.9:1; Selected rows, Current Navigation |
| Word green | `--color-primary-ink` | `#F7F6F2` | To green 13.5:1 |
| Old gold · Dots | `--color-accent` | `#9A7432` | On paper 4.0:1, To green 3.4:1; Only line and graphics |
| Pyramid | `--color-accent-deep` | `#7A5A1E` | On paper 5.9:1, To the bottom 5.4:1; It’s all in gold |
| Kim Asakura | `--color-accent-soft` | `#F3EBD9` | Gold for it 5.4:1; Respect logo, Gold badge |
| Word of gold | `--color-accent-ink` | `#121F1A` | To gold 4.0:1; Only for big letters and seals |
| Pine · Success | `--color-success` | `#1B6B47` | On paper 6.0:1, To the bottom 5.5:1 |
| Amber · Remembered | `--color-warning` | `#8A5A0B` | On paper 5.5:1, To the bottom 5.1:1 |
| Amber | `--color-warning-fill` | `#BF7F0F` | Right 3.4:1; pt, Progress, No Words |
| Red · Error | `--color-danger` | `#A5232E` | On paper 6.7:1, To the bottom 6.0:1; White words to it 7.3:1 |
| Indigo · Alerts | `--color-info` | `#2B5486` | On paper 7.2:1 |
| Rise · Red | `--color-gain` | `#B3262A` | Right 6.5:1, To the bottom 5.4:1 |
| Fall · Green | `--color-loss` | `#1E6F47` | Right 6.1:1, To the bottom 5.2:1 |
| Color bottom | `--color-inverse` | `#0F2E26` | Ivory 13.5:1; Toast, Floating Tips |
| Focus | `--color-focus` | `#0F2E26` | 2px Stroke, Leave Elements 2px |

- **Ink in five** `--ink-1` to `--ink-5` (`#E9E5DB` `#CFC9BA` `#A39C8C` `#5C665F` `#121F1A`)Give the map, Bones screen, Greyscale Chart; 5th level is the subject to change.
- **Chart 6 Colors** `--chart-1` to `--chart-6` (`#0F2E26` `#3F7D63` `#9A7432` `#5B7285` `#9A5B45` `#74556B`)It’s class color, The elephant paper is 3:1 and up. First line chart-1, Contrast Line chart-3.
- **The state is low + Coloured Dark**, Every pair is there 4.5:1 and up. Wrong with Red, It must be a symbol and an explanation.
- Approximate use: Paper and Card 90%, InkGreen 7%, Line and Late 2%, Kim 1%.

### Upward falling: Two Habits

The increase is only with four variables: `--color-up`, `--color-up-soft`, `--color-down`, `--color-down-soft`.

- Default (Do Not Write any Properties)Habit within, **Red up green fall**: `--color-up` Point `--color-gain`, `--color-down` Point `--color-loss`.
- To `html` Or any additional `data-market="intl"` This is an international habit, **Green and red and falling**: The two groups are directed to the, The component is not to change.
- Pixel `--color-flat` (Same as secondary text)Added a short.
- Either way, Triangulations and positives are changing: The upper triangle is the upper, Fall is the down triangle. The color is a third-digit insurance.

### Late night shop (`data-theme="dark"`)

Deep green coal, Soft gold and silver ash, No purely black and white.

| Roles | Value | Contrast |
| --- | --- | --- |
| Page | `#0B1311` | Soft White to Bottom 14.6:1 |
| Book Card | `#111B18` | 13.6:1 |
| Late | `#17241F` | 12.4:1 |
| Soft white · Body | `#E9E2D3` | Bottom 14.6:1 |
| Silver ash · Minor | `#A2ADA6` | Bottom 8.1:1, Right 7.6:1 |
| Stone Line | `#243430` | Decorated line |
| Control Edge | `#62736B` | Right 3.5:1 |
| Rule line | `#C4BDA9` | Right 9.4:1 |
| Ivory · Primary | `#E9E2D3` | Bottom 14.6:1; Ink on it 14.6:1 |
| Cobalt gold | `#C9A45C` | Bottom 8.0:1 |
| Soft Gold | `#E0C486` | Bottom 11.1:1 |
| Rise | `#F27C78` | Right 6.6:1, To the bottom 5.8:1 |
| Fall | `#6FC79A` | Right 8.6:1, To the bottom 7.5:1 |
| Red | `#F08A93` | Bottom 7.9:1 |
| Amber | `#E0B25A` | Bottom 9.6:1 |
| Pine | `#7CC3A0` | Bottom 9.1:1 |

The lowest pair in the night is the color to the shallow bottom 5.8:1, All over 4.5:1.

## Type

- Serif `--font-serif`: Page Title, Document name, Total Asset. The Latin letter goes first Iowan Old Style / Palatino / Cambria / Charter, Chinese to Song body. Use only 400 and 700 Two. No use Georgia These old numbers are, The numbers are all lined up.
- Bold `--font-sans`: Tables, Tags, Buttons, Toolbar, Notes. System Interface Fonts, Chinese in the apple / Black Body / MiSans / Microsoft is Yahoo. 400 / 500 / 600 Third, Not needed 700.
- Mono `--font-mono`: Run, Seat number, Audit trail number. SF Mono / Menlo / Consolas. Only to identify, No need to pay the amount.
- Type scale (px): 2xs 11 · xs 12 · sm 13 · md 14 (Interface, Tables, Buttons)· lg 16 (Input, Card title)· xl 18 · 2xl 22 · 3xl 28 · 4xl 36 (Total Asset)· 5xl 48 · 6xl 60.
- Line height: Total assets and big titles 1.15, Title 1.3, Interface and Table 1.45, Body 1.6, Disclaimer 1.8.
- Cracker `--container` 1200, Right to each 40; No more words than one line 40em.
- Chinese Details: No itinerary; Quote“”; A gap between Chinese and numbers; Date Written 2026-12-04.

## Digital norms

- Add numbers `.num`: Wait for a line, No line break, No word length. Number lists and cells in the table `.num`, AutoRight Alignment.
- Full currency symbol and two decimals for the amount; Rate of return, Keep two decimals as a share; Net value is four.
- Fall is written“Triangle + Negative number + Numbers”: `+3.42%` Triangle, `-0.86%` Triangle, `0.00%` Shortly.
- Ban: Put a amount from the middle; Use old numbers; Save decimals for alignment only; Number of numbers or in the.
- No numbers in the table are also on the right side: Total Asset of the Visa Card, Indicators, Indicator block, Account summary, The number is right, Left tab. Indicator is“Tags + Points + Value”, Like a book in the book.

## Spacing, Rule, Radius, Shadow

- Spacing 4px Started: `--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 24 · `-6` 32 · `-7` 48 · `-8` 64 · `-9` 96. In the table 12 / 16, Card 20 / 24, Between Columns 96.
- Rule: `hr.rule` 1px Threads · `hr.rule-mid` 2px Rule line · `hr.rule-double` (Up 2 Down 1, Totals and headers)· `hr.rule-gold` 2px Gold Line, One screen at most.
- Line height: `--row-compact` 32 (Decoration)· `--row` 44 (Default)· `--row-loose` 56 (To touch).
- Control High: `--control-sm` 32 · `-md` 36 · `-lg` 44.
- Radius: `--radius-sm` 2 (Buttons, Input, Tags, Tables)· `-md` 4 (Cards, Panel, Dialogs)· `-xl` 6 (Only for the cranes and big dishes)· `-full` (Only for the caps, Risk capsule, Switch, Avatar).
- Shadow: No card. `--shadow-sm` _Other Organiser, `--shadow-md` Give menus and light tips, `--shadow-lg` To the window.
- Motion: `--dur-fast` 120ms, `--dur` 180ms, No bouncing or jumping; System opened“Reducing dynamic effects”Time for 0.

## Components

**Bottom** `.ledger` (Paper + Default Fonts, To body)`.rule` `.rule-mid` `.rule-double` `.rule-gold`; Mark `.seal` (`.seal-sm` `.seal-lg`)It is a green square plus an golden frame, Fire“Balance”, Brand, Document name, Deposits; Signing `.stamp` It’s a round gold seal (Insider svg), Small disruption 8 °, Only in re-examination, Authorized Certificate, A page up to two.

**Layout** `.wrap` (Cracker)`.stack` `.row` `.row-between` `.grow` `.grid-2` `.grid-3` `.grid-4` `.split` (Sidebar 4 column + Body 8 column)`.num` `.mono` `.muted`.

**Card and Indicator** `.card` (White, 1px Stone Line, 4px Radius, No Shadow)+ `.card-head` (`.card-title` Line Header, `.card-sub`)`.card-body` `.card-foot`; `.card-gold` Top one 2px Gold Line (John Henka); `.card-quiet` Melancholy; `.card-inverse` Ink-Green Bottom. Indicator block `.stat`: `.stat-label` Small Label + `.stat-value` Big numbers + `.stat-sub` Line falls.
- Use: No more than two card styles in one page; A maximum of four indicators.
- Not: Box (Add a card with a boundary), Shade the card.

**Asset of Assets** `.card > .overview`: `.overview-main` (Column + `.overview-total` Serif 36px Total Asset + `.overview-delta` + `.overview-kpis` Four indicators, Tab on left, Number of points to the right)· `.overview-chart` Net value trends · `.overview-foot` Configure the ratio and legends. Use of the narrow place `.overview.is-compact` Line up.
- Use: The total amount next to the upward drop capsule; No more than four indicators.
- Not: Pie, Ring Chart, 3D Charts; The list of tens of indicators.

**Charts** All of the Union svg: `.chart` Trends (`.chart-grid` Grid, `.chart-label` Temperature, `.chart-area` Area, `.chart-line` Main Line, `.chart-bench` Dotted baseline, `.chart-dot` Key point, `.chart-tip` Hint Box)· `.bars` Monthly Reward Pillar (High on `style="--h:43"`, Drop `.is-down`)· `.spark` Mini-moment. Configure the ratio `.alloc` (Each section `style="--w:46"`, Colour `.c1` to `.c6`)+ `.legend` Legend (`.is-list` Platoon with Amounts).
- Use: Temperature, Company, A number of dates; Dotted contrast line; First line chart-1.
- Not: Unlabeled line; More than 6 colors; Repeat the order and order.

**Keep a schedule** `.tbl-wrap > .tbl`. Two lines of table: First line `rowspan` The name is in line, Group Name `th.tbl-group` (Gold word); On the table 2px Ink Green Rule Line, Down 1px; `tfoot` Total of above 1px, Two lines down. Number Lega `.num` Right; `th[aria-sort]` The triangle of order. Line State: `tr.is-hover` Stop · `.is-selected` Selected (Green bottom + Left 2px Rule)· `.is-marked` Attention (Light gold + Golden Line Left, Dissenting pending review)· `.is-muted` Slanted · `.is-subtotal` Subtotal. Density: `.tbl-compact` 32px Line height · Default 44px · `.tbl-loose` 56px. `.tbl-lines` A line between the groups; `.tbl-zebra` The spell is only used in printing. Use under table `.tbl-note` Write caliber.
- Use: First name, And the numbers; Ledo has two lines of headlines, Grouped line; Total of the Gross, Add.
- Not: Rounded Table, Cell Shadows; Three or more Grissett numbers; The fall is only red green.

**Falling capsule** `.delta` + `.is-up` / `.is-down` / `.is-flat` (Three states have to write one, Not writing is a flat-screen style without direction); `.delta-plain` Word and Triangle; `.delta-lg` Big One. The negative is written in the text, Triangular css Paints.
- Use: Tables, Indicator block, Use it in the box.
- Not: Coloring alone; Character ▲ ▼ (The size of each font is different, Untold).

**Tags, Corner, Tier badge** `.tag` (Melancholy)+ `.tag-outline` `.tag-solid` `.tag-gold` (Light gold, Pyramid, Gold Line: Respect logo)`.tag-success` `.tag-warning` `.tag-danger` `.tag-info` `.tag-sm`; Corner `.badge` (Red)`.badge-quiet`; Status point `.dot` + `.dot-success` Wait; Tier badge `.tier` + `.tier-gold` `.tier-silver`, The small name of the class.
- Use: Hierarchy is gold, Silver, Standard three.
- Not: Make the label a power point; More than two screens“Respected”.

**Certificate and Account** `.voucher`: `.voucher-head` (Column + Lined Document Name + Waiting for a single)· `.voucher-meta` (Date of account, Currency, Transfer to Account, Four columns, Narrow place `.is-3` / `.is-2`)· `.voucher-body` Credits · `.voucher-perf` On a suture · `.voucher-foot` Deposits (`.sign-row > .sign`, `.sign-plain` Printed version, `.sign-line` Lineup)and `.stamp`. Account summary `.statement` (4G, `.is-final` The end of the gold line; `.is-2` Two lines); Water account `.rows` (Date, Summary, Amount, Balance).
- Use: Single number and broad fonts; The loan is signed; All accounts are only four.
- Not: Approximate amount; No single number and no date; Seal stamp on text.

**Risk** 5 degrees `.risk-scale > .risk-level` (`.is-low` R1–R2 · `.is-mid` R3 · `.is-high` R4–R5, Current Level Add `.is-active`); With the indicator `.risk-gauge` (`style="--lv:4"`); Capsules in the table `.risk-tag` (`<b>R3</b>Moderate`).
- Use: Levels are always written“R + Numbers + Name”Three paragraphs.
- Not: Invent the sixth stage; Colour only without name.

**Hint Banner** `.notice` (Green left)+ `.notice-gold` (Gold Line: Compliance Hint)`.notice-success` `.notice-warning` (Amberdee: Near the ceiling)`.notice-danger` (Red Under: Rejected)`.notice-info`; It’s an icon, `.notice-title`, `.notice-text`, Optional `.notice-action`. Toast `.toast` (The green slopes, 3 Seconds disappear); Floating Tips `.tip`.
- Use: What is it, To do what; Can operate for a move.
- Not: Warn in gold; 5 of 6 screens; Reporting the errors to be dealt with.

**Process Time Axis** `.flow > .flow-step` (`.flow-dot` Dots, `.flow-head` Title and `.flow-meta` Role Time, `.flow-body` Opinion Panel, `.flow-actions` Actions); Status `is-done` `is-current` `is-rejected` `is-pending`. Horizontal approval chain `.flow-h`. Audit of fluids `.audit` (Time, guests, Actions, Track number).
- Use: Each step is to write the role, Name, Time; Current step to action.
- Not: Five steps to the same dot; Remove the previous record after returning.

**Buttons** `.btn` (Green truth)`.btn-secondary` (Stroke)`.btn-ghost` (Text)`.btn-accent` (Phnom Penh, Respecting the Canal, One screen one)`.btn-danger` (Red; Add `.btn-secondary` It’s a side page)`.btn-link` (Text Chain); Size `.btn-sm` 32 · Default 36 · `.btn-lg` 44; `.btn-icon` Square Icon Button (Must be written `aria-label`); `.btn-group` Button Group; `.btn-block`. Disable writing `disabled` Or `aria-disabled="true"`.
- Use: An area with a solid button; The word begins, Tell the result.
- Not: Caption Button, Gradient, Shadow; Three solid buttons at a time.

**Forms** `.field` Covered `.label` (`.opt` Write“Optional”)+ Controls + `.hint` (`.is-error` / `.is-ok`); `.form-grid` Two-column form (`.is-full` Fill). Controls `.input` `.select` `.select-wrap` `.textarea` (`.input-sm` `.input-lg`); Read-only `[readonly]` Melancholy (The system calculates the value); Error Writing `aria-invalid="true"`. With the unit `.affix`; With Precursor Icon `.input-wrap`; Currency + Amount + Button `.input-group`. Check, Radio, Switch `.check` `.radio` `.switch` Use `label` Covered `input`; Block Controls `.segmented > .segment` (Single Group, No script).
- Use: Label on top, Explain below; Amount in currency, Right, Two decimals.
- Not: Use placeholder as label; Only red box is wrong; Use the number box with the arrow.

**Nav** Top Bar `.topbar` (`.brand` Brandmarks + Name, `.topbar-nav` Current item `aria-current`, `.acct` Account Switch); Tabs `.tabs > .tab` (Current under 2px Ink Green Line); `.breadcrumb`; `.pagination > .page`; Sidebar `.sidenav` (Current green shade + Left line).
- Use: Navigating up to seven columns; Numeric `.num`.
- Not: The present gold mark; Capsule Navigation.

**Dialogs, Empty, Progress** `.dialog-scrim > .dialog` (Title is a problem, `.dialog-foot` Button Write Consequences); Empty `.empty` (Thread Icon + `.empty-title` + `.empty-text` + Button); Progress `.progress` (`style="--p:68"`, `.progress-gold` Gold Line, `.is-over` Extremely red); Bones screen `.sk`.
- Use: Dangerous button on the right, Not a default focus; The empty state says why it is empty, Next step to where.
- Not: Extend the window; Empty state only“No data”; Rounding when loaded.

**Body of the report** To the Quarter, Annual, Description of the book `.report`, Write directly inside `p` `h2` `h3` `ul` `table`, Do not need to be added one by another.

## Theme

- Ivory (Default): Written in `:root`. You can write too `data-theme="light"`, Use a dark color.
- Late night shop `data-theme="dark"`: Deep green coal `#0B1311`, Soft Gold White `#E9E2D3` (14.6:1), Silver is written `#A2ADA6` (8.1:1). The main button turns to ivory, Ink on it 14.6:1; Gold is lighting `#C9A45C`, Only line and label; Focus Box Gold, More visible.
- To `html` Or any additional `data-theme`, The same variable value, Components need to be changed; With `data-theme` The elements will lay their own bottom and their words. When the web page follows the system, pcs `[data-theme="dark"]` Change to `@media (prefers-color-scheme: dark) { :root { … } }`.
- First to the elephant, Cut to the late night again; Each text in two subjects is 4.5:1 and up.

## Fit / Not suitable

- Fit: Client desk for private wealth and asset management, The institution holds and accounts, Professional accounting and budgeting tools, Quarterly annual reports and notes, Report page that requires a list of numbers.
- Not very suitable: Promotional pages to the public, Recreational and social products, Products for children——It’ll look too serious.

## In English

Bullion is a restrained finance system. Ink `#121F1A` on ivory paper `#F7F6F2` (15.7:1), white ledger cards, deep pine green `#0F2E26` as the primary (13.5:1 on paper) and matte gold `#9A7432` only for rules, tier badges and seals; gold text uses a deeper `#7A5A1E` (5.9:1). Song serif carries headlines and asset totals, a system sans carries the UI, monospace is reserved for reference codes. Every amount, NAV, return and share uses tabular lining numerals, is right-aligned and never wraps; a gain or loss always shows a triangle and a sign, so colour is never the only signal (red-up by default, `data-market="intl"` for green-up). Corners are 2px or 4px, cards have no shadows, tables open with a 2px rule and close totals with a double rule. Add `class="ledger"` to `body`, link `tokens.css` then `components.css`, and switch to the night theme with `data-theme="dark"` (`#0B1311` with soft-gold text, 14.6:1).
