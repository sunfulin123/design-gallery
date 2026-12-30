# Sunny

A design system for children's learning apps and classroom tools (ages 5–10): sun yellow, sky blue and leaf green inside thick navy outlines, rounded type, big tap targets, and right/wrong feedback that never relies on color alone. Parent and teacher pages switch to a calmer "grown-up view".

Files include design tokens in `tokens.css`, component styles in `components.css` and a working example in `components.html`.

## Principles

1. **Look at where to know**. Everything can be“Drawing the real heart”: Caption Button, Whole tab, Circle pronunciation, Big key. Can not open message, No ink edge on block bottom. A child who can’t read can find the next step in shape and color.
2. **Big enough, Stable enough**. Minimal click area 48, Primary 60–76, At least between the fingers 12. One screen a main task: One topic, One“Checked”. Don’t let yourself run, Do not need to close the small.
3. **There are three errors**. Reply = Leaf green + And + “Yes”chars + Solid; Wrong answer = Coral Red + Forks + “Think again”+ Dotted. Remove the color (Weakness, Black and White Print)It’s clear, The screen can read the results.
4. **Only praise, Not scared**. No mistake is red, Not to star; Mascot“Clear”Only will“Think about”, No tears, no frowns. Reward for efforts and progress, Do not rank, No countdown, No charge.
5. **Adults are another rhythm**. Parents and teachers want“How to learn this week”: The same name is changed 1px Light Line, Small number, Stable Blue Main Button, Data is a bit.

## Colors

| Roles | Variables | Value | Where to use |
| --- | --- | --- | --- |
| Sun Yellow | `--sun` / `--color-primary` | `#FFC531` | Primary, Stars, Current level, Selecting capsules; Ink and Blue 8.9:1 |
| Sky Blue | `--sky` / `--color-accent` | `#4AA8FF` | Selected, Pronunciation, Progress, Info; Ink and Blue 5.6:1 |
| Leaf green | `--leaf` / `--color-success-fill` | `#4CC870` | Reply, Done, “Resume”; Ink and Blue 6.6:1 |
| Coral Red | `--coral` / `--color-danger-fill` | `#FF6F61` | Wrong answer, Exit, Corner; Ink and Blue 5.1:1 |
| Orange | `--orange` / `--color-warning-fill` | `#FF9A3C` | Retry, Time is near, Treasure Box; Ink and Blue 6.6:1 |
| Ink Blue | `--ink` / `--color-text` / `--color-outline` | `#1C2B4B` | Body, All rough edges, Words on Bright Blocks; Fairness 14:1, Yes bg 12.9:1 |
| Page · Light sky | `--color-bg` | `#EDF6FF` | Bottom Page |
| Surface | `--color-surface` | `#FFFFFF` | Cards, Options, Dialogs, Input |
| Subsurface | `--color-surface-2` | `#F3F9FF` | Keyboard Tray, Picture Box, No Bottom Available |
| Secondary | `--color-muted` | `#4A5B7C` | Notes, Time, Count; Yes bg 6.3:1, Fairness 6.8:1, Don’t turn it down again |
| Divider | `--color-line` | `#C9DDF0` | The false line in the card, Chart Grid, The bottom of the big blocks |
| Unusable lines | `--color-line-strong` | `#9DB2CC` | Unusable painting, Stars, Locked level, Red (No text) |
| Light of sun | `--color-primary-soft` / `-text` | `#FFF2C6` / `#835400` | Tip Bubble, Current item; chars 5.8:1 |
| Light sky | `--color-accent-soft` / `-text` | `#DCEEFF` / `#0E5BA8` | Select Bottom, Information note, Links; chars 5.8:1 |
| Yes | `--color-success-soft` / `--color-success` | `#DFF6E5` / `#166B33` | The answer option, Feedback bar; chars 5.8:1 |
| Wrong | `--color-danger-soft` / `--color-danger` | `#FFE4E0` / `#A72D25` | The wrong answer option, Error hint; chars 5.7:1 |
| Try again | `--color-warning-soft` / `--color-warning` | `#FFEBD3` / `#8F4A00` | Retry, Organisation; chars 5.7:1 |
| Mask | `--color-overlay` | 55% Ink Blue | Behind the window |

- **All the bright blue words, No white words**. The white word appears only on the bottom of the blue (Toast, Footer). There is only one rule, Contrast is 5:1 and up.
- State is“Light + Coloured Dark”, The depths are on the ground 4.5:1 and up.
- Subject Color Fixed: Mathematical Sky Blue, Language coral red, English green, Science Sun Yellow. Icon Block, Tags, The points and articles in the parent report are all according to this.
- Usage: bg 70% with white cards; The sun is yellow for only one main button and star; There are no more than three of the four bright colors.
- No gradient, No purple, No pure gray (`#888` Such). Stylistic sensation depends on high light and shadow inside, Not outside the stairs.
- No dark version: Children’s screen is mainly used during the day; Please set up in adult mode at night“Automatic rest in time”, Instead of keeping the interface dark.

## Type

- `--font-sans` / `--font-display`: Circle. Latin letters and numbers first SF Pro Rounded (`ui-rounded`), Title added Arial Rounded MT Bold Bottom; Chinese to Circle (Yuanti SC)Or apple / Black Body / MiSans. Do not quote network fonts.
- `--font-hanzi`: Italics (Kaiti SC / STKaiti / KaiTi). Only in the card, Font, Text——Compatible with the textbook, The child does not write the wrong painting. Spelling `<ruby>chars<rt>pīn</rt></ruby>`, `rt` Automatically convert to a circle, Sky Blue.
- Type scale (px, Child Mode): xs 14 · sm 16 · md 18 (Body)· lg 22 (Buttons)· xl 26 (Options, Feedback)· 2xl 32 (Title)· 3xl 40 · 4xl 56. Four at the most.
- Adults: xs 12 · sm 13 · md 15 · lg 17 · xl 20 · 2xl 24 · 3xl 30 · 4xl 40, Text to System Bold.
- Weight: Child Models 500, Notes 600, Subheading 700, Title and button 800; Adults 400 / 500 / 600 / 700.
- Line height: Title 1.15, Options and buttons 1.2–1.3, Body 1.55, Long 1.75.
- The numbers are wide (`.num` Or `font-variant-numeric: tabular-nums`): Title, Timer, Stars, The report is fit.
- The words in the title read to the child, Short sentences, No writing, Not to English short; No itinerary.

## Size, Stroke, Stereopathy

- Spacing 4 / 8 Multiplier: `--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 24 · `-6` 32 · `-7` 48 · `-8` 64. The side right 32, Phone 16.
- Click Area: `--tap-min` 48. Control High `--control-sm` 48 · `--control-md` 60 (Default)· `--control-lg` 76 (Start, Checked, Title Options). Check box in sight 32, But complete label Can be a bit.
- Radius: sm 12 (Icon Block)· md 18 (Input, Key)· lg 26 (Cards, Options, Feedback bar)· xl 36 (Dialogs, Bottom Panel)· full (Buttons, Tags, Count the capsule, Avatar).
- Stroke: `--stroke` 3px Ink Blue (Buttons, Cards, Options, Input, Key); `--stroke-sm` 2px (Tags, Options key, Small icon circle); Big blocks and panels 2px `--color-line` Asak. **Ink of things, Area with low lines. **
- Stereopathy: `--shade` Painting inside——A white high light, Bottom one 5px Shadow; When pressing `--shade-press` Turn up and drown 1px. Cards and floats have other soft sky blue projectors `--shadow-sm/md/lg`. Focus Halo `--ring` 5px Sky Blue.
- Motion: `--ease` Play softly, `--dur` 200ms; Pressed 100ms; Celebrate (Stars fall, Label turned)Maximum `--dur-party` 700ms. System opened“Reducing dynamic effects”and All 0.

## Components

**Text** `.display` `.h1` `.h2` `.h3` (Circle 800 / 700)`.body` `.lead` `.caption` `.overline` (Little sky blue)`.link` (3px Underline)`.num` (Square Numbers)`.hanzi` (Italics)

**Buttons** `.btn` (Sun Yellow, Primary)`.btn-go` (Leaf green: Resume, Right, Keep learning)`.btn-sky` (Sky Blue: Listen, View)`.btn-secondary` (White: Tip, Cancel, Minor)`.btn-danger` (Coral Red: Exit, Delete)`.btn-ghost` (Text); Size `.btn-sm` 48 · Default 60 · `.btn-lg` 76; `.btn-icon` Circle; `.btn-block` Full of. Disable writing `disabled` (Grass, Synchronising folder, No stereotypes), `.is-pressed` Draw down.
- Use: A Yellow Button, Put the child’s finger in the bottom; After the answer“Resume”Use green; Button Text 2–5 One word, Verb beginning (“Check the answer”“Listen again”).
- Not: Two yellow buttons; Do with red“Submit”; Buttons only put icons without writing `aria-label`; pcs“Exit”Do more than“Resume”L.

**Answer Options** `.options` (Two columns; `.options-1` One row, `.options-4` Four lines)`> .option`, Inside `.option-key` (A/B/1/2 Or to, Fork Icon)+ `.option-text`, Result Label `.option-flag`. See the chosen `.option-pic` (`.option-art` Illustrated, 4:3).
- Status: Selected `aria-pressed="true"` (Or `.is-selected`)→ Low sky + Sky is blue + Options Key Blue; `.is-correct` → Green bottom + Green Circle + And + “Yes”; `.is-wrong` → Red bottom + **Dotted Edge** + Forks + “Think again”; Rest `.is-dim` Lighten.
- Use: First selected, Again to“Checked”; Wrong answer“Retry”Opportunities, The second time you’re wrong, you publish the answer and say why.
- Not: Choose and judge the wrong (Child is troubled); Just color the borders; Long in the option (Over 12 A word to a line).

**Feedback bar** `.feedback` + `.feedback-correct` / `.feedback-wrong` (Dotted)/ `.feedback-retry`: Left `.feedback-icon`, Centre `.feedback-title` + `.feedback-text`, A button on the right. Up from the bottom of the screen, Covered“Checked”Location of buttons.

**Progress** `.progress > i` (`style="--value: 45%"`, 26 High, Take a high light; `.progress-sky` `-sun` `-coral`, `.progress-sm`); `.steps > i` (Topic one: `.is-done` Green, `.is-miss` Red Ribbon, `.is-now` Yellow); Classroom `.lessonbar` = Turn off the button + Progress + `.counter`; Count the capsule `.counter` (Stars, Love, Number of days).

**Map** Horizontal `.map`: Levels `.level` Use `style="--x: 22%; --y: 47%"` Places, Road is one `preserveAspectRatio="none"` of SVG (`.map-road`, Painting along `vector-effect="non-scaling-stroke"`); Vertical `.path`: Level `--dx` Left and right. `.level` To put `.level-node` (Round, Number or Icon)+ `.level-stars` + `.level-label`. Status `.is-done` (Green + Stars)`.is-current` (Big circle of yellow + Glossy + Dark Label)`.is-locked` (Dotted + Lock)`.is-chest` (Rounded Squares, Orange, Treasure Box).
- Use: Now it is clear next to it; The way to finish is yellow, It is not the gray point.
- Not: Screen over 8 Off; The lock is not reacting (To play a word“First to finish 4 Off”).

**Stars and Signs** `.stars > svg.star` (`<use href="#star">`; `.is-empty` Stars, Small is a false line); Settlement Page `.stars-lg` (The big one in the middle, Lift up); Insignia `.medal` (`style="--medal: var(--sky)"` Change colour)> `.medal-art` (Circle + Two flown SVG + `.medal-icon`)+ `.medal-name` + `.medal-meta`; Not received `.is-locked` (Ashes, Icon for Lock, Write what’s wrong).
- Use: Stars 0–3 pcs, The rules are in the clear, Not just adding; The badge rewards insistence and progress (Continuous 7 days, Read the end 10 Ben).
- Not: Ranking, With other children; Exchange of Star Contents.

**Roles and Bubbles** `.mascot` (`<svg viewBox="0 0 64 64"><use href="#sun-happy">`; Three faces: `sun-happy` Problem, `sun-cheer` Reply and completion, `sun-think` Wrong and empty; `.mascot-sm` 64 · Default 96 · `.mascot-lg` 140); `.speech` Role and `.bubble` Line up (`.speech-right` In turn, Give the kids their own answers); Bubbles `.bubble` (Ink, The tail is to the people who speak)`.bubble-sun` (Tip)`.bubble-think` (Dotted, Think about)`.bubble-top` (Tail up). The airbubble can be placed `.audio.audio-sm`.

**Timer** `.timer` (`style="--left: 60"`, Inside `svg.timer-ring` Fire `circle.track` `circle.left` (`pathLength="100"`)And two laps `circle.edge`, Centre `.timer-face`); `.is-low` Coral red and one“Come on”Tags, `.is-paused` Gray. Horizontal version `.timer-bar`.
- Use: Just“Compromise challenge”When such games are; Last 5 Seconds change color, No ticking.
- Not: Normal exercise timing; Time to make a direct mistake (Changed“Time to, Again? ”).

**Reading the button** `.audio` (Blue sky button, Default 72; `.audio-sm` 48 · `.audio-lg` 112); `.is-playing` Getting yellow and carry two waves of sound; `.audio-slow` Small shark, Read slowly. All the titles and cards that kids have to read, All next one.

**Cards** `.word-card`: `.word-pic` (Fig., Light)+ `.word` (Italics, Spelling `<ruby>`)Or `.word-en` (English Words)+ `.word-sub`; Top right corner `.audio.audio-sm`. Back `.word-card-back` (Sunlight: Examples, Writing by `<mark>` Marked Yellow). Font `.tianzige` (Coral Red Grid, `.is-trace` It’s red).

**Small Keyboard** `.keypad > .key` (3 × 4, Keys 76 × 64; `.key-del` Light Red Delete, `.key-ok` Green sheets are determined); Fill grids `.slots > .slot` (Not filling the false line, `.is-filled` Solid, `.is-active` Sky Blue Circle + Cursor); Calculator Line `.equation`.
- Use: Assuming, Empty, Count to your own keyboard, Do not pop the system keyboard.

**Forms** `.field` Covered `.label` (Cognac `<span class="opt">`)+ Controls + `.hint`; `.input` `.textarea` `.select` (60 High, 3px Ink, 18 Radius); `.input-wrap` Show icons in front; `.check` (The leaves are green)`.radio` (The sky is blue + Ink Point)`.switch` (Open is green, Round to the right); `.chip` Select a capsule (`aria-pressed="true"` To Yellow); `.avatar-pick` Choose the image.
- Use: The child can only fill, Avatar, Hobbies; Error Writing `aria-invalid="true"` (Fold Line), Below `.hint.is-error` One word to say how to change.
- Not: Let the child fill the real name, Birthday, School, Contact——All of these are placed in adult mode by adults; Only with the word label.

**Card and List** `.card` (Ink, 26 Radius, Soft Projection)+ `.card-header` `.card-title` `.card-meta` `.card-footer` (Line separates); Light card `.card-sun` `-sky` `-leaf` `-coral`; Course card `.card-band` (Top one `.band`, `style="--band: …"` Make the subject light and a picture); Icon Block `.icon-tile` (`--tile` Colours). List `.list > .list-item` (Full power, Icon Block + Title + Notes + Star or Arrow); Closed `.is-locked` (Dotted, Gray).

**Label and Status** `.tag` (2px Capsule): Solid `.tag-sun` `-sky` `-leaf` `-coral` (Subject, Visible state); Light `.tag-soft` `-success` `-warning` `-danger` `-muted` (Notes); Corner `.count`; Status point `.dot` + `.dot-sun` Wait.

**Tip** `.alert` (Light sky)+ `.alert-success` `.alert-warning` `.alert-danger` (Dotted): `.alert-icon` + `.alert-title` + `.alert-text` + Optional Buttons. Toast `.toast`: Blue capsules, `.toast-icon` (Green Tape, `.toast-star` Stars, `.toast-danger` Red), With a yellow one `.toast-action`, 2–3 Second to go.
- Use: Title says what happened, The text says the next step; What adults need help is to say“I need your help……”.
- Not: Reporting the errors to be dealt with; Scary words (“Failed”“Error code”).

**Nav** Tabs `.tabs > .tab` (Like a separate page of the workbook: Current item `aria-selected="true"` White, Up a yellow line, And below `.tab-panel` Together); Subsection Toggle `.segmented` (The main color capsule); Mobile navigation `.tabbar > .tabbar-item` (3–5 items, Current item `aria-current="page"` Icon cushioned yellow capsules); Grown-up mode topbar `.navbar` And sidebars `.nav > .nav-item` (`.nav-title` Groups); `.pagination`.

**Dialogs** `.modal-scrim > .modal`: 36 Radius, Centred, Center Text; `.modal-art` The sun or the stars that come from the top; `.modal-title` (A question or a celebration)`.modal-body`; `.modal-footer` The button is wide, Main operation on top; `.modal-close` Close the upper right corner. Choose the phone `.sheet` Bottom Panel.
- **Parents**: Get out of school, Change Settings, Anything about money, Play first `.modal` + `.gate-icon` + `.gate-question` (A child is not a topic, For example 7 × 8, Or“Please follow the order: 5, 2, 8”)+ `.gate-options` (4 Answer)+ One“A kid, Back to learning”. Random Question, Repeat a mistake.
- Not: In the parents’ door, adults must fill any personal information; Put the third button in the window; Open the window again.

**Avatar** `.avatar` (Default 56, `.avatar-sm` 40, `.avatar-lg` 80; Circular, `--avatar` Or `.avatar-sun` `-leaf` `-coral` `-orange` Change the color); `.avatar-group` Stack. Children with icons or nicknames, No photos.

**Empty** `.empty > .empty-art` (Think of the clear, Or a row of stars)+ `.empty-title` + `.empty-text` + Button. A child knows what he says and adds one place, No writing“No data”.

## Adults (Parents / Teacher)

Add to the outside `data-view="grown"`: Change the side 1px `#D3DDE9`, Radius 6 / 10 / 14 / 18, Controls 36 / 44 / 52, Body 15px System bold, Less Words, The main color for steady blue `#1D66C2` (White text 5.6:1), No shadow; Crayon Box Original Color (Stars, Subject Colour, Mascot)No change. The component name is the same.

Additional components:
- `.stat-card` Datacard: `.stat-label` (Small icon + Name)+ `.stat-value` (Big Number, Unit `<small>`)+ `.delta.up` / `.delta.down` (Arrow + Crucial change + “More than last week”).
- `.chart-week` Week of column: `style="--goal-n: 0.5"` Draw target dashes (`.goal` Write Target Value), One every day `.bar` (`style="--h: 64%"`, Inside `<i><b>32</b></i>` + `<span>2</span>`); `.is-met` The sky is blue, It is not blue, `.is-today` It is yellow band.
- `.meter` Progress line (`--value`, `--bar` Change the subject), `.legend` Legend, `.table` Class list (Number of `.num` Right, `.who` Avatar + Name, `tr.is-selected` Highlight).
- Use: First, make a conclusion (“More than last week 25 min, The most advanced math”), And again the numbers; Change of the child, Not like other kids.

## The documents written to the child

- Short: No more than one word 15 One word; One screen question.
- Something specific: “Right 5 Title! ”“The 10 are skilled”, Not to say empty“Great”.
- Wrong to say what you think: “Count first 5, Count back 4 pcs”, Not to say“Error”“Failed”.
- Ask for help to adults: “Sir, please turn the volume up”.

## Fit / Not suitable

- Fit: Childhood connections and primary school lesson knowledge, Assuming, English Illumination, Books, Class Reply, Class Small Tool, Parental Center and Teacher Background.
- Not very suitable: Higher education products (You’ll look naive), Efficiency tools for adults, Need a dark interface.
