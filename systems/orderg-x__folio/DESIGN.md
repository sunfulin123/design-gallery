# Folio

Folio is a Swiss-grid system for curators, architecture studios, bilingual catalogues and design annuals: warm archival paper, white plates, ink black, and one terracotta reserved for folio numbers, the current show and core actions. A Song serif carries exhibition titles and pull quotes, a system sans carries the interface and body text, monospace is reserved for plate numbers, exhibition codes and dimensions. Every corner is square, there are no gradients or shadows, a 2px rule opens each section and a 1px hairline separates rows. Calm and exact, like a catalogue whose numbers add up.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **Grid before Decoration**. 12 column, 16px Column Distance, 48px On page, 8px Baseline. Everything falls first on the line, Talk again, good.
2. **There are three functions**. Song (Serif)Just name the show, Volume, Guide, Title; Bold tube interface and text; The width fonts only control the number and size. Not to work each other.
3. **Thick Lines, No circle at the corner**. 2px Open main line, Total income, Pressed head, 1px Wire branch. Circle is 0, No shadow, Not gradually changed.
4. **Red is doing three things**. Number of time, Current Extension, Core Interaction (Booking, Tickets, Focus Box). A red screen is not more 5%, The rest is ink.
5. **The numbers need to be right**. Number of days is calculated by date, Pages, Prints, The total price of the ticket is calculated; The date is written 2026-12-06.
6. **White is a wall**. Fourth Edition 24px Inline, Stay between the parts 96px. Shut down and split page, No acronyms, Not to cut the shirt.

## Colors

Contrast by WCAG Formula is real, All is the value of the amount. Sword (Less than 24px General or 18.66px Bold)To 4.5:1 and up, Control edges and graphics 3:1 and up, Decoration line does not carry information alone.

### Dayshots (Default)

| Roles | Variables | Value | Contrast and Usage |
| --- | --- | --- | --- |
| Cotton Paper · Page | `--color-bg` | `#F5F2EB` | Ink on it 16.47:1; Not to be pure |
| Layout · Surface | `--color-surface` | `#FCFBF8` | Ink 17.79:1; Draw Frames, Tables, Copyright Page, Blast layer |
| Subsurface | `--color-surface-2` | `#ECE7DB` | Substantial words to it 6.18:1; Header, Groups, Read-only Input Box |
| Ink · Body | `--color-text` | `#151412` | To cotton paper 16.47:1, Diagram Page 17.79:1, Subsurface 14.92:1 |
| Stone of ash · Minor | `--color-muted` | `#57534E` | To cotton paper 6.82:1, Diagram Page 7.37:1, Subsurface 6.18:1, To the red 6.12:1, Don’t be low |
| Wiring | `--color-line` | `#D6D0C4` | Decorated line (To cotton paper 1.37:1), Not to take information alone |
| Control Edge | `--color-line-strong` | `#857E72` | To cotton paper 3.60:1, Diagram Page 3.88:1, Subsurface 3.26:1; Input, Check box, Legend Box |
| Main Separator | `--color-rule` | `#151412` | 2px: Open, Total income, Pressed head |
| Ink · Primary | `--color-primary` | `#151412` | Solid Button, Selected, Current item; Tamp paper for it 16.47:1 |
| Ink Hanging | `--color-primary-hover` | `#2B2824` | Tamp paper for it 13.12:1 |
| Mumbai | `--color-primary-soft` | `#E9E5DC` | Ink on it 14.65:1; Selected rows, Current Navigation |
| Word on ink bottom | `--color-primary-ink` | `#F5F2EB` | Ink 16.47:1 |
| Building Tau-Hung · Dots | `--color-accent` | `#A6341B` | To cotton paper 6.00:1, Diagram Page 6.49:1, Subsurface 5.44:1, To the red 5.38:1 |
| Red suspended | `--color-accent-hover` | `#8C2B15` | It’s white-faced 8.21:1 |
| Red is low | `--color-accent-soft` | `#F3E3DC` | Word to it 5.38:1; Current exhibition, Status“Showing” |
| The word on the bottom | `--color-accent-ink` | `#FCFBF8` | To the red 6.49:1; The red is only 2.74:1, Don’t be so |
| Pine · Success | `--color-success` | `#2D6A4F` | To cotton paper 5.72:1, To the bottom 5.24:1 |
| Yellow · Remembered | `--color-warning` | `#855C0A` | To cotton paper 5.32:1, To the bottom 4.98:1 (The lowest pair of daily text) |
| Yellow | `--color-warning-fill` | `#A9780E` | To cotton paper 3.49:1, Diagram Page 3.77:1; pt, Progress, No Words |
| Red · Error | `--color-danger` | `#A51D33` | To cotton paper 6.65:1, To the bottom 5.95:1 |
| Slate Blue · Alerts | `--color-info` | `#2F5578` | To cotton paper 6.98:1, To the bottom 6.37:1 |
| Color bottom | `--color-inverse` | `#151412` | Ivory against it 16.04:1; Toast |
| Focus | `--color-focus` | `#A6341B` | 2px Stroke, Leave Elements 2px |

- **Print Gray Order** `--ink-1` to `--ink-5` (`#E9E5DA` `#CFC8B9` `#A39C8C` `#6B655C` `#151412`)Give the bottom line, Bones screen, Guiding the remaining bars and gray charts; 5th level is the subject to change. Only the gray stairs ink-4 Can write (To cotton paper 5.16:1, Diagram Page 5.57:1, Subsurface 4.67:1), ink-3 Only on cotton paper 2.44:1, Graphics only.
- **The state is low + Coloured Dark**, And text, Shape, Color Triple Insurance: Only“Showing”With pottery, “Opening ceremony”It’s an ink line, “In the show”Yellow Triangle, “Closed”The stone is a short-sized gray.
- Approximate use: Paper and Diagram 88%, Ink 8%, Cline 3%, Red 1%.

### The Dark Night Gallery (`data-theme="dark"`)

The Black Friday Stone Paper, The Dark Grey Show Edition, Ivory writing, Red moisturizer. No purely black and white.

| Roles | Variables | Value | Contrast |
| --- | --- | --- | --- |
| Friday Paper · Background | `--color-bg` | `#141311` | Ivory against it 16.18:1 |
| Dark ash stand · Surface | `--color-surface` | `#1D1B18` | 14.97:1 |
| High stand · Subsurface | `--color-surface-2` | `#272420` | 13.46:1 |
| Ivory · Body | `--color-text` | `#F3EFE6` | Bottom 16.18:1, To the stand 14.97:1 |
| Warmstone lime · Minor | `--color-muted` | `#B0A99C` | Bottom 7.96:1, To the stand 7.36:1, To the high stage 6.62:1, To the red 6.55:1 |
| Wiring | `--color-line` | `#38342E` | Decorated line (Bottom 1.50:1) |
| Control Edge | `--color-line-strong` | `#857D71` | Bottom 4.57:1, To the stand 4.23:1, To the high stage 3.80:1 |
| Main Separator | `--color-rule` | `#F3EFE6` | 2px |
| Ivory · Primary | `--color-primary` | `#F3EFE6` | Blackstone to it 16.18:1; In the dark, the real buttons turn into ivory |
| Ivory suspended | `--color-primary-hover` | `#FBF8F1` | Blackstone to it 17.51:1 |
| Ivory Light | `--color-primary-soft` | `#2A2723` | Ivory against it 12.95:1 |
| Word on ink bottom | `--color-primary-ink` | `#141311` | Object Tooth 16.18:1 |
| Soto-red · Dots | `--color-accent` | `#E06D53` | Bottom 5.73:1, To the stand 5.30:1, To the high stage 4.77:1, To the bottom 4.59:1 |
| Red suspended | `--color-accent-hover` | `#EC8069` | Blackstone to it 6.95:1 |
| Red is low | `--color-accent-soft` | `#33211C` | The red word to it 4.71:1, Minimum pair of components |
| The word on the bottom | `--color-accent-ink` | `#141311` | To Soto-red 5.73:1; The elephant is only red 2.82:1 |
| Pine | `--color-success` | `#8FCBA6` | Bottom 9.96:1, To the bottom 8.35:1 |
| Yellow | `--color-warning` | `#E5B86A` | Bottom 10.08:1, To the bottom 8.32:1 |
| Yellow | `--color-warning-fill` | `#C9994A` | To the stand 6.66:1 |
| Red | `--color-danger` | `#F08E9A` | Bottom 7.99:1, To the bottom 7.05:1 |
| Slate Blue | `--color-info` | `#9BBBE0` | Bottom 9.35:1, To the bottom 8.09:1 |
| Color bottom | `--color-inverse` | `#F3EFE6` | Blackstone to it 16.18:1 |

- Gray stairs: `#1F1D19` `#2E2A25` `#57514A` `#B0A99C` `#F3EFE6`, ink-4 Heat of stone ashes (Bottom 7.96:1), ink-3 Graphics only.
- The actual component used, The lowest pair of dark night is the Yutawa Red word to Yutava Red 4.71:1, All over 4.5:1 (The red elephant is 4.59:1, No components are like this). Do not copy the color of the day: Red `#A6341B` Only for the black paper 2.77:1; But only red and soft on cotton paper 2.90:1.

## Type

- Serif `--font-serif`: Exhibition, Volume, Introduction, Title, Exhibition Hall. The Latin letter goes first Didot / Bodoni 72 / Bodoni MT, Again Georgia, Chinese to Song body. Use only 400 and 700 Two; The linear body only gives Latin letters, No italics in Chinese.
- Bold `--font-sans`: Body, Interface, Tables, Buttons, Figure. The Latin letter goes first Helvetica Neue, Take the system interface font again, Chinese in the apple / Black Body / MiSans / Microsoft is Yahoo. 400 / 500 / 600 Third, Not needed 700.
- Mono `--font-mono`: Diagram number, Exhibition Number, Size, Date, Column. SF Mono / Menlo / Consolas. Only to identify, Tracking 0.02em.
- All System Fonts, Unload Font Files.
- Type scale (px): 12 · 14 · 16 (Body Benchmarks)· 20 · 25 · 31 · 39 · 49 · 61 · 76. Body 16 Every step up 5 : 4 (Pick to Integer pixels), Down 14 Yes 7 : 8, 12 Yes 3 : 4. None 11, 13, 15, Minimum 12px.
- The Death is Right: 12 : 16 · 14 : 20 · 16 : 24 (3 : 2)· 20 : 30 (Intersection, One-line title 24)· 25 : 29 · 31 : 35 · 39 : 43 · 49 : 53 · 61 : 65 · 76 : 80. 25px The high display = Size + 4px; The high level is the high level 1.5 ×.
- Tracking: Chinese Interface 0.01em; Chinese Little Tab 0.08em; Latin small large letters and broad numbers 0.14em; The Latin T-shirt −0.01em. No numbers are written.
- Cracker `--container` 1280, On page `--margin` 48 (Short screen received 32 / 24 / 16), Column Distance `--gutter` 16, No more words than one line 38em (45 Word).
- Chinese Details: No itinerary; Quote“”, Name and name of exhibition“”; A gap between Chinese and numbers; Date Written 2026-12-06; As of Sunday“Sat”“Sun”.

## Grid

- `.wrap` It’s the heart: Broadest 1280, Left side by side.
- `.grid` Yes 12 Bar Grid, `.c-1` to `.c-12` It’s a couple of columns, `.s-2` to `.s-12` It is from the next column. 1280 A column is right 84px: 1280 = 48 + 12 × 84 + 11 × 16 + 48.
- 960 Following crosses 1 to 4 The bar is half wide, Cross 5 Over the bar; 640 All of them.
- Spacing 8 Multiplier Layouts, Everything falls 8px Baseline.

## Digital norms

- Add numbers `.num`: Wait for a line, No line break, No word length. Numerical Rega `.num`, Right.
- Size unit: 210 × 280 mm, 420 × 300 × 280 cm; Page Count pp.; Paper g/m²; Amount ¥ 60.
- Number of thousands: 1,200 Book, 4,800 m².
- Extended for two full days, with an indication of the end; Days are counted by date, Total to be done.
- Ban: Number of numbers or in the; Wrap a date from the middle; Pages, Prints, The sum of the fares is different.

## Spacing, Rule, Radius, Motion

- Spacing 4px Started: `--space-1` 4 · `-2` 8 · `-3` 12 (Half step, Only fine-tune icons and lines)· `-4` 16 · `-5` 24 · `-6` 32 · `-7` 48 · `-8` 64 · `-9` 96 · `-10` 128. In the table 12 / 16, Diagram Lines 24, Between subsections 96.
- Rule: `hr.rule` 1px Wiring · `hr.rule-heavy` 2px Main Line · `hr.rule-double` (Up 2 Down 1, Interval 4px, Pressed head, Copyright pages and pages)· `hr.rule-tick` 24px Taured Scale (`.rule-tick-lg` 48px, 3px Bold).
- Control High: `--control-sm` 32 · `-md` 40 · `-lg` 48; Table Row High `--row-compact` 32 · `--row` 48 · `--row-loose` 56. Anything is less than `--tap-min` 24 × 24.
- Radius: `--radius` 0, All without exception; `--radius-cut` 2px Only a microcution of the bitmap.
- Shadow: None. The layer is based on the deep and line of paper.
- Motion: `--dur-fast` 120ms, `--dur` 180ms, Transition Colours and Edges Only, No bouncing or jumping; System opened“Reducing dynamic effects”Time for 0.

## Components

**Bottom** `.folio` (Cotton Paper + Default Fonts, To body)`.rule` `.rule-heavy` `.rule-double` `.rule-tick`; Volume `.fno` (A number of bright and a red bright, `.fno-muted` The Stone Grave Version); Mark `.mark` (Ink bottom seal, Name of the house, `.mark-sm` `.mark-lg`); Icons `.ic` (24 cells, 1.5px Rule, Corner, Insider svg).

**Text** `.display` `.h1` `.h2` `.h3` (Song)`.h4` (Bold 600)`.title-en` (English Name Following)`.kicker` (Column)`.lead` `.body` `.small` `.caption` `.meta` `.num` `.mono` `.link` (Ink Tang Underline, Stand by yourself 24px High)`.bi` (Chinese on top, In English)`.kbd`.

**Layout** `.wrap` `.grid` `.c-1` to `.c-12` `.s-2` to `.s-12` `.stack` `.stack-tight` `.stack-loose` `.row` `.row-between` `.row-top` `.measure` `.grow`; Contents `.index` (ID, Entry, Page code three columns, A hairline).

**Buttons** `.btn` (Ink Solid)`.btn-outline` (Stroke)`.btn-quiet` (Underline)`.btn-accent` (Red Heart, Just an appointment, Tickets, One area one); `.btn-sm` 32 · Default 40 · `.btn-lg` 48; `.btn-icon` Square Icon Button (Must be written `aria-label`); `.btn-group` Button Group (`aria-pressed="true"` That Mordy); `.btn-block`. Disable writing `disabled` Or `aria-disabled="true"`, With the gray floor, the grain plate, No transparency.
- Use: A single area is only one heart button; The word begins, Tell the result.
- Not: Caption Button, Gradient, Shadow; Three solid buttons at a time; Put the pottery heart in level three.

**Index Label, Page, Filter bar** `.tabs > .tab` (`.tab-no` Number wide, Current item 2px The Red Number, `.tab-count` Qty); `.pager > .page` (40 × 40 Squares, Current ink base, `.pager-gap` Ellipsis, `.pager-side` Previous Page Next Page); `.filters > .chip` (Box Side, `aria-pressed="true"` Ink Base, `.count` Wide number).
- Use: The number of filters taken together is equal to“All”; Label up to seven.
- Not: Capsule Navigation; More than 10 pages are not missed.

**Forms** `.field` Covered `.label` (`.opt` Write“Optional”)+ Controls + `.hint` (`.is-error` / `.is-ok`); `.form-grid` Two-column form (`.is-full` Fill). Controls `.input` `.textarea` `.select` `.select-wrap` `.input-sm` `.input-wrap` (Bring Precursive Icons)`.affix` (Suffix). Focus on 2px Tau-Rin side; Read-only `[readonly]` Subsurface; Error Writing `aria-invalid="true"` And a reason. Check `.check`, Radio `.radio`, Block Controls `.segmented > .segment` All of Used `label` Covered `input`, The whole is the click area; Check box, Single is a dot, The chief is red.
- Use: Label on top, Explain below; Wrong reason to write a word (“Monday closed, Another day, please”).
- Not: Placeholder as label; Only red box is wrong; Round Corner Input Box.

**Label and Status** `.tag` (Draw a small box)`.tag-solid` `.tag-accent`; Extension Status `.state` + `.state-on` (Showing, The only state of red)`.state-next` (Opening ceremony, Ink Line Empty)`.state-install` (In the show, Yellow triangle)`.state-closed` (Closed, Stone grain short); Status point `.dot` (Square)+ `.dot-success` Wait.
- Use: State must have text, The form is second insurance, The color is third.
- Not: Make the label a power point; In pottery“In the show”Or“Remembered”.

**Exhibition Archive Catalogue** `.tbl-wrap > .program`. Double line on the table (Up 2px, Down 1px), Top surface of the table, Down 1px Melt; Line State: `tr.is-on` Current Extension (Red is low + Left 3px Tau-Rin + Red Number)· `tr.is-next` Opening ceremony · `tr.is-closed` Closed (Title Returns to Stone Grave). Columns: ID `.p-no`, Exhibition `.p-title` (Songs are in English), Exhibition room `.p-hall`, Dates `.p-dates`, Days `.p-days` (Right), Status, Actions `.p-act`. `tfoot` Total pressure 2px.
- Annual Archive `.season`: `.season-axis` (`.season-tick` Temperature, `.season-today-label` Base date), `.season-lane` (A Swimming Pool, a Exhibition Hall), `.season-track` In `.season-bar` (`style="--x:52.14%;--w:18.75%"`, The start is the opening day, The width is the number of days; `.is-on` Red Heart, `.is-next` Dotted Frames), `.season-today` (2px Base line), `.season-key` Legend.
- Use: Extension with end of term; Days by date; Two exhibitions before the same exhibition; Opening on Saturday, Sunday closed.
- Not: Only the Month Exhibition; The start days and days are not; Two exhibitions in the same day.

**Diagram Frame** `figure.plate` > `.plate-frame` (Inline 24px)+ svg Or img + `figcaption.plate-cap` (`.fig-no` Number of the red point, `.plate-title` Songs with the title English, `.plate-meta` Media %, Size and Source). `.plate-bleed` Full Bitmap; `.plate-tight` Interior received 16px. Wireshots `.dwg`: `.ln` (1px Melt)`.ln-heavy` (2px)`.ln-muted` `.ln-hair` (Dotted)`.ln-accent`, Fill `.fill-soft` `.fill-paper` `.fill-ink` `.fill-accent` `.stone` (Quote the slash pattern on the page), Notes `.t` (12px Mono, `.t-sans` `.t-ink` `.t-accent` `.t-caps`).
- Use: The lines and words of Turi are varied, No need to change the theme; The scale is in the picture; Write the full media, Percentage, Size, Source.
- Not: Edition of the round, Projects, Gradually; The picture is on the picture above; The word of Turi is less than 12px (When the screen is narrow `.dwg .t` Zoom in).

**Publishing copyright page** `.colophon-card` (Up 2px, Down 1px)> `.colophon-head` (Volume, Song Qi title, English followed, MetaInfo)+ `.spec` (`.spec-row` One in a row: `dt` Specific name plus English, `dd` Equivalent value, `small` It is a point; `.spec-group` Groups, Group 2px; `.spec-total` Total of)+ `.edition` (`.edition-bar` Version is comparable, `style="--n:1000"`; `.edition-key` Legend).
- Use: Page count by“Parts = Total”Open, Not to write out the edition.
- Not: Pages, Prints, Prices are different; Line copyright pages into forms.

**Exhibition Hall Time Table** `.tour`: Line is the period (`.tour-slot`), Week is Week; Grid `.tour-cell` It’s a sign `.tour-mark` (Solid = Public, `.tour-mark-hollow` Organizer, `.tour-mark-round` Sign language, `.tour-mark-tri` Children, `.tour-mark-half` Night)Add Text; Closing day `.is-closed` Subsurface, Nights List Header `.is-night` Red. Table `.tour-sum` Total, `.tour-key` Legend. Open `.hours`.
- Use: The scene falls in the open time; Each guide is marked in different shapes.
- Not: Colours only distinguish the guide type; A scene that starts after the stop of entry.

**Introduction** `.pull` > `.pull-quote` (Song 39px, Above 2px Melt)+ `.pull-en` (Lined italic sentence)+ `.pull-cite` (Origin, A red front). Half the word to be used `.pull-quote-accent` Colored red, Only once in a word.
- Use: Placed under the exhibition, Front of the text, Just put one word.
- Not: Two pottery in a row; Make the quotation a card with a quotations icon.

**Showroom Guide Index** `.halls > .hall` (`.hall-no` Song body floor, `.hall-name` Name and Extension, `.hall-arrow` Box Arrow); The show that is being shown `.is-on` It is red under. **Work label** `.object-label` (Left 2px Melt: `.obj-artist` `.obj-title` `.obj-medium` `.obj-dims` `.obj-credit` `.obj-en`, English number one). **Entry price** `.admission` (`.price` Right to the right, `.is-free` No more tickets, `tfoot` The relationship between the bill and the bill). **Year Table** `.chrono` (`.chrono-year` Year long, `.chrono-body`, `.chrono-where`; Current Entry `.is-on`).
- Use: All posts tagged artists, Name of work, Age, Media, Size, Source; The price and the number of years must match.
- Not: Real name, Real people work on the model of the fictional article.

**Tip, Toast, Empty, Dialogs, Progress** `.notice` (Left 3px Melt)+ `.notice-info` `.notice-success` `.notice-warning` (Yellow underground)`.notice-danger` (Red is low)`.notice-accent`; It’s an icon, `.notice-title`, `.notice-text`, Optional `.notice-acts`. Toast `.toast` (Ivory ink, 3 Seconds disappear); Empty `.empty` (Thread Icon + `.empty-title` + `.empty-text` + Button); Dialogs `.dialog-stage > .dialog` (Title is a problem, `.dialog-foot` Button Write Consequences, Unclass actions to the right side of the picture); Progress `.progress` (`style="--p:73.3"`, `.progress-warning` Yellow Line).
- Use: What is it, To do what; The empty state says why it is empty, Next step to where.
- Not: 5 6 Tips; Reporting the errors to be dealt with; Empty state only“No data”.

**Nav** Top Bar `.topbar` (`.brand` Sign of the name, `.topbar-nav` Current item `aria-current` Red short lines, `.topbar-acts` Search and reservation); Bread chips `.crumbs`; Footer `.imprint` (Two-line start, `.imprint-grid` Four columns, `.imprint-bar`); The page foot `.folio-foot`.
- Use: Navigating up to six columns; The number of column.
- Not: Press content with sticky topbar; Navigator over six columns.

## Theme

- Dayshots (Default): Written in `:root`. You can write too `data-theme="light"`, Use a dark color.
- The Dark Night Gallery `data-theme="dark"`: Friday Paper `#141311`, Ivory `#F3EFE6` (16.18:1), The heating stone is gray `#B0A99C` (7.96:1). The main button turns to ivory, Blackstone to it 16.18:1; Red to soft red `#E06D53`, Bottom 5.73:1; The focus box uses it.
- To `html` Or any additional `data-theme`, The same variable value, Components need to be changed; With `data-theme` The elements will lay their own bottom and their words. When the web page follows the system, pcs `[data-theme="dark"]` Change to `@media (prefers-color-scheme: dark) { :root { … } }`.
- First down the day, Look back to the dark night; Each text in two subjects is 4.5:1 and up. The line is not a line of the line.

## Fit / Not suitable

- Fit: Networks and slotting pages of art galleries and art spaces, Exhibit graphics and bilingual publications, The works of the building agency and the annual tables, Design Yearbooks and Collections, Tickets and guides of cultural institutions.
- Not very suitable: Promotion and Powermaker Page, Recreational and social products, Products for children——It’ll look too cool, Too much.

## In English

Folio is a Swiss-grid system for cultural publishing. Ink `#151412` on warm archival paper `#F5F2EB` (16.47:1) with white plates `#FCFBF8` (17.79:1), slate grey `#57534E` for secondary text (6.82:1) and a single terracotta `#A6341B` (6.00:1) reserved for folio numbers, the current exhibition and core actions. A Song serif (Didot for Latin) carries titles and pull quotes, a system sans carries the interface, monospace is reserved for plate numbers, exhibition codes and dimensions. Corners are square, there are no gradients or shadows, a 2px rule opens each section and a 1px hairline separates rows. Add `class="folio"` to `body`, link `tokens.css` then `components.css`, and switch to the dark gallery theme with `data-theme="dark"` (`#141311` with ivory text at 16.18:1 and soft terracotta at 5.73:1). Every schedule, page count, print run and price in the system is expected to add up.
