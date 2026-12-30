# Inkwell

A calm, literary system for news sites, magazines, blogs and long-form reading apps: ink on warm paper with a single vermilion accent, Song serif headings over a clean sans UI, generous CJK line height and thin rules.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **Words are the lead**. 90% of the interface is paper and ink, No color button, No gradients, No card shadow. Tier by word, Weight, Line and the white, Not with box and color.
2. **Songs to read, Bold works, Trailers“Talking”**. Title, Body, Use the Song Body; Buttons, Nav, Signature, Time, Comments in bold; Guide, Title, Lined excerpts in italics. Three words each part of their job, Not mixed.
3. **Little red**. The sand is only in the name, Subtract, Reading Progress, End symbol and a subscription button, One screen is not more than three. Main button is ink, Not the sand.
4. **Read the edition for a long time**. Body 17px, Line height 1.9, One line is not more 36 chars, Alignment; Line of empty, Do Not Indent (To indent `.prose-indent`). I’d rather be empty, Do not press either.
5. **Line of bar, No frame**. Threads (1px)Branch, Bold (3px Ink)Open Column, Double-line headers and footers. Almost a row: Buttons 2px, Panel 4px.

## Colors

| Roles | Variables | Value | Where to use |
| --- | --- | --- | --- |
| Paper · Page | `--color-bg` | `#F5F1E8` | Bottom Page; Ivory, Not to be pure |
| Surface | `--color-surface` | `#FBF8F2` | Input, Dialogs, The panel in the form |
| Subsurface | `--color-surface-2` | `#ECE6D9` | Words, Code, Part Control Slot, Subscription Box |
| Ink · Body | `--color-text` | `#1B1915` | Yes bg 15.6:1; Title, It’s all in the text |
| Tint · Minor | `--color-muted` | `#67604F` | Signature, Time, Figure; Yes bg 5.5:1, Yes surface-2 5.0:1, Don’t turn it down again |
| Threads | `--color-line` | `#DCD4C3` | Separation, Card Side |
| Control Edge | `--color-line-strong` | `#8F856F` | Input, Check box; Yes surface 3.4:1 |
| Bold | `--color-rule` | `#1B1915` | Column, Header, Table Top Line |
| Primary · Ink | `--color-primary` | `#1B1915` | Primary, Selected section, Switch; Paper 16.6:1 |
| Mumbai | `--color-primary-soft` | `#E9E3D5` | Subbutton suspended, Current bottom; Ink 13.7:1 |
| Dots · Chusha | `--color-accent` | `#B3341C` | Column Name, First, Progress, Subscription Buttons; On paper 5.4:1, Paper 5.8:1 |
| Chu Asadi | `--color-accent-soft` | `#F4E2DA` | Listed rows, Head bottom; By Zhu 4.9:1 |
| Line Yellow | `--color-highlight` | `#F2E3A6` | Reader underlined; Ink 13.6:1 |
| Pine · Success | `--color-success` / `-soft` | `#2E6B4A` / `#E3EDE3` | Subscriptions, Published; 5.3:1 |
| Stone · Remembered | `--color-warning` / `-soft` | `#8A5B10` / `#F4E9CF` | Draft, Pending; 4.9:1. Point and progress `--color-warning-fill` |
| Lamp · Error | `--color-danger` / `-soft` | `#A0263F` / `#F5E1E3` | Error, Delete, Withdrawal; 5.9:1, Solid on paper 7.0:1 |
| Cyan · Alerts | `--color-info` / `-soft` | `#2F4F7A` / `#E2E8F0` | General notice, “And read”; 6.8:1 |
| Inverse | `--color-inverse` | `#1B1915` | Toast, Word Toolbar |
| Mask | `--color-overlay` | 52% Ink | Dialogs, Behind the bottom panel |

- **Ink in five** `--ink-1`…`--ink-5` (Clear, Light, Heavy, Solid, Focal: `#E4DDCF` `#C5BBA8` `#8E8573` `#4A443A` `#1B1915`)To the illustration, Bitmap, Use of charts and thumbnails. They’ll turn around when the subject is changed, So the illustrations are drawn with these variables, Reading the night is right.
- All of the state“Light + Coloured Dark”, Contrast is 4.5:1 and up. Fats for error, No sand, It must be a symbol and an explanation——Readers need to be clear“Take here”and“Problem”.
- Approximate use: Paper 70%, Ink 22%, Line and sub-surface 6%, Chusha 2% Left and right.
- Link is ink + Underline Xia (`--color-link-line`), The whole change is suspended; Not the whole red line.

## Type

- Song `--font-serif`: Title and body. The Latin letter goes first Charter / Georgia, Chinese to Song body-Jane / Szegen Song Body / Shen Song body / Song.
- Bold `--font-sans`: Buttons, Nav, Forms, Signature, Time, Figure, Comments. System UI Type, Chinese in the apple / Black Body / MiSans / Microsoft is Yahoo.
- Italics `--font-kai`: Guide `.dek`, Title `.epigraph`, General Quote, Underlined extracts. One screen one or two, Do not type text.
- Mono `--font-mono`: Code, Shortcuts.
- Text is `--font-reading` (Song body); Reader Selection“Bold”Add to the content area `.prose-sans`.
- Type scale (px, Book 1.25 Double one): xs 12 · sm 13 · md 15 (Interface)· lg 17 (Body)· xl 20 (Guide, h3)· 2xl 24 · 3xl 30 · 4xl 38 (Article Title)· 5xl 48 · 6xl 64 (Cover).
- The reader only changes `--text-reading`: `.prose-sm` 15 · Default 17 · `.prose-lg` 19 · `.prose-xl` 21.
- Weight: Song only 400 (Body), 700 (Subheading, List Title), 900 (`.display` `.headline`, Song Black; None Black System Falls Back in Bold). Bold 400 / 500 / 600.
- Line height: Display 1.25–1.3, Interface 1.4, Annotations and comments 1.65–1.75, Body 1.9 (`.prose-loose` 2.1, `.prose-tight` 1.7).
- Cracker `--measure` 36em (Book 35 chars); Title Area, Charts and tables can be relaxed to `--measure-wide` 46em.
- Chinese Details: No itinerary, Emphasis (`em` Or `.em-dot`)Or thicker; Quote“”, Book name“”; Chinese and numeric, Away between the West; Numeric `.num` Matched; The two ends match, Header and Note Left.

## Spacing, Rule, Radius, Shadow

- Spacing 4px Started: `--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 24 · `-6` 32 · `-7` 48 · `-8` 64 · `-9` 96. Group 8–12, Group 24, Between Columns 64–96.
- Rule: `--rule-thin` 1px Threads (Lines)· `--rule-mid` 2px (Header, Directory Header)· `--rule-thick` 3px (Open a column). Present `<hr class="rule">` `.rule-thick` `.rule-double` (Bold 3 + Fine 1, Head and Page Foot).
- Control High: `--control-sm` 32 · `--control-md` 40 · `--control-lg` 48.
- Radius: 0 (Cards, Words, Thumbnails)· `--radius-sm` 2 (Buttons, Input, Tags)· `-md` 3 (Parts, Toast)· `-lg` 4 (Panel, Dialogs)· `-full` (Only the head, Switch, Corner).
- No, not usually. `--shadow-md` Menu, Read the setup panel; `--shadow-lg` To the window, Toast. Focus on all 2px Sand Painting, Outbound 2px (`--color-focus`).
- Quiet: `--dur` 180ms, `--ease`, No bouncing or jumping; System opened“Reducing dynamic effects”Time for 0.

## Components

**Bottom and Seal** `.paper` (Paper + Default Fonts)`.rule` `.rule-thick` `.rule-double`; Seals `.seal` (`.seal-sm` `.seal-lg`), A square with a box, Words on line——Published by, “Edit Recommendations”“Slow down”Such; End symbol `.endmark`.
- Use: One page is enough; One to four words in the seal.
- Not: Put the sign as a button or label full.

**Text** `.display` `.headline` `.h1` `.h2` `.h3` (Song)`.h4` (Bold)`.kicker` (Column Name, Blonde, `.kicker-ink` Ink, Middle `<span class="sep">` Line separated)`.dek` (Textile guide)`.lead` `.overline` `.meta` (Bold, Use `.sep` Roundpoints)`.caption` `.body` `.num` `.mono` `.link` `.kbd`.

**Header** `.article-header` Next put `.kicker` → `.headline` → `.dek` → `.article-header-foot` (The line below: `.byline` Heads and signs, `.dateline` Date and time of reading, Saved / Share / Listen to the full text button). Topical cover `.article-header.is-center`, Cognac `.seal` and `.epigraph`.
- Use: Top 2 titles, Say the fact; Maximum of three lines, Why it is worth reading. Signature of the role (Man / Photography / Illusion / Edit).
- Not: Use an exclamation mark in the title, “Shocked”; Placing the tag and date between title and guide.

**Body** Give the content `.prose`, Write directly inside `p` `h2` `h3` `ul` `ol` `blockquote` `figure` `pre` `hr` `mark` `em` `a`, Do not need to be added one by another. Also:
- `.dropcap` Subtract (Chusha, Song Bold, Two rows tall), One only once, Put the first part.
- `blockquote.pullquote` Summary: The 1st Song Body, A short line of sand; `.is-center` Centred; `cite` Writing place. Two at the most.
- `blockquote.epigraph` Title: Italics, Back off. Normal `blockquote` A line on the left with a line.
- `sup.footnote-ref` Foot note + End `section.footnotes > ol`.
- `figure.figure` + `.figure-caption` (Left `<b>Fig. 1</b>` And notes, Right `.credit` Author).
- `aside.aside` + `.aside-title`: Editor Press, Extended Reading, Background knowledge.
- `pre` / `.code-block` Code block (A rough line on the left), `code` / `.code` Code; `.c` Notes, `.k` Keywords.
- `hr` The exchange is three small shapes; `mark` / `.highlight` Half high line.
- `.table` Database: Top 2px Melt, Under the table 1px Melt, Line Line, Number of `.num` Right, `caption` Write the name, Below `.table-note` Write Source; To mark `tr.is-marked`.

**Reading** `.reading-progress` (Top of the page 3px Rule, `style="--progress:42%"`), `.progress-ring` (Little rings, `style="--p:42"`), `.progress-chip` (“Read 42% · Left 7 min”); `.toc` Contents (Current item `aria-current="true"` To the left, I read it `.is-read`); `.chapter-list` Chapter (`li.is-current` `li.is-locked`, `.ch-no` `.ch-title` `.ch-sub` `.ch-side`); `.select-bar` Word Toolbar; `.reader-panel` Reading Settings (`.reader-row` `.font-steps` `.theme-swatches > .theme-swatch[data-theme]`, Colour directly `data-theme`, The color itself is right).
- Use: Progress, The current chapter is all sand; Read settings for at least a font, Distance, Three Themes.
- Not: Collapse an ad above the text or“Open App”Banner Block.

**List** `.story` (`.story-body` To put `.kicker` `.story-title` `.story-dek` `.meta`, Right `.story-thumb` 4:3 Thumbnails); Headline `.story-lead` (Picture is up, 16:9, Title 30px, Textile guide); Only title `.story-compact`; Line `.rank-list` (Number of Songs, First sand); Column `.section-head` (3px Melt + Song Body Name + Right“More →”); Normal List `.list`; Cards `.card` (Corner, No Shadow), `.card-rule` (Just the top line).
- Use: List by detailed lines, No card; Thumbnail Angle, Use `--ink-*` Paint takes place.
- Not: Each with a big picture; More than two lines (`.story-dek` Automatic two lines).

**Label and Status** `.tag` (Fine Side Squares)+ `.tag-accent` `.tag-solid` `.tag-soft` `.tag-success` `.tag-warning` `.tag-danger` `.tag-info`, `.tag-sm`; Topic `.topic` (Automatic front of the sand #); Corner `.badge` (`.badge-muted`); Status point `.dot` + `.dot-accent` Wait.
- Not: Make the label a power point; Can be used `.topic` Or `.btn-sm`.

**Authors and comments** `.author-card` (`.avatar` Three lines, `.author-head` Name and Watch Buttons, `.author-name` `.author-role` `.author-bio` `.author-stats`), Boxboard `.is-box`; Avatar `.avatar` (`-sm` 24 · Default 36 · `-lg` 56 · `-xl` 72; `.avatar-ink` `.avatar-accent`), No photo with name, Use the Song body. Comments `.comment` (`.comment-main` in `.comment-head` `.comment-name` `.comment-time`, `.comment-quote` Citating of line, `.comment-body`, `.comment-actions > .comment-action`, It was `.is-active` / `aria-pressed="true"` Changing the sand); Reply to package `.comment-replies` in.
- Use: Comments in bold, Less than the original number 1, Separate from the article itself; Author replies `.tag-solid` “Author”.
- Not: The comment area with the word Song, Original text.

**Subscribe** `.newsletter` (Subsurface, Top ink line: `.newsletter-title` `.newsletter-text` `.newsletter-form` `.newsletter-note`); Last line of text `.newsletter.is-inline`; Enter the box and the button to one use `.input-group`.
- Use: Title: How long a book is, Write what; Number of subscribers and number of“Can be withdrawn at any time”. Top Subscription Box `.btn-accent`, The end of the paint `.btn`.
- Not: Window-by-subscript; If you don’t lose the mailbox, make the button a banned gray.

**Buttons** `.btn` (Inkpaper)`.btn-secondary` (Line of)`.btn-ghost` (Text)`.btn-accent` (Chusha, One screen one)`.btn-danger` (Lamp; `.btn-danger.btn-secondary` Sideboard)`.btn-link` (Underlined Text Chain); Size `.btn-sm` 32 · Default 40 · `.btn-lg` 48; `.btn-icon` Square Icon Button (Must be written `aria-label`); `.btn-block`. Disable writing `disabled` Or `aria-disabled="true"`.
- Use: An area with a solid button; The word begins, Tell the result (“Start reading”“Add to the shelf”“Withdrawal”).
- Not: Capsule Button, Button Shadows, Three solid buttons at a time.

**Forms** `.field` Covered `.label` (`.opt` Write“Optional”)+ Controls + `.hint` (`.is-error` / `.is-ok`); Controls `.input` `.textarea` `.select` (`.input-sm` `.input-lg`); Only the bottom line `.input-line` (Article Page Search, Subscribe); `.input-wrap` Add Prefix Icon; `.input-group` Input + Buttons; `.check` `.radio` `.switch` Use `<label>` Covered `<input>`.
- Use: Label on top, Explain below; Error Writing `aria-invalid="true"`, The following word says how to change. Setup with immediate effect `.switch`.
- Not: Only with the word label; A form mixes two heights.

**Nav** Header `.masthead` (`.masthead-top` Date of, `.masthead-title` Title, `.masthead-nav` Columns, Current Column `aria-current="page"` Underline Xia); `.tabs > .tab` (`aria-selected="true"`); `.segmented` (Ink is selected); `.breadcrumb`; `.pagination`; Previous / Next `.pager` (`.pager-label` `.pager-title`); App Use `.topbar` (`.topbar-title`)and `.tabbar`.
- Use: Same Page Cut View Tab; Cut Time Range, List / Card for Parts.

**Hints and Floats** Caption `.notice` (Default ink)+ `.notice-info` `.notice-success` `.notice-warning` `.notice-danger`, Inside `svg`, `.notice-title`, `.notice-text`, Optional `.notice-action`; Toast `.toast` (`.toast-danger`), Inkpaper, Bottom Center, 3 Seconds disappear, Can bring one `.btn-ghost`; Dialogs `.dialog-scrim > .dialog` (`.dialog-header` `.dialog-title` `.dialog-body` `.dialog-footer`), Width 480, Top of a thick line.
- Use: The window title is a problem, Button Write Consequences (“Withdrawal”Not“OK”); Dangerous buttons on the right, but not the default focus.
- Not: Reporting the errors to be dealt with; Extend the window.

**Empty** `.empty > .empty-art (Wire svg)+ .empty-title + .empty-text + Button`. Tell me why it’s empty, Next step to where, No writing“No data”.

## Theme

- Paper (Default): Hot white paper, Ink 15.6:1. Can also be written `data-theme="light"`, Use a dark color.
- By Miyu `data-theme="sepia"`: Paper is warmer, Ink 12.5:1, For a long time, Eye model.
- Reading `data-theme="dark"`: Warm dark `#141310`, Word `#E4DDCF` (13.8:1), No purely black and white; Sand is lighting `#E57A5F` (6.4:1); The line becomes dark gold.
- To `<html>` Or any additional `data-theme`, The same variable value, Components need to be changed; With `data-theme` The elements will lay their own bottom and their words. When the web page follows the system, pcs `[data-theme="dark"]` Change to `@media (prefers-color-scheme: dark) { :root { … } }`.
- Illustration and placeholders `--ink-1`…`--ink-5` and `--color-highlight` Paints, No need to repaint three themes.

## Fit / Not suitable

- Fit: News and Information Station, Magazine and Weekly, Personal and technical blogs, Long Man and serial reading App, Electronic books, Web version of the mail, Publishing and bookstore content pages.
- Not very suitable: Data Intense Background (No need for the sound and high), Child products, Strong e-commerce pages——It’ll be too quiet.

## In English

Inkwell is built for reading. Ink `#1B1915` on warm paper `#F5F1E8` (15.6:1), with vermilion `#B3341C` as the only accent (kickers, drop caps, reading progress, one subscribe button — never errors; errors use rouge `#A0263F` with an icon). Primary buttons are ink, not colour. Song serif for headlines and body (900 for headlines), system sans for UI, Kai for deks and epigraphs. Body text is 17px with 1.9 line height and a 36em measure, justified. Thin rules separate, thick 3px rules open sections, corners are nearly square and cards have no shadows. Wrap article content in `.prose` and write plain HTML inside. Themes: default paper, `data-theme="sepia"`, `data-theme="dark"` (night reading).
