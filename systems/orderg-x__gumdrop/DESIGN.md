# Gumdrop

A playful design system for young consumer apps (habits, social, snacks, small games): grape and lemon with a handful of candy colors, big radii, rounded type, and chunky buttons that sit on a solid bottom ledge.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **Pressing down**. Everything that can be done has a heart-down (`--ledge` 4px), Press bottom to close, Whole drop. I’ll know where to look.
2. **Yellow, Candy patches**. The grape purple only gives the most important button and selection status; Lemon yellow for reward, Winning, Stars; Beans, Mint, Soda, Oranges on the bottom of icons, Avatar, Paste, In class.
3. **Round, Not to collapse**. Round Corner From 10 Started (Cards 24, Dialogs 32), Words are circles but titles are used 800 Weight, Border 2px, Whole is“Q Play”Not“Blur”.
4. **Speaking of people, To be happy**. Short case, Oral, Take a little celebration (“Drink water 8 cups, Done! ”), Not needed“No data”“Operation successful”Such system.

## Colors

| Roles | Variables | Value | Where to use |
| --- | --- | --- | --- |
| Page · Lavender | `--color-bg` | `#F6F2FF` | Bottom Page |
| Surface | `--color-surface` | `#FFFFFF` | Cards, Dialogs, Input |
| Subsurface | `--color-surface-2` | `#EFE9FF` | Part Control Slot, Header, Bottom of Icon |
| Body · Deep Ink | `--color-text` | `#23173D` | Yes bg 15.1:1 |
| Secondary | `--color-muted` | `#605679` | Notes, Time, Count; Yes bg 6.1:1 |
| Rule / Steps | `--color-line` | `#E3DBF7` | Card edges and steps below the cards |
| Control Edge | `--color-line-strong` | `#CBBFEF` | Input, Secondary, Check box 2px Ed |
| Primary · Wheat | `--color-primary` | `#7A3FF0` | Primary, Selected, Progress; White text 5.5:1 |
| Deep grapes | `--color-primary-deep` | `#5424C2` | The Main Button Stairs |
| Main | `--color-primary-text` | `#5424C2` | Light, The main word on the bottom (To the purple 7.3:1) |
| Alight Purple | `--color-primary-soft` | `#EFE7FF` | Main Label, Select Bottom |
| Dots · Lemon Yellow | `--color-accent` | `#FFC21A` | Winning, Stars, Award card; Put up `--color-accent-ink` `#3B2800` (8.7:1) |
| Light lemon | `--color-accent-soft` / `-text` | `#FFF3CC` / `#7A5200` | “+20 Stars”Such labels |
| Candy | `--candy-pink` `--candy-mint` `--candy-sky` `--candy-orange` | `#FF6FA8` `#2CCB97` `#4CB0FF` `#FF8A3D` | Bottom of Icon, Avatar, Paste, Candy card; All up `--candy-ink` (6.4–8:1) |
| Success | `--color-success` / `-soft` | `#08794F` / `#DDF7EC` | Words Dark Green; Lights with mints |
| Remembered | `--color-warning` / `-soft` | `#9A5200` / `#FFF0D6` | Victory was broken; Point and progress `--color-warning-fill` |
| Error | `--color-danger` / `-soft` | `#C21F4A` / `#FFE6EC` | Wrong report, Delete, Exit; White text 5.9:1 |
| Inverse | `--color-inverse` | `#23173D` | Toast |

- The white word is only on the grapes and on the wrong red; Lemon yellow and four sweets with dark ink (`--candy-ink`, The dark shape does not change).
- State is“Light + Coloured Dark”, Compare 4.5:1 and up.
- There are no more than three sets of candy in one screen; The large area is still bg And a white card.
- No gradient. The colors are flat, The sensation of the stairs.

## Type

- `--font-sans` / `--font-display`: Circle. Latin letters and numbers first SF Pro Rounded (`ui-rounded`), Title added Arial Rounded MT Bold Bottom; Chinese to Circle (Yuanti SC)Or apple / Black Body / MiSans. Do not quote network fonts.
- Weight: 400 Body · 500 Notes · 700 Buttons, Tags, Subheading · 800 Headings and large numbers.
- Type scale (px): xs 12 · sm 14 · md 16 (Body)· lg 18 · xl 22 · 2xl 28 · 3xl 36 · 4xl 48. The title of the page can be 96, One screen remains up to four.
- Line height: Display 1.15, Subheading 1.35, Body 1.6, Article 1.75.
- Big Number (Number of days, Stars)Use `.stat`: 800 Weight, Square Numbers, The unit is reduced and behind.

## Spacing, Radius, Steps

- Spacing 4 / 8 Multiplier: `--space-1` 4 … `--space-8` 64. Card inside 24, Cellular Page Around 16.
- Control High: `--control-sm` 40 · `--control-md` 48 · `--control-lg` 56. Things that can be done on the phone are not less than 40.
- Radius: sm 10 (Small button, Check box)· md 16 (Buttons, Input, Caption)· lg 24 (Cards, Tables)· xl 32 (Dialogs, Bottom Panel, Large Panel)· full (Tags, Capsule, Avatar, Icon).
- Steps: `--ledge` 4px (Small button 3, Big Button 5). The card stairs are `--shadow-sm` (3px Light line), Panel `--shadow-md` (6px); Only floating (Dialogs, Suspended card)Only with soft light `--shadow-lg`. Focus Halo `--ring` 4px Alight Purple.
- Motion: `--ease` Take a little back, `--dur` 180ms; The downdown button is 90ms, Just a little. System opened“Reducing dynamic effects”Time for 0.

## Components

**Text** `.display` `.h1` `.h2` (800)`.h3` (700)`.body` `.lead` `.caption` `.overline` (Primary, Word Width)`.link` (Bold, 2px Underline)

**Buttons** `.btn` (Wheat + Deep steering)`.btn-secondary` (White, 2px Ed, Light steep)`.btn-accent` (Lemon Yellow, Reward Operations)`.btn-danger` `.btn-ghost` (No steps, Suspension is out of the bottom); Size `.btn-sm` `.btn-lg`; `.btn-icon` Circle; `.btn-block` Full of. Disable writing `disabled`; `.is-pressed` You can paint the look.
- Use: One screen a grape butter; Main operation at the bottom of the cell phone `.btn-lg.btn-block`; “Take the stars”This kind of pleasant handling of lemon yellow.
- Not: One set two real-minded buttons; Put a grape-violet button on the candy card (Change `.btn-secondary`); Get rid of the stairs and put a shadow on them.

**Forms** `.field` Covered `.label` (Cognac `<span class="opt">Optional</span>`)+ Controls + `.hint`; `.input` `.textarea` `.select` (2px Ed, 16 Radius); `.input-wrap` Show icons in front; `.check` `.radio` (24px Box, Take a small staircase); `.switch` (52 × 32); `.chip` Select a capsule (`<button aria-pressed>`, Interest, Filter, Multi-select).
- Use: One thing, One line on the phone; Error Writing `aria-invalid="true"`, Below `.hint.is-error` One word to say how to change.
- Not: Only with the word label; Use the capsule as a button (It just means no choice).

**Label and Status** `.tag` (Low capsule)+ `.tag-primary` `.tag-accent` `.tag-success` `.tag-warning` `.tag-danger` `.tag-outline`; `.sticker` Paste (True Sweets + Ink + Duh 4°, `.sticker-pink` `-mint` `-sky` `-orange`, `.sticker-tilt-right` Turn right); `.badge` (Red bottom number)`.badge-primary` `.badge-muted`; `.dot`; `.progress` (14 High, Take a high light)`.progress-accent` `.progress-mint` `.progress-sm`.
- Use: One sticker, two tops, Left to“New”“Continuous 7 days”“×3”That is what I want to see.
- Not: Write a long word with paper; More than two labels on one card.

**Cards** `.card` (White, 2px Asak, 3px Steps); `.card-header` `.card-title` `.card-meta` `.card-footer` (Line separates); `.card-raised` A floating reference; `.card-flat` No steps; Candy card `.card-lemon` `.card-pink` `.card-mint` `.card-sky` `.card-grape` Whole color, The word inside automatically turns deep (The wine is white word).
- Use: A candy card, tops one, The number that I’d like to celebrate (Winning, Best this week).
- Not: Each card is colored; A light-coloured label in Candy Cary.

**Tables** `.table-wrap > .table`: The surface is a light-purple shell, 800 Sword; Line height 60, Between the 2px Light Line; Numbers plus `.num` Right, Mono. The list can be `.rank` `.rank-1` `-2` `-3` Name and `.who` Avatar + Name. For your own use `tr.is-selected`.

**Caption** `.alert` (Default Light Purple)+ `.alert-success` `.alert-warning` `.alert-danger`: 2px Light, 16 Radius, A round candy icon on the left; `.alert-title` + `.alert-text` + Optional `.alert-action`.
**Toast** `.toast`: Deep Capsules, A mint on the left (Mistake is grapes)Circle Icon, With a lemon yellow text button (Undo, Look at), 2–3 Seconds disappear.
- Use: Title says what happened, What’s next; When you do one thing, make a light message to the people.
- Not: Reporting the errors that users have to deal with.

**Tab and Navigator** `.tabs > .tab` (Can not open message 5px Round Head Bold); `.segmented` (Lightweight, The choice is white capsule); Top Bar `.navbar` (64 High, `.brand` Or in the middle `.nav-title`); Mobile navigation `.tabbar > .tabbar-item` (3–5 items, The current icon is a light-purple capsule); Set List / Sidebar `.nav > .nav-item` (Icons in small squares, Currently, the line is purple, The symbol becomes true); `.breadcrumb`; `.pagination` (The current page is a purple with stairs); `.dots` Guide page dots (Just not seeing).

**Dialogs** `.modal-scrim > .modal`: 32 Radius, Centred, Center Text; `.modal-art` You can put a small picture from the top; `.modal-header` `.modal-title` `.modal-body`; `.modal-footer` The button is wide, Main operation on top. Choose something on your phone `.sheet` Bottom Panel (There is a small hand on top).
- Use: Celebrate and confirm with the window; Select Time, Options for the bottom panel.
- Not: Put a long form in the window; Three or more buttons in a window.

**Avatar** `.avatar` (Default 44, `.avatar-sm` 32, `.avatar-lg` 64, `.avatar-xl` 96): Circle, Coarse Edge, Candy bottom, Deep Ink First; `.avatar-pink` `-mint` `-lemon` `-orange` `-grape` And the default water blue wheel; `.avatar-ring` There is a new dynamics; `.avatar-status` In line; `.avatar-group` Stack.

**Empty** `.empty > .empty-art (Candies)+ .empty-title + .empty-text + Buttons`: A simple word, One to go.

## Dark

`data-theme="dark"`: Deep grapes `#17102B`, Brighter purple `#A98BFF` (Listen to the deep word); Lemon yellow and four sweets are unchanged, There is deep cover above. Components need to be changed.

## Fit / Not suitable

- Fit: Habits of playing cards, Team challenge, Light social, Noodles, Student to Tool, The small game interface, Guide Page, Personal Page.
- Not very suitable: Data Intense Background, Products requiring stability, such as finance and medicine, Higher brand.
