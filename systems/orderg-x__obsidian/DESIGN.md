# Obsidian

A precise dark design system for engineering teams, issue trackers and AI agent workbenches: four graphite layers, hairline cool borders, titanium-white primary actions and a single cobalt accent. Keyboard-first, dense but never cramped, with a matching "Daylight Lab" light theme.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **Level on the stairs, Not by light**. Canvas → Dimple → Surface → Subsurface → Raise, Every level is a little light. Distinguishing layers with greyscales and 1px Flying edges, Not to shadow, Glow or Gradient.
2. **White, Little blue**. The main operation is titanium bottom ink, Only one screen; Cold blue only to link, Focus, Select Tags and“Smart body running”. The two are combined with a screen not more than three. Reject purple, Neon and plastic glowing.
3. **Keyboard before Mouse**. Shortcuts for every action, And write the shortcuts on the button, Menu and Command Panel; `⌘K` Can reach everything.
4. **Not tight and not tight**. Interface Standards 13px, List Rows 36px, 4px Spacing Baseline. Ordering by alignment with square numbers, Not on the box.
5. **Machine writing words are broad**. ID, Hashi, Path, Code, Time, Number of numbers like broad fonts; All Numbers `tabular-nums`.
6. **Smart Transparency Controlled**. The thinking process can be overlaped and opened, Each tool calls a name, Metric, Time and results; The move of things will change as supposed to be someone to head.

## Colors

All colors are“Roles”Named, Change the theme only. The subject is written `:root, [data-theme="dark"]`, The light theme is written on `[data-theme="light"]`; Any element can hang `data-theme` Local change of skin.

### Steps and Sides

| Roles | Variables | Obsidian | Day lab | Where to use |
| --- | --- | --- | --- | --- |
| Canvas | `--color-bg` | `#0A0B0E` | `#F7F8FA` | Bottom Page, Sidebar |
| Dimple | `--color-sunken` | `#0D0F13` | `#F3F4F7` | Code, Diff, Tool Output |
| Surface | `--color-surface` | `#111318` | `#FFFFFF` | List, Panel, Cards |
| Subsurface | `--color-surface-2` | `#171A21` | `#F1F3F6` | Input, Header, Group Head, Paragraph slots |
| Raise | `--color-surface-3` | `#1E222B` | `#E8EBF0` | Hover, Select Navigation, Keycaps |
| Overlay | `--color-popover` | `#15181E` | `#FFFFFF` | Commands, Menu, Toast, Bubbles |
| Bump | `--color-raised` | `#272B35` | `#FFFFFF` | The part of the control |
| Flying edges | `--color-line` | White 8% | Ink 8% | Lines Separate, Cards, Panel |
| Control Edge | `--color-line-2` | White 12% | Ink 13% | Input, Secondary, Keycaps |
| Select the outer box | `--color-line-strong` | `#5C6372` | `#8C93A0` | Check box, Single Box; To surface 3.1:1 |

### Text

| Roles | Variables | Obsidian | Contrast | Day lab | Contrast |
| --- | --- | --- | --- | --- | --- |
| Body | `--color-text` | `#E6E8EC` | To canvas 16.0:1, To surface 15.2:1 | `#0F1115` | To canvas 17.8:1, To surface 18.9:1 |
| Minor | `--color-muted` | `#9BA1AD` | To surface 7.2:1, To lift 6.1:1 | `#555D6B` | To surface 6.6:1, Subsurface 6.0:1 |
| Weak | `--color-faint` | `#7E8595` | To surface 5.0:1 | `#646B78` | To surface 5.4:1 |

Weak Words Only Placemarks, Number, Uncritical information, It’s not for text and clickable words.

### Primary, Dots and semantics

| Roles | Variables | Obsidian | Day lab | Contrast (Obsidian / Day) |
| --- | --- | --- | --- | --- |
| Primary · Titanic / Graphite | `--color-primary` | `#F1F5F9` | `#0F1115` | Dark Ink 18.0:1 / Cold White 18.1:1 |
| Dots · Cold blue | `--color-accent` | `#4EA8DE` | `#0B6FAA` | To surface 7.1:1 / 5.4:1; Softly 5.7:1 / 4.7:1 |
| The word on the bottom | `--color-accent-ink` | `#0A0B0E` | `#FFFFFF` | 7.5:1 / 5.4:1 |
| Success · Green | `--color-success` | `#4CC38A` | `#167A52` | 8.4:1 / 5.3:1 |
| Remembered · Amber | `--color-warning` | `#E5A443` | `#9A5B06` | 8.6:1 / 5.4:1 |
| Error · Red | `--color-danger` | `#F0616D` | `#C0313D` | 5.9:1 / 5.6:1; The truthful word 6.2:1 / 5.6:1 |
| Info · Cold ash | `--color-info` | `#8B93A1` | `#5B6473` | 6.0:1 / 6.0:1 |
| Focus | `--color-focus` | `#4EA8DE` | `#0B6FAA` | 2px Stroke, Departure elements 2px |

Each word has three variables: `-soft` (12% Soft bottom), `-line` (Soft side)And the color (chars, Icons, pt). Set Usage As“Soft + Coloured Words”Or“Deep down + Dark Ink”, Not“Deep down + White text”.

### Label Color

`--hue-red` `--hue-amber` `--hue-green` `--hue-cyan` `--hue-teal` `--hue-steel` `--hue-sand` Seven Colors to the Theme, Team Tags, The head image and tool labels. Dark is all over the surface 5.8:1 and up (Six of them ≥ 7:1), Light ≥ 4.8:1. Add elements `.hue-red` Such categories, Component Internal Read `--hue`.

### Status, Priority, Code

- Status: `--status-backlog / -todo / -progress / -review / -done / -canceled`, Weak ash, Minor ash, Amber, Cobalt, Green, Weak Grey.
- Priority: `--prio-urgent` It’s a red heart, Remaining three `--prio-on / --prio-off` Two gray spots of a bar.
- Diff: `--diff-add-bg / -gutter / -word / -sign` and `--diff-del-*` Three levels of depth (Bottom 10%, Line Slots 18%, Variations 30%); `--diff-hunk-bg / -ink` To `@@` Row.
- Highlight: `--syn-keyword / -string / -fn / -number / -type / -comment / -punct / -prop`, Dark core syntax on dent ≥ 9:1, Point ≥ 7.3:1, Notes 5.6:1 (Light 5.5:1), Saturation, Not to touch the eyes.
- Terminal: `--term-*` Group, **The two topics are black**, It’s in the light interface“Window”.

## Type

| Variables | Font House | Where to use |
| --- | --- | --- |
| `--font-sans` | system-ui → Platform systems UI Type → The Chinese system black → "Noto Sans SC" → sans-serif | All Interface Texts |
| `--font-mono` | System equivalent → Common open source → ui-monospace → "Noto Sans Mono CJK SC" → monospace | ID, Hashi, Path, Code, Time, Number of |

The full font is written `tokens.css`. Zero Network Fonts, All is system. `.canvas` Has been established `font-variant-numeric: tabular-nums`, All numbers equal.

### Type scale

| Variables | Size / Line height | Where to use |
| --- | --- | --- |
| `--text-2xs` | 11 / 1.0 | Keycaps, Insignia, Group subheadings (Tracking 0.06em) |
| `--text-xs` | 12 / 1.5 | MetaInfo, Tags, Header, Notes |
| `--text-sm` | 13 / 1.55 | **Default**: Interface Body, List Rows, Buttons |
| `--text-md` | 14 / 1.7 | Form value, Dialogue Body |
| `--text-lg` | 16 / 1.4 | Panel title |
| `--text-xl` | 20 / 1.3 | Page Title (Tracking −0.02em) |
| `--text-2xl` | 24 / 1.25 | Section title |
| `--text-3xl` | 32 / 1.2 | Block Header |
| `--text-4xl` | 44 / 1.05 | Big numbers (Tracking −0.035em) |
| `--text-5xl` | 64 / 1.0 | Cover |
| `--text-code` | 12.5 / 1.65 | Code, Diff, Terminal |

Words 4: 400 Body, 500 Buttons and Navigation, 600 Title and emphasis, 700 Only a few numbers and tags. 20px The title is in negative distances `--tracking-tight`, 44px Use above `--tracking-tighter`.

## Spacing, Radius, Size

- **Spacing**: 4px Benchmark. `--space-1` 4, `-2` 8, `-3` 12, `-4` 16, `-5` 20, `-6` 24, `-8` 32, `-10` 40, `-12` 48, `-16` 64, `-24` 96; `--space-0-5` (2)and `--space-1-5` (6)Only within the control.
- **Radius**: Three rounded. `--radius-sm` 4 (Keycaps, Insignia, Check box, In section), `--radius-md` 6 (Buttons, Input, List Rows, Navigation of), `--radius-lg` 8 (Cards, Panel, Commands, Menu), `--radius-full` (Avatar, Label capsules, Status Circle). Not appearing 12px Above round.
- **Control height**: `--control-xs` 20, `-sm` 24, `-md` 28 (Default button, Navigation of), `-lg` 32 (Form Input Box), `-xl` 40 (Command Panel Input, Big Button); List Rows `--row-h` 36, Close `--row-h-compact` 32; Side Bar Wide `--sidebar-w` 232.
- **Icons**: 16px Linear Icon, Stroke 1.5, Rounded Corner, Follow Text Colours; Small 14, 12. Use all connections SVG.

## Shadow and Level

The shadow is almost unseen, So**Overlay = Flying edges + The top of the high light + Deep Projection**:

| Variables | To whom |
| --- | --- |
| `--shadow-xs` | Under Main Button 1px |
| `--shadow-sm` | Secondary, Sub-paragraph by row, Output card |
| `--shadow-md` | Menu, Bubbles, Toast, Terminal |
| `--shadow-lg` | Commands, Dialog, Apply Borders |
| `--highlight-top` | Top floor 1px Inner Light |
| `--ring-focus` | When you need to paint a shadow focus ring |

Stacking Level: `--z-sticky` 10 → `--z-dropdown` 20 → `--z-overlay` 40 → `--z-palette` 50 → `--z-toast` 60 → `--z-tooltip` 70.

## Motion

Short, By, Not to shoot. `--dur-1` 90ms (Hover, Pressed), `--dur-2` 160ms (More, Switch), `--dur-3` 240ms (Floating out); Slow access `--ease-out`. Only three places will keep moving: Circle `.spinner`, Running Step, Fluid Text `.shimmer`; User system is open“Reducing dynamic effects”All static.

## Components

Each section is written under the name, Use and appropriate / Avoid. Full writing to see `components.html`.

### Buttons `.btn`

- Variants: `.btn-primary` (Titanic), `.btn-secondary` (Subsurface + Control Edge, Default), `.btn-ghost` (Transparent), `.btn-accent` (Soft bottom, Only give“Given to the Intelligent Body”Such special actions), `.btn-danger` (Red soft bottom), `.btn-danger-solid` (Red truth + Dark Ink).
- Size: `.is-sm` 24, Default 28, `.is-lg` 32, `.is-xl` 40; `.is-icon` Square; `.is-block` Filled.
- Status: `.is-loading` (Translucency, Round the middle), `[disabled]` Or `.is-disabled` (45% Opaque).
- Buttons can be placed `<kbd class="kbd">`, Automatically follow button colours for key caps. `.btn-group` Puzzle segment button or“Primary + Down”.
- Icon `.icon-btn`: Transparent, Secondary Color Icon, Suspend to lift color; `aria-pressed="true"` Reveal open.

**Do**: One screen only puts one butter; Write the shortcut in the button. **Avoid**: Color gradient, Lighting out, Big corner, Two main buttons.

### Keycaps `.kbd`

18px High, 4px Radius, Heighten the color, Control Edge, More in the bottom 1px Shadow inside“Keyboard”. `.is-sm` 16, `.is-lg` 24, `.is-pressed` The titanium white heart means press. Group Keys `.kbd-combo` Packed up (Spacing 2px); Then put the key in the middle `<span class="kbd-then">Then</span>`. Fast checking `.shortcut-list` (`dl`, Left action right hat).

**Do**: Use symbols ⌘ ⇧ ⌥ ⌃ ↵ ⌫, More than writing Command Shorter. **Avoid**: Put the whole word in the hat; The key tower color is more than the button.

### Insignia, Label capsules, Count

- `.badge`: 18px, 4px Radius, To Mark Status and Type; `.is-accent / -success / -warning / -danger / -info / -outline / -mono`, Embedded `.dot` Or `.spinner`.
- `.tag`: Issue Tab Capsule, 20px Full circle, Control Edge, One in front 6px Color Point, Color to read `--hue`; `.is-filled` Flexible Color, `.is-plain` No point.
- `.counter`: 16px Whole number, `.is-accent` Unread.
- `.chip`: 20px Small squares, Time axis and output Kari reference state, Hashi, For branch; `.is-mono` Mono.

**Do**: Up to two labels for one subject, More to receive“+2”. **Avoid**: Differentiate the priority with the label——Priority has its own icon.

### Avatar `.avatar` And smart body tags `.agent-mark`

Face of man is 20px Round, Flexible Color + Same color; `.is-xs / -md / -lg / -xl` Change size, `.is-online` Add to the point, `.is-empty` Not appointed. `.avatar-stack` Cover and paint with surface color 2px Ed. Use the same smart body `.agent-mark`: Chrysotile Paralytic Icon, 6px Radius; `.is-running` And a circle of cobalt.

**Do**: The difference between man and intellect——Circle is man, It’s a smart body. **Avoid**: Intelligent use of the image of the person or color change.

### Status Circle `.status` With priority `.prio`

- `.status` 14px Circle, By `--p` (0–100)Painting the interior: `.is-backlog` Dotted, `.is-todo` Empty rings, `.is-progress` 50%, `.is-review` 75%, `.is-done` Solid match, `.is-canceled` Solid fork. Progress is not 50 Write directly `style="--p:25"`.
- `.prio` 14px: Three roofs, `.is-low / -med / -high` Light one to three; `.is-urgent` Red heart plus“!”; `.is-none` Three short.

**Do**: Status circles and texts always appear simultaneously at the first meeting place (Group Head, Filter bar). **Avoid**: Colour-only status——The circle fills the information itself.

### High-tensity topics list `.issue-list`

```html
<div class="issue-list">
  <div class="issue-group"><span class="status is-progress"></span>Active<span class="count">4</span></div>
  <a class="issue-row" href="#">
    <span class="prio is-high"><i></i><i></i><i></i></span>
    <span class="issue-id">OBS-479</span>
    <span class="status is-progress"></span>
    <span class="issue-title">Command panel supports fuzzy spelling matches</span>
    <span class="issue-meta"><span class="tag hue-cyan">UX</span></span>
    <span class="issue-est">3</span>
    <span class="avatar hue-amber">wk</span>
    <span class="issue-date">12-06</span>
  </a>
</div>
```

- Line height 36 (`.is-compact` 32), Room only 1px Flying edges; Suspend subsurface.
- `.is-selected`: Soft bottom + Left 2px Blue line (Multi-select); `.is-focused`: A round of blue (Keyboard Cursor); `.is-done`: Heading Down to Secondary Color.
- Order is fixed: Priority → ID (Mono 62px)→ Status → Title (Fill the surplus)→ Subtopics `.issue-sub` → Tags → Assessment `.issue-est` → Chief → Date (Mono 44px, Right).
- Outline `.is-flush` Remove the corner and side, Used in the main area.

**Do**: `J` / `K` Up and down, `X` Selected, `S` Change Status, `I` Assigned to me. **Avoid**: Zebra Tattoos, Carded, Every shadow; Title Wrap (Exceeding ellipse, View the full page).

### Commands `.cmdk`

Structure: `.cmdk-head` (Scope `.cmdk-scope` + Search Icon + `.cmdk-field` + `esc` Keycaps)→ `.cmdk-list` (`.cmdk-label` Group Name + `.cmdk-item` Entry)→ `.cmdk-foot` (Keyboard Description).

- Width 640 (`max-width`), Float Color + `--shadow-lg`, Downstairs `--color-overlay` (72% Black).
- Entry 36px: Icons, `.cmdk-text`, Weak word `.cmdk-desc`, Right key cap or badge. `aria-selected="true"` Rows selected: Raise color + Left 2px Blue line.
- Words in Life `<mark>`: Yellow and Gross, No background.
- Group Order: Recommendations → Issues → Smart body → Open. When no results `.cmdk-empty` Tell me what to search for.

**Do**: Every power can be found here, And mark its own shortcuts. **Avoid**: Put the picture, Cards, References; Over 8 Untold group.

### AI Workspace

| Widgets | Class Name | Notes |
| --- | --- | --- |
| Session | `.thread` `.msg` `.msg-user` `.msg-meta` `.msg-text` | 24px Header Bar + Text Bar; The human news puts the surface bubble, Smart body lined up directly on the surface |
| Citation | `.msg-refs` `.ref-chip` | Quoted topics, Files, Small pieces; `.is-sans` Bold |
| Thinking Process | `details.reasoning` + `summary` | Default Collapse to“Thinking 14 sec · 5 steps”, Opening is `.steps` |
| Steps | `.step.is-done / -running / -pending / -error` | 16px Mark + Title + Notes + Right level is wide, The line sets the steps |
| Tools Call | `.tool-call` `.tool-head` `.tool-badge` `.tool-args` `.tool-time` `.tool-out` | Dirt Color Card; The result is to wait, `.hl` Highlight, `.ok` / `.bad` Result |
| Structured Output | `.output-card` `.output-head` `.output-grid` `.output-foot` | Key Table + Bottom Operating Line; Right bottom corner tokens And time |
| Input | `.composer` `.composer-ctx` `.composer-input` `.composer-bar` | Capsule + Multiline Inputs + Model is part + Send; `⌘↵` Send |
| Active | `.spinner` `.shimmer` | Cobalt Turn, Fluid Text |

Tool badge colours at risk: `.is-search` Green (Read-only search), `.is-read` Steel Blue (Read-only open), `.is-write` Amber (Change the code, Default to confirm), `.is-exec` Cobalt (Will be implemented), `.is-fail` Red (Failed, Automatic start output).

**Do**: How long it takes for each step, What to change, What’s the result; Changes the movement of things“Adoption”Buttons are not automatic. **Avoid**: The purple bubble, Starlight Particles, Typewriter Cursor; Script all your thoughts by default.

### Code Diff `.diff`

- `.diff-head`: File Icon, `.diff-path` (Weak Directory, File name is strong), `.diff-stat` (+ / − Mono), `.diff-blocks` (5th increase of the proportion), View Switch and“Have seen”.
- `.diff-body` Every line is `.dl`: Old number, New number, Symbol, `<code>`; `.is-add` / `.is-del` / `.is-hunk` / `.is-fold`. Changed Words `.w-add` / `.w-del`.
- In-line review: Insert between rows `.diff-comment`, Links to the code.
- Code Highlights: `.tk-k` Keywords, `.tk-s` String, `.tk-f` Functions, `.tk-n` Numbers, `.tk-t` Type, `.tk-c` Notes, `.tk-p` Point, `.tk-v` Properties. Normal code block use `.code-block`.

**Do**: Number, Symbols are not selected, Clean when copying code. **Avoid**: Full of full red green.

### Terminal `.terminal`

`.term-head` (Three neutral dots, `.term-tab` Tags, Operation Buttons)+ `pre.term-body`. Colour Class: `.t-prompt` Hint, `.t-branch` Branch, `.t-ok` `.t-warn` `.t-err` `.t-dim` `.t-b`, `.t-tag.is-ok / .is-err` Inverse Small Tabs, `.t-cursor` Flash Cursor. The terminal is black in both sets of themes.

### Nav

- Sidebar `.sidebar`: Painting cloth, The main area is dark. `.sidebar-head` Workspace Switch, `.nav-search` Search for entrances (With `⌘K`), `.nav-item` (28px, `aria-current="page"` As Current), `.nav-item.is-child` Child, `.nav-section` Group Name, `.nav-count` Count, `.team-mark` Group Colours, `.sidebar-foot` User.
- Top Bar `.view-head` (44px)+ Bread chips `.crumbs`.
- Page signs `.tabs`: Current Proof 2px Underline; `.tabs.is-pill` Caption Pages.
- Section control `.segmented` + `.seg[aria-pressed]`: The slide is colored + Small shadow; `.is-sm` `.is-icon` `.is-block`.
- Filter bar `.filter-bar` + `.filter-chip` (Keys / Operation / Value / Remove Four parts).
- Menu `.menu`, `.menu-label`, `.menu-item` (`.is-active` `.is-danger`, Right Keycap), `.menu-sep`; Bubbles `.tooltip`, `.tooltip.is-inverse`.

**Do**: Current entry is raised instead of color. **Avoid**: Side bars over two layers embedded; Insignia in the navigation, Tags, More than three faces.

### Forms

- `.field` Platoon: `.label` (12px Medium, `.opt` Write“Optional”)→ Controls → `.hint` (`.is-error` Red, `.is-success` Green, With Icons).
- `.input` `.select` (Outsourcing `.select-wrap` Drop Arrow Icon)`.textarea`: 32px, 6px Radius, Subsurface fill + Control Edge. Focusing on Cobalt and Add 3px Cobalt Cyan Soft Hair; `aria-invalid="true"` Replaced to Red. `.is-mono` Mono.
- `.input-group`: Suffixes `.affix`, Icons, Keycaps, All icon buttons can be placed in the same box, Like bringing“Show / Copy / Rotation”_Other Organiser.
- `.check` `.radio`: 16px, Election is white (The theme is the paint)Solid; `.is-mixed` Semi-choice; `.is-top` Description text `.sub`.
- `.switch`: 28×16, Opening is a white track + Deep ink button.
- `.slider`: 4px Track, Selected use `--v` Control (As `style="--v:20%"`); Right `output` The width of the value.
- `.setting-row`: Set a page, Title and description to the left, Right Console.

**Do**: Error Note Write“How to change”, For example“Only with small letters, Numbers, - and /”. **Avoid**: Just turn the box red, not the reason; Replace the label.

### Caption, Toast, Empty

- `.notice`: A hint in the content, Soft + Same color + Colour Icon; `.is-accent / -success / -warning / -danger`, `.is-bar` Single Line, `.is-quiet` Surface colour.
- `.toast`: Float Color + `--shadow-md`, Broadest 440; Left Icon, Text, `.toast-action` (Undo / Retry, Keycaps), Close. Put in the right bottom corner, 5 Seconds disappear, Suspend pause.
- `.empty`: 44px Circle Icon, Word title, Word why, One to two places; No writing“No data”.

### Time Axes `.timeline`

`.tl-item` = 20px Nodes `.tl-node` (`.is-accent / -success / -warning / -danger`, Or `.is-avatar` Put the head / Smart body tags)+ `.tl-text` (Name is hard, `.chip` Reference and Hash, `.tl-time` Wait for time)+ Optional `.tl-card` Comments or summary. A between the nodes 1px Line. guests, Smart body, System events on the same line.

### Indicators and tables

- `.stat`: `.stat-label` → `.stat-value` (26px Half-bought, Short distance, Mono)+ `.delta.is-up / -down / -flat` → Minigrams `.spark` (One `.line` + One piece `.area`)Or columns `.bars`.
- `.progress` (4px)and `.progress.is-stacked` (Many parts); `.ring` Circle Progress (`--v`).
- `.table-wrap > .table`: Surface of the table 32px, Row 38px, Number of `.num` Right Altitude; Ordered by `.sort` Add Arrow.

### Apply Borders

`.app` (Sidebar + Main area)and `.app.has-panel` (More 360px Right Panel); `.app-main`, `.app-panel`, `.panel-head / -body / -foot`, `.window-bar`. The first screen is this external box: Sidebar + List of issues + Intelligent body panel.

## Theme

- Default Blackmail: `<html data-theme="dark">`, Or don’t write.
- Day lab: `<html data-theme="light">`.
- Local change of topic: `<section class="canvas" data-theme="light">…</section>`.

The day laboratory is not simple: The stairs are in turn (Increasing the greater ashes), Main operation from titanium to graphite, Yellow is deeper `#0B6FAA` Promise 4.5:1, Semantic color all deepens to ≥ 5.3:1, Shade to cold ink. Terminal, The bright end of the code remains black.

## Accessibility

- Body, Secondary, All words are in two sets of topics ≥ 4.5:1; Check box outer circle and other non-text elements ≥ 3:1.
- Focus is visible: `:focus-visible` 2px Blue side, Departure elements 2px; Use border for input box + 3px Soft Halo.
- Not just by color: Circle Fill Ratio, Priority number of roofs, Icon shapes with information.
- Effect is respected `prefers-reduced-motion`.
- Keyboard Priority: All actions have shortcut keys, And displayed on the interface.

## Started

```html
<!doctype html>
<html lang="zh" data-theme="dark">
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="tokens.css">
  <link rel="stylesheet" href="components.css">
</head>
<body class="canvas">
  <div class="app">
    <nav class="sidebar">…</nav>
    <main class="app-main">
      <div class="view-head">…</div>
      <div class="issue-list is-flush">…</div>
    </main>
  </div>
</body>
</html>
```

The data is all fictional, Presentation of the mailbox ops@example.com.
