# Civic

An accessible design system for public services, nonprofits and health or welfare forms: a white paper canvas, warm stone blocks, pure charcoal ink, solid-ledge green buttons, an unmissable yellow keyboard focus, and strict semantic colors that never rely on color alone.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **One page one thing**. Just one question per page or one decision; The page title is the problem, For example“Who needs it at home? ”.
2. **Colour is disciplined**. Pine `#006837` Only give“Down”Main buttons and closings; Deep blue `#1D5B9B` Only to link; Good red `#C41E1E` Only to make errors and must be blocked; Amber `#B45309` Only for time; Light Yellow `#FFDD00` Focus on the keyboard.
3. **Never just by color**. Link always underlined; Error = Red line + Bold description + Input `aria-invalid="true"`; Progress = Color belt + Check + “Done”Text.
4. **Zero Decoration**. Zero Changes, Zero shadows; Circle Only 0 and 2px; Level based on heat stone and line, The button sensation comes from 3px Entity Bottom.
5. **L, Stable, See clearly**. Body 19px (Phone 18px), Line height 1.55, Length is not more 66ch; Click not less than target 48×48; Body Contrast 19.58 : 1, Secondary Words to Paper 7.55 : 1.

## Colors

All Contrast By WCAG 2.x Relative Brightness Formula, Take two small numbers, and `components.html` The matrix is consistent. Big word 19px Bold (≥ 18.66px Bold)Or 24px and up, AAA Litre 4.5 : 1; Remaining text AAA Litre 7 : 1.

### Daytime heights (Light, Default)

| Roles | Variables | Hex | Where to use · Contrast |
| --- | --- | --- | --- |
| White paper | `--color-bg` | `#FFFFFF` | Whole page, Forms, Review; Charcoal 19.58 : 1 |
| Hot stone | `--color-surface` | `#F3F4F6` | InfoBox, Summary, Select Card, Secondary; Charcoal 17.79 : 1 |
| Sub-blocks | `--color-surface-2` | `#E5E7EB` | Header, Unit Box, Subbutton suspended; Charcoal 15.82 : 1 |
| Divider | `--color-line` | `#D1D5DB` | Separation, Cardside; Only Separate, Can not open message |
| Control Edge | `--color-line-strong` | `#0B0C0C` | Input, Radio, All elections 2px; On paper 19.58 : 1 |
| Pure carbon · Body | `--color-text` | `#0B0C0C` | Title, Body; On paper 19.58 / Hot Stone 17.79 / Sub-blocks 15.82 |
| Secondary Text | `--color-muted` | `#4B5563` | Tip, Notes, Header; On paper 7.55 (AAA)/ Hot Stone 6.86 (AA) |
| Pine · Primary | `--color-primary` | `#006837` | White text 6.91 : 1 (19px Bold is large, AAA) |
| Pleasant green | `--color-primary-hover` | `#005A30` | White text 8.38 : 1 |
| The deep green entity | `--color-primary-ledge` | `#003B1F` | Button Bottom 3px Steps; White text 12.76 : 1 |
| Secondary | `--color-secondary` | `#F3F4F6` | Charcoal 17.79 : 1; Bottom `#6B7280` (On paper 4.83 : 1) |
| Irreversible | `--color-danger` | `#C41E1E` | White text 5.91 : 1 (Display AAA); Hover `#A51B1B` 7.57 : 1 |
| Deep blue · Links | `--color-link` | `#1D5B9B` | On paper 6.94 / Hot Stone 6.31; Hover `#003078` 12.39; Visited `#4C2C92` 10.08 |
| Light Yellow · Focus | `--color-focus` | `#FFDD00` | Charcoal 14.54 : 1; Yellow on paper 1.34, So it must be a pure black |

### Semantic (Color to color and title, -ink To the small word)

| Semantic | Solid Color · White text | Colour for Text (Paper / Hot Stone / Sub-blocks) | -ink Sword | Light · ink To the bottom |
| --- | --- | --- | --- | --- |
| OK / Passed / To finish | `#006837` · 6.91 | 6.91 / 6.28 / 5.58 | `#004B28` On paper 10.30 | `#E6F2EA` · 8.96 |
| Alerts | `#1D5B9B` · 6.94 | 6.94 / 6.31 / 5.61 | `#164A80` On paper 9.03 | `#E8F0F8` · 7.84 |
| Error / Blank | `#C41E1E` · 5.91 | 5.91 / 5.37 / 4.77 | `#9B1C1C` On paper 8.15, Heatstone 7.40 | `#FDEEEE` · 7.23 |
| Time Reminders | `#B45309` · 5.02 | 5.02 / 4.56 / 4.05 (Just a big word) | `#8A3A0A` On paper 7.80, Heatstone 7.09 | `#FDF3E6` · 7.11 |

- Real color only do three things: 5px Color or thick boundary, Solid Title (19px Bold White), Solid Button. More than 19px Small words change -ink.
- The secondary text is on the warm rock 6.86, Only to AA: The explanation in the hot stone 19px and up, Or direct ink.
- Amber is placed on the second part 4.05, Not to write.
- General usage: Paper and 90 percent, Carbon and secondary words; A maximum of one button on each screen.

### Night eye care (Dark, `data-theme="dark"`)

| Roles | Variables | Hex | Contrast |
| --- | --- | --- | --- |
| Deep Charcoal | `--color-bg` | `#0F1214` | Body 17.08 : 1 |
| Split | `--color-surface` | `#171B1F` | Body 15.73 : 1 |
| Sub-blocks | `--color-surface-2` | `#20262B` | Body 13.89 : 1 |
| Control Edge | `--color-line-strong` | `#9AA4AE` | To canvas 7.42, Splitting 6.83 (Non-Text ≥ 3) |
| Hot White Text | `--color-text` | `#F3F4F6` | To canvas 17.08 / Split 15.73 / Sub-blocks 13.89 |
| Secondary Text | `--color-muted` | `#B9C1CB` | To canvas 10.34 / Split 9.52 / Sub-blocks 8.41 |
| Glossy green · Primary | `--color-primary` | `#3DD68C` | Solid ink with charcoal 10.44; Text 10.02 / 9.22 / 8.15 |
| Blue · Links | `--color-link` | `#8DBEF5` | 9.68 / 8.91 / 7.87; Hover `#B9D7FA` 12.68 |
| Coral Red · Error | `--color-error` | `#FF8A80` | 8.23 / 7.58; Solid ink with charcoal 8.58; Mistake Light `#FFB4AD` To canvas 11.08 |
| Amber · Remembered | `--color-warning` | `#FBBF24` | 11.26 / 10.37 / 9.15; Solid ink with charcoal 11.73 |
| Light Yellow · Focus | `--color-focus` | `#FFDD00` | To canvas 13.96; Charcoal 14.54; Change to warm white `#F3F4F6` |

- The dark button, Title article, The word is all with carbon `#0B0C0C` (`--color-primary-ink` / `--color-status-ink`), No White Words.
- The coral red is only on the second part 6.69, No small words; Only on the painting and the pieces.
- Following the system, Replace Selector with `@media (prefers-color-scheme: dark)` In `:root`.

## Type

- System font only: `--font-sans` Latin letter goes `system-ui`, Chinese in the apple / Holly Bold / Throat; `--font-mono` Only to the number, Hex. No Network Fonts.
- Only two letters: 400 and 700. Not to detail, No need to emphasize.
- ID, Amount, Date and number: `.num` Or `font-variant-numeric: var(--numeric)`; Table Griga `.num-col` (Right).

| Queue | Variables | Size / Line height · Weight | Use |
| --- | --- | --- | --- |
| First Screen | `--text-display` | 60 / 1.1 · 700 | `.title-display` |
| Page Title | `--text-h1` | 44 / 1.15 · 700 | `.title-1`, This is the issue of this page |
| Block Title | `--text-h2` | 32 / 1.25 · 700 | `.title-2` |
| Groups · Title | `--text-h3` | 24 / 1.25 · 700 | `.title-3`, `.legend`, `.label-l` |
| Guide | `--text-lead` | 24 / 1.45 · 400 | `.lead` |
| Body · Input · Buttons | `--text-body` | 19 / 1.55 · 400 | `.body`, `.input`, `.btn`; Phone (≤ 640px)18 |
| Sword · Header | `--text-sm` | 16 / 1.55 · 400 | `.small`, Step Status, Nav |
| Corner · Hex | `--text-xs` | 14 / 1.4 · 400 | `.caption`; Smallest is 14 |

- Up to one screen 7 Type of Words: 14 · 16 · 19 · 24 · 32 · 44 · 60, The example itself is only this 7 Queue. On the phone `--text-body` Change to 18, `--text-display` Change to 44 (At `tokens.css` Reverse).
- Width: Paragraph, Tip, The errors are added `max-width: var(--measure)` (66ch, Book 36 Word).
- Reading the rhythm: Tags and Hints 4, Tips and Input Boxes 12, Between paragraphs 20, Between Form Groups 32, Between the bars 56, Between Blocks 64–96.

## Spacing, Radius, Rule, Goal

- Spacing 4px Started: `--space-1` 4 · 2 8 · 3 12 · 4 16 · 5 20 · 6 24 · 7 32 · 8 40 · 9 48 · 10 64 · 11 80 · 12 96.
- Cracker `--container` 1160px, Both sides `--gutter` 32px.
- Click the target: `--target-min` 48px; Control High `--control` 48, Start Button `--control-lg` 56; Radio, Check Visible Box `--choice` 32px, Complete to Point.
- Radius: `--radius-0` 0 (Input, Tags, Alerts, Cards)· `--radius` 2px (Buttons, Numbering Blocks). There is no other corner.
- Rule: `--hairline` 1px Separated · `--border-control` 2px Controls · `--border-thick` 5px Accent (Error bar, Error Box, Notification Borders, Bottom line)· `--ledge` 3px Entity Bottom.
- Shadow: 0. `box-shadow` Only to draw the zero-covered substrate of the entity and the focus below.
- Motion: Only color transitions `--dur-fast` 100ms; Press the button to drop the whole 3px. Not playing, No.

## Focus

The keyboard focus is the sign of this system, It’s part of the least time.

- Links, Details, The errors in the summary: Yellow Floor + Text for Ink + Top 3px Yellow Extension + Below 2px Pure darkness, Line down.
- Buttons: Whole piece is yellow, Text Charcoal, 3px The base of the entity becomes pure black.
- Input: Outer circle 3px Light Yellow `outline` + Inner circle 2px Charcoal, Red error is focused on the focus.
- Radio, Checkbox: Visible Box Out 3px Yellow Ring; Card-style plus card-side 3px Light Yellow.
- Real keyboard focus `:focus-visible` (Mouse click does not appear); Statistical demonstration in the show `.is-focus`.
- Dark Theme: Yellow is not changing, Clean black underlying to warm stone white.

## Components

### Service Page `.masthead` With Test Runbar `.phase`
White + Bottom 5px Green grid; `.masthead-brand` (36px Mark + Service name Bold + Small word), `.masthead-nav` (Links underlined, Current item `aria-current` Charcoal tones and underlined). Subsequent interview `.phase`: One `.tag` Add a sentence“This is the new service, Tell us where it is bad”. Front Page `.skip-link`“Jump to Body”, Usually hiding, Keyboard first Tab Appeared.

### Buttons `.btn`
`.btn-primary` (Pine + Deep Green Bottom)→ `.btn-secondary` (Hot Stone + Grass)→ `.btn-danger` (Good red + Deep Red Bottom, Only to confirm the page); `.btn-start` Yes 56px High, 24px Bold, Start the fist button, Each service only appears once. `aria-disabled="true"` For unusable. `.btn-group` Line the button and a text link (“Save and Continue”+“Fill again later”).
- Do: Button Write Action“Save and Continue”“Start application”; A shade of green.
- Avoid: Make a button with deep blue; Make the link like a button; Buttons with projection or gradient.

### Links `.link` With return `.back-link`
Deep blue + Always take the line; Suspend switch `#003078` And putting down the line; Visited `#4C2C92`. `.back-link` The left upper corner“Back Previous”, Carbon ink + Left Arrow.

### Step by step `.steps` > `.step`
Write above `.caption-l`“No. 2 steps, Total 4 steps”; Top of each step 8px Color belt + 36px Numbering Blocks + Name + Status. `.is-done` Green belt, Painting in the green, Status“Done · Date”; `.is-current` Coal bar, Carbon ink squares, Add `aria-current="step"`; Untouched Grey Belt, Empty, Secondary color name. Change the phone.

### Error summary box `.error-summary`
Above Page Title: 5px Straight Red Borders, `role="alert"`, Title“Yes 3 Need to be modified”, One word“Save a little more, The filled will not be lost”, Below `.error-summary-list` Each is a point, `href` Point to error input box id, Going straight through, Cursor goes in. Words and error statements above the input box in the summary should be word for word.

### Forms `.form-group`
`.label` Bold 19px Up → `.hint` Secondary Color → `.error-message` Bold for error depth → `.input` (Time of mistake `aria-invalid="true"`, And use `aria-describedby` Combined tips and errors). The wrong group `.is-error`: Left 5px Red is rough, Enter box for bright red. Input 48px High, 2px Charcoal ink edge, Straight Corner; Width by Content: `.input-w2` `.input-w4` `.input-w6` `.input-w10` `.input-w20`. With unit `.input-wrap` + `.input-affix` (“¥”“CNY”“m”). Set of Options `.fieldset` + `.legend`.
- Do: Error description“How to change”: “Post code should be 6 Bits”.
- Avoid: “Format Error”“Input error”; Make borders red and not write; Replace the label.

### Single card and check box `.choice`
Real one, The selection box is transparently covered 32px Visible Box, Whole is label, Keyboard and button can be used, Zero scripts. `.choice-radio` Circle, Select a solid dot; `.choice-check` Square, Choice is to compare (Not painting the real). `.choice-card` The big click area qualification card: 72px from, 2px Ed, Change the coal after choice + Warm stone, Right `.choice-meta` Status. The last one of each other `.choice-or`“Or”. `.choices-inline` To“Can / Need to help / Cannot”This short option is over.

### Public Notification `.notice`
5px Colour Borders + Same-Symmetric Title (Icons + 19px Bold White)+ Paper Text (`.notice-heading` 24px Bold + Statement). `.notice-info` Alerts (Deep blue), `.notice-success` Done (Pine), `.notice-warning` Time Reminders (Amber). Time-bound reminder must include a specific date and moment.

### Details `.details`
Native details and summary Elements, Zero scripts can be opened. Summary rows `.details-summary` It is a deep blue line + Little Triangle (Expand Backwards); Body `.details-body` On the left 5px In the gray. Used to put“What kind of helper can apply for”Most people do not need this, The minority must see the explanation.

### Insert Caption `.inset`, Visible tip `.warning-text`, Split `.block`
`.inset` Left 5px Grey, Additional rules; `.warning-text` Yes 36px One in the coal“!”Add a bold (“Please don’t remove your old arm until work is done”), Icon `role="img"` Add `aria-label="Note"`; `.block` The hot stone information, Fire“Materials to be prepared”.

### Checklist `.summary-list`
Before submitted“Check your answer”: Each row `.summary-row` Three Columns“Problem / Answer / Edit”, Modify Link Use `aria-label` Write the full question name (“Changing the applicant name”), Not just reading a series“Edit”.

### Status `.tag`
Angle, Bold 16px, Light + Deep ink: `.tag-success` Match / Done, `.tag-info` To evaluate / Test Run, `.tag-error` Not passed, `.tag-warning` Nearing closure, Neutrality is, `.tag-solid` Charcoal Invert. All ≥ 7 : 1.

### Confirmed return `.receipt`
`.receipt-banner` Green shore (White text): 44px“Application submitted”+“Your application number”+ 32px Mono `.receipt-code` (Sample `CQ-2026-0418`). `.receipt-body` Where to write a word, Again `.next` Columns“What happens next”Three steps: Numbering Blocks + Date + What happens a word. No more pine-green master buttons on the wrapping page, Only stay“Printback”Subbutton and“Home”Links.

### Tables `.table`
Line Table: Header 2px Coal line, Lines 1px Divider; Numbered by `code`, Amount and date `.num-col` Right to the right.

## Night eye care (Dark Theme)

Add root elements or a piece `data-theme="dark"`: Canvas `#0F1214`, Split `#171B1F`, Sub-blocks `#20262B`; Body `#F3F4F6` (17.08 : 1), Secondary `#B9C1CB` (10.34 : 1); The main button is green `#3DD68C` Ink with Charcoal 10.44, Link to Blue `#8DBEF5`, Wrong coral red `#FF8A80`, Remind Meen Amber `#FBBF24`. The focus is still the bright yellow bottom, Change to warm white. Ended with a local `data-theme="dark"` The container shows the button, Error summary box, Enter Box Focus, Qualification card focus and contrast matrix.

## Document

- Use“You”, Not needed“You”“User”“Applicant”; One word says only one thing.
- Title is the problem: “Where do you need a rail? ”, Not“Modify Location Information”.
- Dates written: “12 mo 31 day 17:00 Due”, No writing“Recent”“As soon as possible”.
- No money, I can’t guess: How to Subsidy, Who to compare, How long is the result, In the reversal one time.

## Do / Fast Check

- Do: Visible labels for each input box; Error summation and field error do not differ; Number is wide.
- Do: Focus on a stand-alone presentation; Ink for solid color in dark theme.
- Do: Example data are all fictional, Numbered by `CQ-2026-0418` This clear form, Postal coding `100000`.
- Avoid: Gradient, Blur Shadows, Big corner, Fine, More than 14px Less Words, More than 48px Less than a target.
- Avoid: State in colour only; Use bright yellow as decoration or brand colour; Use the green“Go back”On the action.
- Avoid: The real agency name appears in the sample or actual design, Brand name, Mark or Scannable Code.
