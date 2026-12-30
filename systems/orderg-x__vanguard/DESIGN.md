# Vanguard

A tactical HUD design system for game clients and esports broadcasts: obsidian chassis, armored charcoal surfaces, 45-degree chamfered panels and electric-cyan focus discipline paired with crimson, tactical amber and pulse green combat semantics. Includes segmented vitals bars, skill cooldown slots, radar minimap, 5v5 match scoreboard, squad lobby cards, tournament bracket tree and a high-contrast studio light review theme.

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

From sample“Orbit”and“Wind”“Fire”“Wolf”“Light”The team is all for a fictional presentation.

## Core principles

1. **Single color neon discipline**: Lightning `#00D8F5` The only main focus color, For shielding, Selected, Main Operation and Home Identity; The remaining three colors appear strictly in the battle word, No mixed decoration.
2. **45° Geometry of an angle**: Passed `clip-path` Cut the horn (6px / 10px / 16px Third)and 1px Tactical line frame build hard-and-crypt military race background, Refusal of rounded angles.
3. **Small and broad numbers**: For headline use `italic` 800 Stretching `-0.02em` The speed of making sense; Blood, Cooling seconds, Scores to KDA All `tabular-nums`, Not to jump.
4. **High Contrast Zero Block**: All text and secondary information contrast to the bottom ≥ 5.5:1; Bottom Highlight button with deep stone text (Lightning bottom fittings `#06131A` By 10.9:1), Make sure the transmission is clear after the push flow is compressed.
5. **Two scenes are changed**: The dark war HUD Fits for dark light and big game; `data-theme="light"` The showroom is focused on strong light replay and data war reports.

## Color and contrast standards

Dark Wars HUD (Default `data-theme="dark"`), Contrast by WCAG 2.1 Actual:

| Roles | Variables | Hex | Contrast (Actual) | Use |
| --- | --- | --- | --- | --- |
| Sunday Stone | `--color-bg` | `#090B10` | Body 17.8:1 | Global Page Background |
| Armored coal | `--color-surface` | `#121722` | Body 16.2:1 | HUD Cards, Performance Panel |
| Highlight Panel | `--color-surface-2` | `#1A2232` | Body 14.4:1, Minor ash 6.4:1 | Header, Key Slot, Activate the |
| Tactical Line Frame | `--color-line` | `#2B364C` | Decorative Separation | 1px Panel Borders, Table Split |
| Lord is | `--color-text` | `#F0F4FA` | Yes bg 17.8:1 | Title, Value, Body |
| Secondary Ash | `--color-muted` | `#96A5BE` | Yes bg 7.9:1, Yes surface 7.2:1 | Tags, Company, Supporting notes |
| Lightning | `--color-primary` | `#00D8F5` | Yes bg 11.4:1; Match `#06131A` 10.9:1 | Focus, Shields, Primary, My own |
| Red | `--color-danger` | `#FF3B5C` | Yes bg 5.7:1; Deep word `#FF6B84` 5.8:1 | Enemy, Low blood critical, Deaths |
| Tactical Amber | `--color-warning` | `#FFB020` | Yes bg 10.8:1; Match `#171002` 10.3:1 | Fill, Great Tape, MVP |
| Pulse green | `--color-success` | `#22E58A` | Yes bg 11.9:1; Match `#04170E` 11.2:1 | Teammate, Gain, Match Ready |

The showroom colored theme (`data-theme="light"`): Base `#EDF1F7`, Panel `#F8FAFD`, Body `#0B101A` (16.8:1), Secondary Ash `#47556B` (6.7:1); Main color is deep `#00768C` (White text 5.3:1), Red `#C81E3E` (White text 5.7:1), Amber `#B45309` (White text 5.0:1), Pulse green `#0E7A4B` (White text 5.4:1).

## Font and Toggle Spacing

- **Display**: `--font-display`, `font-style: italic`, `font-weight: 800`, `letter-spacing: -0.02em`.
- **Interface Body**: `--font-sans`, 14px Started, Line height 1.6.
- **Results and numbers**: `--font-mono` Cooperation `font-variant-numeric: tabular-nums`.
- **Cut the stairs**: `--cut-sm: 6px` (Insignia, Key, Skills Slot), `--cut-md: 10px` (HUD Cards, Small card), `--cut-lg: 16px` (Main Window, Diagonal packagings).
- **Spacing ladder**: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 88px.

## The listing component

- **Part Life / Shields / Energy bar** `.vitals` / `.vital-track`: The trail is covered in a moment, Fill width strictly based on mathematical percentage (As 168/200 = 84%).
- **Cold and Keyboard Skills** `.skill-grid > .skill-slot`: Top Keyboard `Q / E / C / X`, Support SVG Circular cooling progress and ultimate technique are ready Amber lighting `.is-ult-ready`.
- **Tactical small map radar box** `.radar-frame`: Deep Slot Window Embed SVG Cover terrain, Sector Scan, Friends 5 Blue dots, Detection 3 Red and A / B Target point.
- **5v5 Post-game performance statistics** `.scoreboard`: Double split + Normal Data Columns (Killed / Deaths / Help / Rating), The shooting in the squad is the exact same as the killing in the opponent.
- **Matching lobby team cards** `.lobby-card`: 3 Team members are ready + The Cut Point Sign + Main Match Action Button.
- **4 The Tree Race** `.bracket-wrap` / `.bracket-svg`: Half-finals 2 Period SVG Connect to the final, The score and promotion are bright.

## Applied scene

- Fit: Fight. Shoot/Tactical Game Client HUD, Electrical Contest Live Packaging and After Contest Data, Army Recovery Tools, Game Matching Hall and Tops.
- Not very suitable: Lightly Read Application, Long-Win Blog or Soft Life Consumer Interface.

## In English

Vanguard is a tactical HUD design system built for competitive game clients and esports broadcast overlays. It pairs an obsidian chassis (`#090B10`) and armored charcoal panels (`#121722`) with 45-degree chamfered geometry and a strict single-accent electric cyan (`#00D8F5`, 10.9:1 against `#06131A` ink). Combat semantics use crimson (`#FF3B5C`), tactical amber (`#FFB020`), and pulse green (`#22E58A`). Italic 800-weight display headings create kinetic tension while tabular numerals keep vitals, cooldowns, and KDA tables rock-steady. A studio light theme (`data-theme="light"`) adapts the same tokens for high-contrast broadcast review desks.
