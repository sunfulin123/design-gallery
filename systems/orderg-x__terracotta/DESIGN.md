# Terracotta

A warm design system for lifestyle brands — ceramics, home goods, tea and scent, craft shops: terracotta, rice white and a touch of olive, serif headlines over a clean sans.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **White to the end, Theme of the TOR**. Large area is bg / surface, The clay only falls on one of the buttons that makes the most sense, Price emphasis and selection status.
2. **Title has a sense of hand, Read the text well**. Title with regular shirt, By the word support, Not gross; Text without line, 16px, Line height 1.65.
3. **Things are the protagonist**. The product is placed on the sand, Keeping the foot; The cards are usually thin edges, References, Heat shadow when hanging.
4. **Language Temperature and**. The book speaks like the owner (“On the road, Next day arrived”), No exclamation and promotion.

## Colors

| Roles | Variables | Value | Where to use |
| --- | --- | --- | --- |
| Page · Mimi | `--color-bg` | `#F9F5EF` | Bottom Page |
| Surface · Paper | `--color-surface` | `#FFFDFA` | Cards, Dialogs, Input |
| Subsurface · Asha | `--color-surface-2` | `#F2EBE1` | Group Bottom, Selected Navigator, Part Control Slot |
| Sand | `--color-sand` | `#E9DCCB` | Product tables, Big color; No small words |
| Body · Deep | `--color-text` | `#2B201B` | Yes bg 14.4:1 |
| Minor · Toad | `--color-muted` | `#6B5A50` | Notes, Specifications, Time; Yes bg 5.9:1 |
| Divider | `--color-line` | `#E8DED1` | Card Side, Line |
| Control Edge | `--color-line-strong` | `#CBB9A6` | Input, Check box |
| Primary · Terracotta | `--color-primary` | `#AE4F3B` | Primary, Selected, Price emphasis; White text 5.3:1 |
| Deep to | `--color-primary-hover` | `#923F2E` | Hover; The main word on the bottom; Links |
| Asaut | `--color-primary-soft` | `#F7E6DD` | Main Tab Bottom, The option card |
| Dots · Olive | `--color-accent` / `-soft` | `#626B33` / `#ECEDDB` | “Handwork”“Organic”“Plant dye”These naturally related labels and small icons |
| Success | `--color-success` / `-soft` | `#2A7049` / `#E3F0E7` | Signed, Issued |
| Remembered | `--color-warning` / `-soft` | `#8C5A0B` / `#F8EDD5` | Less stock, Processing; Point and progress `--color-warning-fill` |
| Error · Wine | `--color-danger` / `-soft` | `#A2303F` / `#F7E3E5` | Wrong report, Cancel, Delete |
| Info | `--color-info` / `-soft` | `#3D6680` / `#E3ECF1` | General notice |
| Inverse | `--color-inverse` | `#2E231D` | Toast, Top banner, Footer |

- The main color itself is red, All the wrong with red wine danger, No tower, It is clear“Take here”and“Problem”.
- State is“Light + Coloured Dark”, Compare 4.5:1 and up.
- Olives are just a dot: One screen two or three, Don’t use it as a button.

## Type

- Title `--font-display`: Latin Iowan Old Style, Chinese Songs (Songti SC / Noto Serif SC), Bottom Georgia. Use general body (400), Large title word length -0.01em.
- Body `--font-sans`: System unlined (Uranium / Black Body / MiSans).
- Price liner `.price`, “¥”Shrink number one in front, Line price `<s>`.
- Type scale (px): xs 12 · sm 14 · md 16 (Body)· lg 18 · xl 22 · 2xl 28 · 3xl 40 · 4xl 56. The title can be bigger (80 Up and down), One screen remains up to four.
- Line height: Display 1.15, Subheading 1.35, Body 1.65, Article 1.8.
- Small Word Label `.overline` Tracking 0.14em, Dark pottery; English will be capped.

## Spacing, Radius, Shadow

- Spacing 4 / 8 Multiplier: `--space-1` 4 … `--space-8` 64. Card inside 24, Between Blocks 64. More than a product of the tool.
- Control High: `--control-sm` 36 · `--control-md` 44 · `--control-lg` 52.
- Radius: sm 6 (Small diagrams, Check box)· md 10 (Buttons, Input)· lg 14 (Cards)· xl 20 (Dialogs, Large Panel)· full (Tags, Icon, Pagination, Toast).
- The shadow is hot brown: `--shadow-sm` Buttons · `--shadow-md` Recommended card, Suspended · `--shadow-lg` Dialogs, Toast. Focus Halo `--ring`.

## Components

**Text** `.display` `.h1` `.h2` `.h3` (Serif)`.body` `.lead` `.caption` `.overline` `.price` `.link` (Line down)

**Buttons** `.btn` (Lord, Solid clay)`.btn-secondary` (Elaborate side)`.btn-ghost` (Text + Underline)`.btn-danger` (Wine); Size `.btn-sm` `.btn-lg`; `.btn-icon` Circle Icon Button; `.btn-block`; Disable writing `disabled`.
- Use: A pottery button (Product page“Add to bag”, Settlement Page“Pay”), Other with a profile or a text button.
- Not: Make the main button a capsule; Put a direct frame button on the sand picture (Not seen).

**Forms** `.field` Covered `.label` (Cognac `<span class="opt">Optional</span>`)+ Controls + `.hint`; `.input` `.textarea` `.select`; `.input-group` Link the input box to the button (Subscribe, Preferential code); `.check` `.radio` `.switch`; `.choice` Options Card (Distribution, Specifications); `.stepper` Qty.
- Use: Maximum of two; Error Writing `aria-invalid="true"`, Below `.hint.is-error` Tell me what to do.
- Not: Only with the word label; Set dozens of fields on one screen.

**Label and Status** `.tag` (Whole small capsule)+ `.tag-primary` `.tag-accent` `.tag-success` `.tag-warning` `.tag-danger` `.tag-outline` `.tag-solid` (Deep and honest, For“Limited”); `.badge`; `.dot`; `.progress`; `.rating` (Star).
- Use: Olive labels only give and nature, Hand-made words.
- Not: More than three tags on one card.

**Cards** `.card`; `.card-media` Put the product map (4:3, Sand, Put the card up); `.card-title` (Serif)`.card-meta` `.card-footer`; `.card-raised` References; `.card-quiet` By Asha Sand, No side.
- Use: The same product card is high, Price on the title right.
- Not: Each card is shadow.

**Tables** `.table-wrap > .table`: Headline word, Word Width, No background; Line height 56, Only crosslines; Amount plus `.num` Right. Orders, This is for bills, Goods can be brought 48px Small diagrams.

**Caption** `.alert` (Default Message Blue)+ `.alert-success` `.alert-warning` `.alert-danger`, No border, `.alert-title` + `.alert-text` + Optional `.alert-action`. For the whole article `.banner` (Deep down).
**Toast** `.toast`: Deep pylon capsules in the bottom, 2–3 Seconds disappear, With a text button.
- Use: Title says what happened, What’s next.
- Not: Reporting the errors that users have to deal with.

**Tab and Navigator** Top Bar `.navbar` (64 High, Shop name `.brand`, Links `.links`); `.tabs > .tab` Line down; `.segmented` Whole sand tank; Sidebar `.nav > .nav-item` (The current sand + Left 3px Toro Line); `.breadcrumb`; `.pagination` (Current page is rounded).

**Dialogs** `.modal-scrim > .modal`: 20 Radius, 32 Padding, Serif `.modal-title`; `.modal-body`, `.modal-footer` (Right, Main operation at the rightmost).
- Use: Just one thing, Buttons write the consequences (“To move”“Stayed”).
- Not: Put a long form in the window.

**Avatar** `.avatar` (Default 40, `.avatar-sm` 28, `.avatar-lg` 56), Circle, First word; `.avatar-primary` `.avatar-accent` And the default sand rotation; `.avatar-group` Stack.

**Empty** `.empty > .empty-art (Lines of small insights)+ .empty-title + .empty-text + Buttons`: A mild word, One to go.

## Dark

`data-theme="dark"`: Deep down, Lighter clay and olives, Components need to be changed. The product map remains the same (Not as dark as in pictures).

## Fit / Not suitable

- Fit: Devices, Home, Fancy, Tea, Coffee Beans, Handmade shop, Home, Life magazine.
- Not very suitable: Data Intense Background, Financial instruments, Child products.
