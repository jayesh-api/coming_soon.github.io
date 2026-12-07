# DevYantra — Design System

> The visual source of truth for the DevYantra website: a community that hosts hackathons and events and brings **developers, students and event companies** together.
>
> Everything here is derived from the four brand assets: the logo lockup, the icon (transparent and cream versions) and the launch post. Values marked **sampled** were read straight from those files. Values marked **derived** are additions made to extend the system (accessible text colours, extra tints, component specs). **Proposal** marks a design decision to confirm.
>
> **Part 2 (sections 17–21)** adds illustrated elements: characters and stickers, layered backgrounds, computer and community elements, and UI patterns. Preview: `elements-preview.png`.

---

## 0. Quick rules (read this first)

If you only remember twelve things, remember these.

1. **Canvas is cream `#FFF9ED`. Text is ink `#14123A`.** Secondary text is purple `#5B4B8A`.
2. **Four accent colours only:** pink `#FF5A87`, yellow `#FFC53D`, blue `#4D8DFF`, green `#3FDC96`. Use them for shapes, fills and highlights, not for body text.
3. **Ink text sits on every accent fill.** Never white text on pink or blue (it fails contrast).
4. **Flat and bold.** No gradients. No blurred drop shadows. The only shadow is a hard offset block.
5. **Round everything.** Radius grows with the size of the element. Buttons and tags are full pills.
6. **Poppins for all text, Fredoka for small playful labels.** Sentence case always. Never ALL CAPS.
7. **Decorate with the kit:** four core shapes, squiggles, dots, gears. Let shapes bleed off the edges of the page.
8. **One highlight treatment per heading** (yellow chip, green pill, pink word). It is the brand's signature, so keep it rare.
9. **Left-align text.** Be generous with whitespace. Asymmetric layouts beat centred stacks.
10. **Voice is direct and warm.** "No fluff. Just pure execution."
11. **Characters are the four logo shapes with tiny ink faces.** Moods map to dev life: shipped, bug, conflict, compiling.
12. **Stickers get a white die-cut outline and a hard mist offset.** Tilt them, but never tilt text blocks, forms or nav.

---

## 1. Brand at a glance

| | |
|---|---|
| **Name** | DevYantra. *Dev* (developer) + *Yantra* (Sanskrit/Hindi for machine or instrument) |
| **Tagline** | Build together, ship together. |
| **What it is** | A community that hosts hackathons and events, and connects developers, students and event companies |
| **Audiences** | Developers and students on the version 1 website. Event companies and sponsors come in a later phase (section 10.3) |
| **Personality** | Playful, energetic, builder-first, unpretentious. Serious about shipping, never stuffy |

### The big idea: noise becomes machine

The launch post tells a story: *"Every great idea starts as noise in someone's head. It takes the right machine to turn that noise into reality."* The visual system follows it.

| Stage | Visual language | Meaning |
|---|---|---|
| **Noise** | Squiggles, zigzags, confetti dots | Raw ideas, chaos, energy |
| **Machine** | Interlocking gears | The community and process that organises the chaos |
| **Reality** | Solid shapes: circle, squircle, quarter-circle, triangle | Things shipped. Building blocks that fit together |

The four shapes in the logo are building blocks. Pages should feel **assembled from a kit**: shapes stacked, overlapped and clustered, never random clip-art.

---

## 2. Brand assets

| File | Size | Background | Use for |
|---|---|---|---|
| `DevYantra-icon-transparent.png` | 4096 × 4096 | Transparent | Favicon source, avatars, on-page icon on any surface |
| `DevYantra-icon-cream.png` | 4096 × 4096 | `#FEF8EC` | Social profile photos, app icon, link-preview fallback |
| Logo lockup (WhatsApp image) | 960 × 540 | `#FFF9ED` | Reference for the lockup (icon, wordmark, tagline) |
| `DevYantra-launch-post-v5.png` | 2160 × 2700 (4:5) | `#FFF9ED` | Reference composition for marketing and hero layout |

> **Note:** the cream icon background (`#FEF8EC`) is one step off the page cream (`#FFF9ED`). On the website, use the **transparent** icon so there is no visible box.

### Icon anatomy

A 2 × 2 grid of four shapes with small gaps and softly rounded corners:

```
+-----------------+-----------------+
|  PINK           |  YELLOW         |
|  circle         |  quarter-circle |
|  #FF5A87        |  #FFC53D        |
|                 |  (curve faces   |
|                 |   top-right)    |
+-----------------+-----------------+
|  BLUE           |  GREEN          |
|  squircle       |  triangle       |
|  #4D8DFF        |  (apex up)      |
|                 |  #3FDC96        |
+-----------------+-----------------+
```

### Lockup

- Horizontal: icon on the left, wordmark "DevYantra" on the right in heavy rounded type, ink `#14123A`.
- Tagline "Build together, ship together." sits below the wordmark in purple `#5B4B8A`, letter-spaced, starting under the icon's right edge.
- The wordmark is **artwork**. Always use the exported file. Never retype it.

### Usage rules (proposal)

| Rule | Value |
|---|---|
| Clear space | At least half the icon's width on every side |
| Minimum size | Icon 24 px. Lockup 120 px wide. Hide the tagline below about 200 px lockup width |
| On cream or light tints | Standard lockup |
| On ink `#14123A` | Needs a **reversed (cream) wordmark**. See section 22 |
| On photos | Place on a cream or ink plate. Never directly on a busy image |

**Don't:** recolour the shapes, rearrange or rotate the icon, add outlines or shadows, stretch, place the cream-background icon on non-cream surfaces, or recreate the wordmark with a font.

---

## 3. Colour

### 3.1 Core palette

| Token | Hex | Role | Source |
|---|---|---|---|
| `--ink` | `#14123A` | Text, buttons, dark sections, wordmark | sampled |
| `--cream` | `#FFF9ED` | Page background, text on ink | sampled |
| `--purple` | `#5B4B8A` | Secondary text, taglines, lede paragraphs | sampled |
| `--pink` | `#FF5A87` | Brand accent: shapes, key word, highlights | sampled |
| `--yellow` | `#FFC53D` | Brand accent: highlight chip, button shadow, shapes | sampled |
| `--blue` | `#4D8DFF` | Brand accent: shapes, focus ring | sampled |
| `--green` | `#3FDC96` | Brand accent: "live" pill, success, shapes | sampled |

### 3.2 Tints and neutrals

| Token | Hex | Used for | Source |
|---|---|---|---|
| `--yellow-soft` | `#FFEDC6` | Large background circles, warm card fill | sampled |
| `--blue-soft` | `#CFE0FF` | Statement chip, info fill, cool card fill | sampled |
| `--mist` | `#E3E8F0` | Neutral shapes, dividers, disabled fills | sampled |
| `--pink-soft` | `#FFD9E3` | Error and attention fill, tag fill | derived |
| `--green-soft` | `#CBF5E0` | Success fill, tag fill | derived |
| `--white` | `#FFFFFF` | Form fields and cards that need to lift off cream | derived |

### 3.3 Text-safe accent inks (derived)

The brand accents are too light to use as small text on cream. Use these when an accent colour must carry text.

| Token | Hex | Contrast on cream | Use |
|---|---|---|---|
| `--pink-ink` | `#C23A64` | 4.90 : 1 | Small pink text, error text, links |
| `--pink-display` | `#EE4A7A` | 3.40 : 1 | **Large** (32 px and up) bold accent words on cream only |
| `--blue-ink` | `#2A66DB` | 4.98 : 1 | Links and small blue text |
| `--green-ink` | `#177A4D` | 5.10 : 1 | Success text |
| `--yellow-ink` | `#8A6100` | 5.28 : 1 | Rare: warning text on cream |

> The launch post sets the pink word "noise" in brand pink `#FF5A87` on cream, which measures 2.83 : 1. That is fine for a poster but under the 3 : 1 minimum for large text on the web. On the website use `--pink-display`, or put brand pink on an ink section where it reaches 6.0 : 1.

### 3.4 Contrast reference (computed, WCAG 2.x)

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| Ink | Cream | 17.0 | AAA, all text |
| Purple | Cream | 7.1 | AAA, all text |
| Ink | Yellow | 11.3 | AAA |
| Ink | Green | 10.1 | AAA |
| Ink | Pink | 6.0 | AA, all text |
| Ink | Blue | 5.6 | AA, all text |
| Ink | Blue-soft | 13.4 | AAA |
| Purple | Blue-soft | 5.6 | AA |
| Cream | Ink | 17.0 | AAA |
| Pink / Yellow / Green on Ink | | 6.0 / 11.3 / 10.1 | Good for text on dark sections |
| **White** | **Pink** | **3.0** | **Fail for body text. Don't** |
| **White** | **Blue** | **3.2** | **Fail for body text. Don't** |
| Pink on cream | | 2.8 | Fail. Shapes only |
| Blue on cream | | 3.1 | Large text only. Use `--blue-ink` for small |

### 3.5 Proportions and pairing

- Roughly **70 % cream and tints, 15 % ink, 15 % accents** by area on a typical page.
- Accent colours live in **shapes, fills, chips and one highlighted phrase**. Body copy stays ink or purple.
- Alternate section backgrounds: cream, then a soft tint (`--yellow-soft`, `--blue-soft`), then an **ink section** about once per page for drama.
- Use at most **two accent fills per card**. Let the page-level decoration carry all four colours together.

### 3.6 Semantic colours

The brand has no red. Never signal an error by colour alone.

| State | Treatment |
|---|---|
| Success | `--green-soft` fill, ink text, `--green-ink` check icon |
| Info | `--blue-soft` fill, ink text, `--blue-ink` icon |
| Warning | `--yellow-soft` fill, ink text, `--yellow-ink` icon |
| Error | `--pink-soft` fill, ink text, 2 px `--pink-ink` border, alert icon, **plain-language message** |
| Live now | `--green` pill, ink text (the brand's "live." moment) |

---

## 4. Typography

### 4.1 Typefaces

| Role | Font | Weights | Notes |
|---|---|---|---|
| **Headings and body** | **Poppins** | 400, 500, 600, 700, 800 | The launch post is set in Poppins: ExtraBold and Bold headlines with tight tracking, Regular body. Poppins also ships a Devanagari subset, so Hindi and Marathi content stays on-brand |
| **Soft accent** | **Fredoka** | 500, 600 | Tagline, captions, small playful labels. Nearest Google Font to the wordmark's rounded letterforms |

> Typefaces were **identified by eye** from the assets. Confirm with the brand owner, and get the wordmark font name if it exists.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

```css
--font-body: 'Poppins', 'Segoe UI', system-ui, -apple-system, sans-serif;
--font-soft: 'Fredoka', 'Nunito', ui-rounded, system-ui, sans-serif;
```

### 4.2 Type scale

| Token | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| `display` | `clamp(2.75rem, 1.6rem + 5vw, 5.5rem)` | 800 | 1.05 | -0.025em | Home hero only |
| `h1` | `clamp(2.25rem, 1.4rem + 3.6vw, 4rem)` | 800 | 1.1 | -0.02em | Page titles |
| `h2` | `clamp(1.875rem, 1.3rem + 2.4vw, 3rem)` | 700 | 1.15 | -0.015em | Section titles |
| `h3` | `clamp(1.375rem, 1.1rem + 1vw, 1.75rem)` | 700 | 1.25 | -0.01em | Card titles |
| `h4` | `1.125rem` | 600 | 1.35 | 0 | Sub-heads |
| `body-lg` | `1.25rem` | 400 | 1.6 | 0 | Lede paragraph, in **purple** |
| `body` | `1rem` | 400 | 1.65 | 0 | Default text, in ink |
| `small` | `0.875rem` | 400 / 500 | 1.5 | 0 | Meta, helper text |
| `label` | `0.875rem` | Fredoka 600 | 1.3 | +0.08em | Tagline, captions. Letter-spaced, **sentence case** |
| `button` | `1rem` | 600 | 1 | 0 | Buttons |

### 4.3 Typography rules

- **Sentence case everywhere.** No ALL CAPS, including labels and buttons. The brand's own tagline is letter-spaced, not capitalised.
- Headlines are heavy and tight. Body is light and open. The contrast between them *is* the hierarchy.
- Line length: **45–70 characters** for body copy (`max-width: 62ch`). Ledes can be a little shorter.
- Headlines: three lines at most on mobile. Break lines by meaning, not just width (`text-wrap: balance`).
- Ink for headings and body. Purple for ledes, captions and secondary text.
- Don't add small decorative labels above every heading. Add one only when it carries information, such as an event date or a category.

---

## 5. Layout and spacing

### 5.1 Spacing scale (4 px base)

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`

```css
--space-1: 4px;   --space-2: 8px;   --space-3: 12px;  --space-4: 16px;
--space-6: 24px;  --space-8: 32px;  --space-12: 48px; --space-16: 64px;
--space-24: 96px; --space-32: 128px;
```

### 5.2 Grid

| Property | Value |
|---|---|
| Container | `max-width: 1200px`, wide variant `1280px` |
| Columns | 4 (mobile), 8 (tablet), 12 (desktop) |
| Gutter | 16 px mobile, 24 px tablet and up |
| Page margin | 20 px mobile, 40 px tablet, 64 px desktop |
| Breakpoints | `480`, `768`, `1024`, `1280` |
| Section padding | 64 px mobile, 96–128 px desktop |

### 5.3 Alignment and composition

- **Left-align** headings and body, as in the launch post. Centre only short CTA bands or a single stat.
- Prefer **asymmetric two-zone layouts**: copy on the left (about 7 columns), a **shape cluster** on the right (about 5 columns), as on the launch post.
- Shapes **bleed off the viewport edge**. In the poster the pink circle is cropped by the right edge and a pastel circle by the top-right and bottom-left corners. Crop them. Don't float them inside the margins.
- Keep large pastel circles **behind** content and well clear of body text.

### 5.4 Hero wireframe (derived from the launch post)

```
+------------------------------------------------------------------+
| [DevYantra lockup]        Events  Hackathons  Community  [ Join ]|
|                                                  ~~~   .    o    |
|  Headline (display, ink, left)                  /\    ( PINK    |
|  with ONE highlighted word                     /__\    ( circle  |
|                                                [BLUE]   cropped  |
|  Lede in purple, max 52ch                      squircle   by edge|
|                                                 (YELLOW           |
|  [ Join the community ]   See upcoming events   quarter)          |
|                                                                   |
|  o o o o   (four-dot row)                        gear gear gear   |
+------------------------------------------------------------------+
```

On mobile, stack: lockup, headline, lede, CTAs, then a smaller shape cluster that bleeds off the right edge.

---

## 6. Shape language, borders and elevation

### 6.1 Radius (scales with size)

| Token | Value | Used for |
|---|---|---|
| `--radius-sm` | 8 px | Small chips inside cards |
| `--radius-md` | 14 px | Inputs, small tiles |
| `--radius-lg` | 24 px | Cards, images |
| `--radius-xl` | 32 px | Large containers, modals, feature panels |
| `--radius-pill` | 999 px | Buttons, tags, status pills, highlight pill |
| Squircle | `28%` | Icon tiles and date badges (matches the blue icon shape) |

Never use one radius for everything. The hierarchy is part of the look.

### 6.2 Borders

- **Default: none.** Surfaces are flat colour fills.
- Inputs and secondary buttons: `2px solid var(--ink)`.
- Dividers: the **four-dot row** or a `--mist` line. Avoid heavy rules.

### 6.3 Elevation: hard offset only

The launch post's URL button has a **solid yellow block offset behind a navy pill**. That is the only shadow in the system.

```css
--shadow-pop:      6px 6px 0 0 var(--yellow);   /* primary button, rest */
--shadow-pop-lg:   8px 8px 0 0 var(--yellow);   /* hover */
--shadow-pop-down: 2px 2px 0 0 var(--yellow);   /* pressed */
--shadow-card:     6px 6px 0 0 var(--ink);      /* card hover */
```

**No `blur`-based shadows. No gradients.**

---

## 7. Decorative element kit

All decoration is `aria-hidden="true"`, uses only brand colours and is pointer-transparent. Build it as inline SVG or CSS shapes.

| Element | Description | Colours | Placement |
|---|---|---|---|
| **Circle** | Perfect circle | Pink, yellow-soft, mist | Hero, section corners (cropped by the edge) |
| **Squircle** | Rounded square (`border-radius: 28%`). Tilt 10–15° when floating | Blue, pink | Hero cluster, icon tiles, date badges |
| **Quarter-circle** | Flat left and bottom edges, curve faces top-right. Small rounding on the corners | Yellow | Hero cluster, corners |
| **Triangle** | Apex up, **rounded corners**. Tilt up to about 15° | Green, pink (small) | Hero cluster, confetti |
| **Squiggle** | Wavy line, 6–8 px stroke, round caps | Pink, blue | Around the hero, near headlines. Means "noise" |
| **Zigzag** | Sharp-angled line, round caps | Green | Same as squiggle |
| **Confetti** | Small dots (8–16 px), tiny triangle and squircle | All four | Scattered near squiggles. Keep sparse |
| **Gears** | Thick ring gears. Cluster of 2–3 in different sizes, overlapping | Pink, blue, green, yellow | Bottom corners, "how it works", footer. Means "machine" |
| **Four-dot row** | Four 14 px dots in order: pink, yellow, blue, green | Brand four | Section dividers, footer, mobile nav |
| **Soft blob** | Very large circle in a pastel | Yellow-soft, mist | Behind hero and section corners |

### Snippets

**Quarter-circle and squircle (CSS):**
```css
.shape-quarter  { width: 120px; height: 120px; background: var(--yellow); border-radius: 6px 100% 6px 6px; }
.shape-squircle { width: 120px; height: 120px; background: var(--blue);   border-radius: 28%; }
.shape-circle   { width: 120px; height: 120px; background: var(--pink);   border-radius: 50%; }
```

**Triangle with rounded corners (SVG):**
```html
<svg viewBox="0 0 100 100" aria-hidden="true">
  <polygon points="50,12 92,88 8,88" fill="#3FDC96" stroke="#3FDC96" stroke-width="10" stroke-linejoin="round"/>
</svg>
```

**Squiggle (SVG):**
```html
<svg viewBox="0 0 100 40" fill="none" aria-hidden="true">
  <path d="M6 24 Q 20 -2 34 24 T 62 24 T 90 24" stroke="#FF5A87" stroke-width="7" stroke-linecap="round"/>
</svg>
```

**Gear (SVG, 12 teeth, set `color` to the gear colour):**
```html
<svg viewBox="0 0 100 100" fill="none" aria-hidden="true" style="color:#FF5A87">
  <circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="12"/>
  <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="10" stroke-dasharray="8.4 12.54"/>
</svg>
```

**Four-dot row:**
```html
<div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
```
```css
.dots { display: flex; gap: 14px; }
.dots i { width: 14px; height: 14px; border-radius: 50%; }
.dots i:nth-child(1) { background: var(--pink); }
.dots i:nth-child(2) { background: var(--yellow); }
.dots i:nth-child(3) { background: var(--blue); }
.dots i:nth-child(4) { background: var(--green); }
```

### Audience shapes (proposal)

Each audience can own one shape as a recurring motif in illustrations and section headers. Never use these to carry meaning on their own, and always pair them with a text label.

| Audience | Shape | Reasoning |
|---|---|---|
| Developers | Blue squircle | Solid building block |
| Students | Green triangle | Pointing up, growth |
| Companies and sponsors *(deferred, section 10.3)* | Yellow quarter-circle | A piece that completes the whole |
| Everyone (community) | Pink circle | The heart of it |

> Characters, backgrounds, computer elements and community elements are in sections 17–21.

---

## 8. Signature text treatments

Taken directly from the launch post. Use **one per heading** and at most two per section, or they stop being special.

| Treatment | Look | Example from the brand |
|---|---|---|
| **Pink word** | One word in pink inside an ink headline | "starts as **noise** in someone's head" |
| **Yellow chip** | Yellow rounded rectangle behind a word, tilted about −1°, ink bold text | "the right **machine** to turn…" |
| **Green pill** | Green full-pill behind the closing word, tilted about −2° | "DevYantra is **live.**" |
| **Sky statement chip** | `--blue-soft` rounded rectangle behind a short punchy line, ink bold | "No fluff. Just pure execution." |

```css
.hl           { display: inline-block; color: var(--ink); font-weight: 700; }
.hl--yellow   { background: var(--yellow);    padding: .02em .28em; border-radius: .28em; transform: rotate(-1deg); }
.hl--pill     { background: var(--green);     padding: .02em .4em;  border-radius: 999px; transform: rotate(-2deg); }
.hl--sky      { background: var(--blue-soft); padding: .35em .7em;  border-radius: .5em; }
.accent-pink  { color: var(--pink-display); }           /* large text on cream */
.on-ink .accent-pink { color: var(--pink); }            /* on ink sections */
```

Keep chip text short (one to three words). Tilt never exceeds 2°.

---

## 9. Components

### 9.1 Buttons

| Variant | Spec |
|---|---|
| **Primary** | Ink fill, cream text, pill, **yellow offset shadow** (`--shadow-pop`) |
| **Secondary** | Cream fill, 2 px ink border, ink text, pill. Hover fills `--yellow-soft` |
| **Link** | Ink text, 3 px yellow underline. Hover turns the underline pink |
| **On ink** | Cream fill and ink text, with a pink offset shadow |

```css
.btn { display:inline-flex; align-items:center; justify-content:center; gap:.5rem;
       min-height:48px; padding:0 1.75rem; border-radius:999px;
       font:600 1rem/1 var(--font-body); cursor:pointer;
       transition: transform .15s var(--ease-pop), box-shadow .15s var(--ease-pop), background-color .15s; }
.btn--primary        { background:var(--ink); color:var(--cream); box-shadow:var(--shadow-pop); }
.btn--primary:hover  { transform:translate(-2px,-2px); box-shadow:var(--shadow-pop-lg); }
.btn--primary:active { transform:translate(4px,4px);   box-shadow:var(--shadow-pop-down); }
.btn--secondary      { background:var(--cream); color:var(--ink); border:2px solid var(--ink); }
.btn--secondary:hover{ background:var(--yellow-soft); }
```

Sizes: small 40 px, default 48 px, large 56 px. Never below 44 px on touch.

Button labels say what happens: "Join the community", "Register for the hackathon", "Add to calendar". Avoid "Submit" and "Click here".

### 9.2 Focus (all interactive elements)

```css
:focus-visible { outline: 3px solid var(--blue); outline-offset: 3px; border-radius: inherit; }
.on-ink :focus-visible { outline-color: var(--yellow); }
```

### 9.3 Navigation

- Sticky, cream background, no blur. A 2 px `--mist` bottom line appears after scrolling.
- Left: lockup. Right: Events & hackathons, Community, About, then the primary button **Join the community**.
- Links: Poppins 500, 16 px. Active link has a 3 px yellow underline.
- **Mobile:** hamburger opens a full-height cream sheet with large Poppins 700 links, the primary button, and the four-dot row at the bottom.

### 9.4 Cards

Cards are flat fills with a `--radius-lg` (24 px) corner. No border, no blur shadow. Hover lifts with the hard offset shadow.

```css
.card { background: var(--white); border-radius: var(--radius-lg); padding: var(--space-6);
        transition: transform .15s var(--ease-pop), box-shadow .15s var(--ease-pop); }
.card:hover { transform: translate(-3px,-3px); box-shadow: var(--shadow-card); }
```

| Card | Contents |
|---|---|
| **Event card** | Shape-built cover (no stock photo needed), squircle date badge (yellow, ink text, e.g. "14 Dec"), title (h3), format (In person, Online, Hybrid), location, tags, and a **See details** toggle that opens the inline detail panel (section 10.2). The whole card is one button with `aria-expanded` |
| **Hackathon card** | Larger (spans two columns on desktop). Theme, duration, prize pool, team size, status pill, **See details** toggle. Registration lives inside the detail panel |
| **Member or speaker card** | Circle avatar with a 4 px accent ring, name, role, link icons |
| **Audience card** | Tinted fill (`--blue-soft`, `--green-soft`, `--yellow-soft`), the audience shape, short heading, one-line promise, link. Two on the home page for version 1 (developers, students) |
| **Testimonial** | `--blue-soft` panel, quote in ink Poppins 500, name in purple |
| **Stat** | Big number in Poppins 800 on a shape, short label. Use sparingly and only with real numbers |

Never chop a page into identical cards. Vary size, fill and radius by importance.

### 9.5 Tags and status pills

Pill, 28 px high, Poppins 600 at 13 px, ink text, never white.

| Status | Fill | Label |
|---|---|---|
| Live | `--green` | Live now |
| Open | `--blue-soft` | Registration open |
| Upcoming | `--yellow-soft` | Starts 14 Dec |
| Ended | `--mist` | Ended |
| Topic or category tag | `--pink-soft`, `--green-soft` or `--blue-soft` | e.g. AI, Web, Mobile, Open source |

Status is always a **text label**, never colour alone.

### 9.6 Forms

- Label above the field, Poppins 600 at 14 px, sentence case.
- Input: 52 px high, white fill, `2px solid var(--ink)`, `--radius-md`, 16 px text (prevents iOS zoom).
- Placeholder in purple at about 70 % opacity. Helper text in purple at 14 px.
- Focus: the global blue focus ring.
- Error: `--pink-soft` fill, 2 px `--pink-ink` border, alert icon, message that says **what is wrong and how to fix it**.
- Checkbox and radio: ink border, filled yellow when checked with an ink check mark.
- Key forms: *Join the community*, *Register* (inline in the event or hackathon detail panel, section 10.2), *Notify me / newsletter*.

### 9.7 Filters and tabs (Events & hackathons page)

Pill toggles. Unselected: cream with a 2 px ink border. Selected: ink fill with cream text. The bar is sticky under the nav. Show the result count in text ("9 items").

### 9.8 Schedule and timeline (inside the detail panel)

A real sequence, so numbering is appropriate. Vertical line in `--mist` with nodes cycling through the four brand colours. Each node shows time (with timezone), title and one-line description.

### 9.9 Modals and toasts

- Modal: `--radius-xl`, cream fill, ink scrim at 60 %, close button top-right, focus trapped.
- Toast: pill-ish `--radius-lg`, ink fill and cream text, a short past-tense message that mirrors the action ("Registered", "Saved").

### 9.10 Footer

Ink background with cream text. Reversed lockup, tagline, link columns (Events & hackathons, Community, About), newsletter field, social links, and the four-dot row. A cluster of gears bleeds off the bottom-right corner.

---

## 10. Website structure

Version 1 is deliberately small: **five pages**. Events and hackathons share **one page** that holds every detail, so nobody has to click through to separate pages. Partners and collaborations are **deferred** (section 10.3).

| Page | Route | Purpose | Key sections |
|---|---|---|---|
| **Home** | `/` | Explain what DevYantra is and get people to an event | Hero, two audience cards (developers, students), what's on now (next three items), hackathon spotlight (ink section), community showcase, voices, join CTA |
| **Events & hackathons** | `/events` | Browse, read everything and register, all in one place | Filter bar, live now, upcoming, past, notify me. See 10.1 and 10.2 |
| **Community** | `/community` | Show the people and what they built | Members, projects showcase ("Shipped"), join |
| **About** | `/about` | Story | Name meaning, mission, team, the noise-to-machine story |
| **Join** | `/join` | Single conversion page | Short form, what happens next |

**Navigation:** lockup, Events & hackathons, Community, About, then the primary button **Join the community**.

### 10.1 Events & hackathons page (one page)

Three zones in a fixed order: **Live now**, **Upcoming**, **Past**. Hackathons and events sit in the **same list**, sorted by date, and are told apart by a type pill and card size (a hackathon card spans two columns on desktop).

```
+----------------------------------------------------------------+
| [lockup]      Events & hackathons  Community  About  [ Join ]  |
+----------------------------------------------------------------+
|  Events & hackathons (h1)                      ~~   o   shapes  |
|  One-line lede in purple                                        |
|                                                                 |
|  [All] [Hackathons] [Events] [Online] [In person]    9 items    |  <- sticky filter bar
+----------------------------------------------------------------+
|  Live now   (green pill, only shown when something is live)     |
|  +-----------------------------------------------------------+  |
|  | Big card, already expanded: schedule, join link, details  |  |
|  +-----------------------------------------------------------+  |
|                                                                 |
|  Upcoming                                                       |
|  +---------------------------+ +-------------+ +-------------+  |
|  | Hackathon card (2 cols)   | | Event card  | | Event card  |  |
|  +---------------------------+ +-------------+ +-------------+  |
|  +-----------------------------------------------------------+  |
|  | DETAIL PANEL opens under the row of the clicked card      |  |
|  | cover | about | schedule | prizes | rules | faq | register |  |
|  +-----------------------------------------------------------+  |
|                                                                 |
|  Past   compact rows: title, date, recap, "Shipped" count       |
|  Notify me band: email field + button                           |
+----------------------------------------------------------------+
| footer                                                          |
+----------------------------------------------------------------+
```

| Zone | Shows | Notes |
|---|---|---|
| **Header and filter bar** | H1, lede, filter pills, result count | Bar is sticky under the nav. Filters: All, Hackathons, Events, Online, In person. Show the count in text ("9 items") |
| **Live now** | Anything running right now | Hidden when nothing is live. Its card opens **already expanded**. Uses the green "Live now" pill and the `signal` element (section 19) |
| **Upcoming** | Hackathon and event cards, soonest first | 3 columns on desktop, 2 on tablet, 1 on mobile. Hackathon cards span 2 columns |
| **Past** | Compact rows, newest first | Opening a row shows a recap (summary, photos, projects shipped) with no register button |
| **Notify me** | Email field and button | Shown when Upcoming is empty and always at the bottom. Empty copy is in section 13 |

### 10.2 Inline detail panel (no separate detail pages)

Every event and hackathon opens in a **detail panel** on the same page. All information lives in the panel.

| Block | Events | Hackathons | Notes |
|---|---|---|---|
| Header: title, type pill, status pill | Yes | Yes | Title is an h2 |
| Key facts: date and time **with timezone**, duration, format and location, price | Yes | Yes | Icon plus text, one row |
| **Register** button | Yes | Yes | Primary button. Sticky bottom bar on mobile |
| About | Yes | Yes | Two or three short paragraphs. Lede in purple |
| Who it's for | Yes | Yes | Plain and welcoming ("No experience needed") |
| Schedule | Yes | Yes | Timeline from section 9.8 |
| Speakers and mentors | Yes | Yes | Real photos |
| Theme and tracks | No | Yes | Tags, one line each |
| Prizes | No | Yes | Medal element, one row per prize |
| Team size and rules | No | Yes | Short list |
| What to bring | Yes | Yes | Short list |
| FAQ | Yes | Yes | Accordion |
| Add to calendar, share | Yes | Yes | Share copies the item's link |
| **Registration form** | Yes | Yes | Inline, last block. Fields: name, email, "I am a" (student, developer, other), college or workplace, team name (hackathons, optional) |

**After registering:** the form is replaced by a ticket (section 20) with a happy Ping, and a toast says "Registered".

**Behaviour**

- Each card is one button with `aria-expanded`. Activating it opens the panel **directly under that card's row** and pushes the rest of the page down. One panel is open at a time.
- Opening writes `#slug` to the URL (ASCII letters, digits and hyphens), so every item has a shareable link. Loading `/events#slug` opens that item and scrolls to it. Closing removes the hash.
- Close with the close button, **Esc**, or by pressing the card again. Focus moves to the panel heading on open and back to the card on close.
- **Mobile:** the panel becomes a full-screen cream sheet with `--radius-xl` top corners and a sticky bottom Register bar. The back gesture closes it.
- **Motion:** panel height animates for 200 ms (`--ease-out`). Under `prefers-reduced-motion` it opens instantly.

```html
<!-- Sample slug: replace with real ones -->
<article class="card" id="hack-winter-sprint">
  <button class="card__toggle" aria-expanded="false" aria-controls="panel-hack-winter-sprint">…</button>
</article>
<section id="panel-hack-winter-sprint" class="detail-panel" role="region"
         aria-labelledby="title-hack-winter-sprint" hidden>
  <h2 id="title-hack-winter-sprint">…</h2>
</section>
```

```css
.detail-panel { grid-column: 1 / -1; background: var(--white); border-radius: var(--radius-xl); padding: var(--space-8); }
@media (max-width: 767px) {
  .detail-panel { position: fixed; inset: 48px 0 0; z-index: 50; overflow: auto;
                  border-radius: var(--radius-xl) var(--radius-xl) 0 0; }
}
```

```js
// Insert the panel after the LAST card in the clicked card's row (work it out from the column count),
// then keep the URL and the open panel in sync.
function syncFromHash() {
  const id = location.hash.slice(1);
  /* open the panel for `id`, or close all panels when empty */
}
addEventListener('hashchange', syncFromHash);
syncFromHash();
```

### 10.3 Deferred for later

These are **left out of version 1**. Don't add placeholder links such as "Partners, coming soon" to the nav or footer. Add them back when there is real content.

| Deferred | Where it was | Notes |
|---|---|---|
| Partners page | Site map, nav, footer | Returns when the first companies or sponsors are confirmed |
| Sponsor and partner logos | Cards, hackathon panels, home | Needs the partner tile component (to be re-specified) |
| "For companies" home band and the third audience card | Home | The yellow quarter-circle stays reserved for companies (section 7) |
| "Host an event" and partner enquiry forms | Forms | |
| Collaboration and co-hosting pages | Site map | |

### Home section rhythm (proposal)

```
1. Hero ............ cream  + shape cluster + squiggles
2. Who it's for .... cream  + 2 tinted audience cards (developers, students)
3. What's on ....... yellow-soft band, next 3 items, each links to /events#slug
4. Hackathon ....... INK section, pink / yellow / green on dark, gears
5. Shipped ......... cream, shape-masked project images
6. Voices .......... cream, 2-3 testimonials
7. Join ............ cream, big headline + primary button + four-dot row
8. Footer .......... ink
```

---

## 11. Imagery and iconography

### Photography

- Real moments: people building, teams at laptops, demos, stage, hallway chatter. Full colour, natural light, no heavy filters.
- Corners: `--radius-lg` or `--radius-xl`.
- **Shape-masked collage:** crop photos into the brand shapes (circle, squircle, quarter-circle) and group them like the logo's 2 × 2 grid. This is the main way photos join the visual system.
- No generic stock "people pointing at a screen".

### Icons

- A rounded, friendly set at **24 px, 2 px stroke, round caps and joins** (Lucide or Phosphor "bold" both fit).
- Place key icons inside a coloured squircle tile with ink strokes.
- Don't mix filled and outlined styles.

### Illustration

Build illustrations from the shape kit: shapes become buildings, devices or people. Keep them flat with no outlines, no gradients and no shading.

---

## 12. Motion

Motion should be rare and meaningful.

| Rule | Spec |
|---|---|
| Durations | 150–250 ms for UI, up to 1.2 s for the one hero moment |
| Easing | `--ease-out: cubic-bezier(.2,.8,.2,1)`, `--ease-pop: cubic-bezier(.34,1.56,.64,1)` (slight overshoot, for shapes and buttons) |
| **The one moment** | On first load, the hero squiggles resolve and the shapes slide into place ("noise becomes machine"). Plays once, under 1.2 s |
| Interaction | Buttons and cards pop with the offset-shadow transform (section 9). Gears may turn in response to scroll position |
| Not allowed | Idle looping animation, fade-and-slide on every section, parallax on body text |
| Reduced motion | Under `prefers-reduced-motion: reduce`, remove transforms and keep only instant colour or opacity changes |

---

## 13. Voice and copy

**Tone:** direct, warm, a little cheeky. Builder language. Short sentences. Active voice.

| Do | Don't |
|---|---|
| "No fluff. Just pure execution." | "Leveraging synergies to empower innovation" |
| "Join the community" | "Submit" |
| "Registration open" | "Sign up now!!!" |
| "No experience needed. Bring curiosity." | "Open to all skill levels" with no warmth |

- **Sentence case** in headings, buttons and navigation.
- Name things consistently: *Hackathon*, *Event*, *Community*. Keep the same word through the whole flow. A button labelled "Register" produces a confirmation that says "Registered".
- Always show the **timezone** with event times (for example "10:00 AM IST") and the format (In person, Online, Hybrid).
- Write for the reader:
  - **Developers:** technical, respectful of their time.
  - **Students:** encouraging, never gatekeeping.

**Empty and error states** give direction rather than mood:
- Empty: "No events scheduled right now. Get notified when the next one is announced." + a **Notify me** button.
- Error: "That email address is missing an @. Check it and try again."

### Sample hero copy (placeholder, replace with real copy)

> **Where ideas stop being noise.**
> Hackathons, events and a community of developers and students who build things together.
> **[Join the community]**  See upcoming events

---

## 14. Accessibility

- Target **WCAG 2.2 AA** at minimum. Ink on cream is 17 : 1 and purple on cream is 7.1 : 1, so most text is far above the bar.
- Don't use brand pink or brand blue for small text on cream. Use the text-safe inks (section 3.3).
- **Ink text on accent fills.** Never white on pink, blue or green.
- Never rely on colour alone for status, errors or audience. Always add text or an icon.
- Interactive targets at least **44 × 44 px**. Body text at least **16 px**.
- Visible focus ring on everything (section 9.2).
- Decorative shapes: `aria-hidden="true"`. Meaningful images get descriptive `alt` text.
- Tilted highlight chips stay at or under 2° so they remain readable.
- Respect `prefers-reduced-motion`. Respect `prefers-contrast`: switch chips to a solid 2 px ink border.
- Use semantic HTML and one `h1` per page. Set `lang` correctly, including `hi` or `mr` on translated content.

---

## 15. Design tokens

### 15.1 CSS custom properties

```css
:root {
  /* Core */
  --ink: #14123A;
  --cream: #FFF9ED;
  --purple: #5B4B8A;

  /* Accents */
  --pink: #FF5A87;
  --yellow: #FFC53D;
  --blue: #4D8DFF;
  --green: #3FDC96;

  /* Tints and neutrals */
  --yellow-soft: #FFEDC6;
  --blue-soft: #CFE0FF;
  --mist: #E3E8F0;
  --pink-soft: #FFD9E3;   /* derived */
  --green-soft: #CBF5E0;  /* derived */
  --white: #FFFFFF;

  /* Text-safe inks (derived) */
  --pink-ink: #C23A64;
  --pink-display: #EE4A7A;
  --blue-ink: #2A66DB;
  --green-ink: #177A4D;
  --yellow-ink: #8A6100;

  /* Type */
  --font-body: 'Poppins', 'Segoe UI', system-ui, -apple-system, sans-serif;
  --font-soft: 'Fredoka', 'Nunito', ui-rounded, system-ui, sans-serif;

  /* Radius */
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  --radius-pill: 999px;

  /* Elevation (hard offset only) */
  --shadow-pop: 6px 6px 0 0 var(--yellow);
  --shadow-pop-lg: 8px 8px 0 0 var(--yellow);
  --shadow-pop-down: 2px 2px 0 0 var(--yellow);
  --shadow-card: 6px 6px 0 0 var(--ink);

  /* Motion */
  --ease-out: cubic-bezier(.2, .8, .2, 1);
  --ease-pop: cubic-bezier(.34, 1.56, .64, 1);
}

html { background: var(--cream); color: var(--ink); font-family: var(--font-body); }
body { font-size: 1rem; line-height: 1.65; }
p { max-width: 62ch; }
h1, h2, h3 { text-wrap: balance; }
```

### 15.2 Tailwind (v3 `theme.extend`)

For Tailwind v4, paste the variables above into an `@theme` block instead.

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        ink: '#14123A',
        cream: '#FFF9ED',
        purple: '#5B4B8A',
        pink:   { DEFAULT: '#FF5A87', soft: '#FFD9E3', ink: '#C23A64', display: '#EE4A7A' },
        yellow: { DEFAULT: '#FFC53D', soft: '#FFEDC6', ink: '#8A6100' },
        blue:   { DEFAULT: '#4D8DFF', soft: '#CFE0FF', ink: '#2A66DB' },
        green:  { DEFAULT: '#3FDC96', soft: '#CBF5E0', ink: '#177A4D' },
        mist: '#E3E8F0',
      },
      fontFamily: {
        sans: ['Poppins', 'Segoe UI', 'system-ui', 'sans-serif'],
        soft: ['Fredoka', 'Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      borderRadius: { md: '14px', lg: '24px', xl: '32px' },
      boxShadow: {
        pop: '6px 6px 0 0 #FFC53D',
        'pop-lg': '8px 8px 0 0 #FFC53D',
        card: '6px 6px 0 0 #14123A',
      },
    },
  },
};
```

---

## 16. Do and don't

| Do | Don't |
|---|---|
| Cream canvas, ink text, accent shapes | Pure white page backgrounds or near-black default themes |
| Hard offset shadows | Soft blurred drop shadows |
| Flat solid colour | Gradients, glassmorphism, glows |
| Rounded corners that scale with size | One identical radius on everything |
| One highlight treatment per heading | Highlighting several words in every heading |
| Shapes cropped by the page edge | Shapes floating timidly inside the margins |
| Ink text on accent fills | White text on pink or blue |
| Real event photography, shape-masked | Generic stock photos |
| Sentence case | ALL CAPS labels or buttons |
| Different card sizes and fills | A wall of identical cards |
| Plain, specific copy | Buzzwords and hype |
| Characters on a surface that contrasts with their colour | A pink character on a pink band |
| Tiny ink faces, same stroke every time | Noses, ears, cheeks, eyelashes or detailed shading |
| Three tilted items per viewport at most | Tilting body text, forms or navigation |
| Hard offset shadows on stickers and windows | Blurred drop shadows under stickers |

---

## 17. Characters and stickers

> **Reference:** the screenshot you shared (a mindfulness app) uses expressive, minimal faces on soft blob shapes, white die-cut sticker outlines, tilted text, layered colour bands and big rounded UI. DevYantra borrows those **principles**. The cast below is **original**, built from DevYantra's own four logo shapes. Don't reuse the reference app's characters, orange and purple palette, or wordmark. A preview of every element in sections 17–21 is in `elements-preview.png`.

### 17.1 The cast (names are proposals)

| Character | Shape | Default mood | Typical job |
|---|---|---|---|
| **Ping** | Pink circle | Happy (shipped) | Default mascot, success states, the community |
| **Pixel** | Blue squircle, tilted 12° | Worried (merge conflict) | Errors that need the user to act, form problems |
| **Quad** | Yellow quarter-circle | Focused, googly eyes (compiling) | Loading and waiting states |
| **Delta** | Green triangle | Stressed (bug) | 404 and 500 pages |
| **Pulse** | Pink heart | Happy | Reactions, thanks, community love |

Any character can wear any face (section 17.3). Characters are **moods, not audiences**: to represent an audience use its shape from section 7 with the happy face.

**Ping**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Ping, a happy pink circle">
  <defs><circle id="ping" cx="100" cy="100" r="64"/></defs>
  <use href="#ping" fill="#E3E8F0" stroke="#E3E8F0" stroke-width="22" stroke-linejoin="round" transform="translate(3 5)"/>
  <use href="#ping" fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round"/>
  <use href="#ping" fill="#FF5A87"/>
  <g transform="translate(4 -2) rotate(0 100 100)" fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M74 90q10 11 20 0M108 90q10 11 20 0M82 114q19 20 38 0"/></g>
</svg>
```

**Pixel**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Pixel, a worried blue squircle">
  <defs><rect id="pixel" x="40" y="40" width="120" height="120" rx="34" transform="rotate(12 100 100)"/></defs>
  <use href="#pixel" fill="#E3E8F0" stroke="#E3E8F0" stroke-width="22" stroke-linejoin="round" transform="translate(3 5)"/>
  <use href="#pixel" fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round"/>
  <use href="#pixel" fill="#4D8DFF"/>
  <g transform="translate(-2 2) rotate(12 100 100)" fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="84" cy="98" r="5.5" fill="#14123A" stroke="none"/><circle cx="118" cy="98" r="5.5" fill="#14123A" stroke="none"/><path d="M72 88l20 -7M130 88l-20 -7M86 130q15 -14 30 0"/><path d="M127 106q-7 11 0 15q7 -4 0 -15z" fill="#CFE0FF" stroke="none"/></g>
</svg>
```

**Quad**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Quad, a focused yellow quarter-circle">
  <defs><path id="quad" d="M46 154V50A104 104 0 0 1 150 154Z"/></defs>
  <use href="#quad" fill="#E3E8F0" stroke="#E3E8F0" stroke-width="34" stroke-linejoin="round" transform="translate(3 5)"/>
  <use href="#quad" fill="#fff" stroke="#fff" stroke-width="34" stroke-linejoin="round"/>
  <use href="#quad" fill="#FFC53D" stroke="#FFC53D" stroke-width="12" stroke-linejoin="round"/>
  <circle cx="80" cy="108" r="12" fill="#fff"/><circle cx="116" cy="100" r="12" fill="#fff"/><circle cx="84" cy="105" r="5.5" fill="#14123A"/><circle cx="120" cy="97" r="5.5" fill="#14123A"/><path d="M90 134h16" fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round"/>
</svg>
```

**Delta**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Delta, a stressed green triangle">
  <defs><path id="delta" d="M100 42L160 152H40Z"/></defs>
  <use href="#delta" fill="#E3E8F0" stroke="#E3E8F0" stroke-width="36" stroke-linejoin="round" transform="translate(3 5)"/>
  <use href="#delta" fill="#fff" stroke="#fff" stroke-width="36" stroke-linejoin="round"/>
  <use href="#delta" fill="#3FDC96" stroke="#3FDC96" stroke-width="14" stroke-linejoin="round"/>
  <g transform="translate(-2 26) rotate(0 100 100)" fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M78 90l14 8 -14 8M124 90l-14 8 14 8M84 122q4 -7 8 0t8 0t8 0t8 0"/></g>
</svg>
```

**Pulse**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Heart, a happy pink heart">
  <defs><path id="heart" d="M100 162C34 118 30 62 70 50C88 45 100 58 100 70C100 58 112 45 130 50C170 62 166 118 100 162Z"/></defs>
  <use href="#heart" fill="#E3E8F0" stroke="#E3E8F0" stroke-width="28" stroke-linejoin="round" transform="translate(3 5)"/>
  <use href="#heart" fill="#fff" stroke="#fff" stroke-width="28" stroke-linejoin="round"/>
  <use href="#heart" fill="#FF5A87" stroke="#FF5A87" stroke-width="6" stroke-linejoin="round"/>
  <g transform="translate(-2 -6) rotate(0 100 100)" fill="none" stroke="#14123A" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"><path d="M74 90q10 11 20 0M108 90q10 11 20 0M82 114q19 20 38 0"/></g>
</svg>
```

### 17.2 Sticker construction

Every character is three stacked layers plus a face. The die-cut outline is the **one allowed outline** in the system.

| Layer | Spec (on a 200-unit artboard) |
|---|---|
| 1. Offset shadow | Same shape in `--mist`, stroke 22 (shape stroke + 22), moved by `(3, 5)`. **Hard, never blurred** |
| 2. Die-cut outline | Same shape in white, same stroke. Gives an outline of about 11 units (5.5 % of the size) |
| 3. Colour fill | The brand colour. Quarter-circles and triangles get a same-colour 12–14 unit round-join stroke so corners are soft |
| 4. Face | Ink strokes, see 17.3 |

- Tilt: **±4–14°**. Alternate directions in a cluster. Never tilt text inside a sticker's face.
- Sizes: hero 160–240 px, card 96–128 px, inline 48 px. **Below 48 px, drop the face**. Below 32 px, drop the outline and use the plain shape.
- Always use the three-layer sticker over a surface that is **not its own colour**. A pink Ping on a pink band disappears.
- SVG note: the snippets use `href` and literal hex values. For inline use, swap hex for `var(--pink)` and friends.

### 17.3 Face system

Faces are tiny and drawn the same way every time: **ink strokes, round caps, 7 units wide on the 200 grid, no noses, ears or cheeks**. The face sits slightly off-centre (up and right on circles, low on triangles) and rotates with its shape.

| Face | Mood | Use for |
|---|---|---|
| `happy` | Shipped | Success, registration confirmed, welcome |
| `wow` | Surprised | Announcements, new event, big news |
| `sleepy` | 3 a.m. | Overnight hackathons, late-night events, "see you tomorrow" |
| `wink` | Nice | Easter eggs, community jokes |
| `stressed` | Bug! | 404 and 500 pages |
| `sad` | Conflict | Errors that need action, payment or form failures |

Characters never replace the message. An error still says **what went wrong and how to fix it** (section 13).

```svg
<!-- Face library: paste inside a <g fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"> -->
<!-- happy -->
<path d="M74 90q10 11 20 0M108 90q10 11 20 0M82 114q19 20 38 0"/>
<!-- wow -->
<circle cx="84" cy="92" r="5.5" fill="#14123A" stroke="none"/><circle cx="118" cy="92" r="5.5" fill="#14123A" stroke="none"/><ellipse cx="101" cy="122" rx="8" ry="10" fill="#14123A" stroke="none"/>
<!-- sleepy -->
<path d="M74 94q10 7 20 0M108 94q10 7 20 0M92 120q9 6 18 0"/><path d="M138 58h14l-14 16h14M154 40h9l-9 10h9" stroke-width="5"/>
<!-- wink -->
<circle cx="84" cy="92" r="5.5" fill="#14123A" stroke="none"/><path d="M108 96q10 -10 20 0M84 114q20 22 40 0"/>
<!-- stressed -->
<path d="M78 90l14 8 -14 8M124 90l-14 8 14 8M84 122q4 -7 8 0t8 0t8 0t8 0"/>
<!-- sad -->
<circle cx="84" cy="98" r="5.5" fill="#14123A" stroke="none"/><circle cx="118" cy="98" r="5.5" fill="#14123A" stroke="none"/><path d="M72 88l20 -7M130 88l-20 -7M86 130q15 -14 30 0"/><path d="M127 106q-7 11 0 15q7 -4 0 -15z" fill="#CFE0FF" stroke="none"/>
```

**Expression example (happy):**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="happy expression"><circle cx="100" cy="100" r="76" fill="#FF5A87"/><g fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M74 90q10 11 20 0M108 90q10 11 20 0M82 114q19 20 38 0"/></g></svg>
```

---

## 18. Layered bands and backgrounds

Soft, curved colour bands stacked from light to saturated, like the ascending bands in the reference. Use them behind hero covers, event covers, cards and phone mockups.

| Palette | Top (lightest) | Middle | Bottom (deepest) | Notes |
|---|---|---|---|---|
| **Sunrise** | `--yellow-soft` | `--yellow` | `--pink` | Default. Warm, welcoming |
| **Sky** | `--blue-soft` | `--blue` | `--ink` | Calm. Use for dev and tech content. Text on the ink band is cream |
| **Mint** | `--green-soft` | `--green` | `--blue` | Fresh. Use for student and learning content |

Rules: **three bands at most**; curves gentle (amplitude under 12 % of the height); lightest band at the top; text sits on the lightest band in ink; characters **peek up from the bottom edge**.

**Sunrise**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sunrise layered bands">
  <rect width="300" height="200" fill="#FFEDC6"/>
  <path d="M0 84Q75 58 150 76T300 66V200H0Z" fill="#FFC53D"/>
  <path d="M0 146Q90 116 170 138T300 128V200H0Z" fill="#FF5A87"/>
</svg>
```

**Sky**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sky layered bands">
  <rect width="300" height="200" fill="#CFE0FF"/>
  <path d="M0 84Q75 58 150 76T300 66V200H0Z" fill="#4D8DFF"/>
  <path d="M0 146Q90 116 170 138T300 128V200H0Z" fill="#14123A"/>
</svg>
```

**Mint**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mint layered bands">
  <rect width="300" height="200" fill="#CBF5E0"/>
  <path d="M0 84Q75 58 150 76T300 66V200H0Z" fill="#3FDC96"/>
  <path d="M0 146Q90 116 170 138T300 128V200H0Z" fill="#4D8DFF"/>
</svg>
```

**Wave divider** (place at the bottom of a coloured section; the path fill is the colour of the *next* section):
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 48C150 0 300 96 450 48S750 0 900 48 1100 80 1200 40V80H0Z" fill="#FFF9ED"/>
</svg>
```

```css
.band-card { position: relative; overflow: hidden; border-radius: var(--radius-xl); }
.band-card .bands { position: absolute; inset: 0; width: 100%; height: 100%; } /* svg uses preserveAspectRatio="xMidYMid slice" */
.band-card > .content { position: relative; }
```

---

## 19. Computer elements

Flat, friendly versions of developer tools, built only from the brand palette and the shape kit. Windows get the **hard yellow or pink offset shadow** from section 6.3. Traffic-light dots are always **pink, yellow, green**.

| Element | Use for |
|---|---|
| `code-window` | Workshop and "build" steps, tech-stack sections |
| `terminal` | Playful moments such as a `> ship it` prompt, developer sections |
| `laptop` | Online and hybrid events, hero cluster. The screen shows the four logo shapes |
| `brackets` | Developer section marker, 404 filler, divider |
| `cursors` | Team formation, pair programming, live editing |
| `keycaps` | Shortcut hints, playful microcopy ("Press Enter to join") |
| `chip` | Hardware and IoT tracks, theme tags |
| `commit-graph` | Timelines, "how a project ships", open-source tracks |
| `rocket` | Launch and success moments. Replaces generic confetti |
| `signal` | **Live now**, livestreams, online events. Built from quarter-circle arcs |
| `cloud` | Deploy, hosting, the "Online" format. Place on a tinted surface (it is white) |

**code-window**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 190" role="img" aria-label="Code window">
  <rect x="20" y="20" width="224" height="164" rx="22" fill="#FFC53D"/>
  <rect x="8" y="8" width="224" height="164" rx="22" fill="#fff"/>
  <path d="M8 52V30A22 22 0 0 1 30 8H210A22 22 0 0 1 232 30V52Z" fill="#CFE0FF"/>
  <circle cx="32" cy="30" r="6.5" fill="#FF5A87"/><circle cx="52" cy="30" r="6.5" fill="#FFC53D"/><circle cx="72" cy="30" r="6.5" fill="#3FDC96"/>
  <g>
    <rect x="28" y="68" width="54" height="10" rx="5" fill="#FF5A87"/><rect x="90" y="68" width="80" height="10" rx="5" fill="#E3E8F0"/>
    <rect x="44" y="88" width="44" height="10" rx="5" fill="#4D8DFF"/><rect x="96" y="88" width="70" height="10" rx="5" fill="#3FDC96"/>
    <rect x="44" y="108" width="90" height="10" rx="5" fill="#E3E8F0"/><rect x="142" y="108" width="36" height="10" rx="5" fill="#FFC53D"/>
    <rect x="60" y="128" width="50" height="10" rx="5" fill="#3FDC96"/><rect x="118" y="128" width="66" height="10" rx="5" fill="#E3E8F0"/>
    <rect x="28" y="148" width="30" height="10" rx="5" fill="#FF5A87"/>
  </g>
</svg>
```

**terminal**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 190" role="img" aria-label="Terminal window">
  <rect x="20" y="20" width="224" height="164" rx="22" fill="#FF5A87"/>
  <rect x="8" y="8" width="224" height="164" rx="22" fill="#14123A"/>
  <circle cx="32" cy="30" r="6.5" fill="#FF5A87"/><circle cx="52" cy="30" r="6.5" fill="#FFC53D"/><circle cx="72" cy="30" r="6.5" fill="#3FDC96"/>
  <path d="M30 72l14 10-14 10" fill="none" stroke="#3FDC96" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="56" y="77" width="74" height="10" rx="5" fill="#FFF9ED"/>
  <rect x="30" y="106" width="120" height="10" rx="5" fill="#5B4B8A"/><rect x="30" y="126" width="84" height="10" rx="5" fill="#5B4B8A"/>
  <rect x="30" y="146" width="14" height="18" rx="3" fill="#FFC53D"/>
</svg>
```

**laptop**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 170" role="img" aria-label="Laptop showing the DevYantra shapes">
  <rect x="50" y="10" width="180" height="118" rx="16" fill="#14123A"/>
  <rect x="60" y="20" width="160" height="98" rx="8" fill="#FFF9ED"/>
  <circle cx="126" cy="54" r="14" fill="#FF5A87"/>
  <path d="M146 68V40A28 28 0 0 1 174 68Z" fill="#FFC53D"/>
  <rect x="112" y="74" width="28" height="28" rx="8" fill="#4D8DFF"/>
  <path d="M160 74L174 102H146Z" fill="#3FDC96" stroke="#3FDC96" stroke-width="4" stroke-linejoin="round"/>
  <path d="M20 128H260V134A12 12 0 0 1 248 146H32A12 12 0 0 1 20 134Z" fill="#E3E8F0"/>
  <rect x="110" y="128" width="60" height="8" rx="4" fill="#CFE0FF"/>
</svg>
```

**brackets**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 120" role="img" aria-label="Code brackets">
  <g fill="none" stroke-width="16" stroke-linecap="round" stroke-linejoin="round">
    <path d="M70 24L28 60L70 96" stroke="#FF5A87"/><path d="M124 18L96 102" stroke="#FFC53D"/><path d="M150 24L192 60L150 96" stroke="#4D8DFF"/>
  </g>
</svg>
```

**cursors**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 8 224 150" role="img" aria-label="Three live cursors with name tags">
  <rect x="118" y="52" width="104" height="18" rx="4" fill="#CFE0FF"/>
  <g transform="translate(18 18)">
    <path d="M0 0V26L7 20L12 31L17 29L12 18H21Z" fill="#FF5A87" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <rect x="14" y="28" width="52" height="22" rx="11" fill="#FF5A87"/>
    <text x="40.0" y="43" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="600" font-size="12" fill="#14123A">Asha</text></g>
  <g transform="translate(146 50)">
    <path d="M0 0V26L7 20L12 31L17 29L12 18H21Z" fill="#4D8DFF" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <rect x="14" y="28" width="42" height="22" rx="11" fill="#4D8DFF"/>
    <text x="35.0" y="43" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="600" font-size="12" fill="#14123A">Dev</text></g>
  <g transform="translate(64 100)">
    <path d="M0 0V26L7 20L12 31L17 29L12 18H21Z" fill="#3FDC96" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <rect x="14" y="28" width="50" height="22" rx="11" fill="#3FDC96"/>
    <text x="39.0" y="43" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="600" font-size="12" fill="#14123A">Zoya</text></g>
</svg>
```

**keycaps**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 76" role="img" aria-label="Keyboard keys: Ctrl, Esc, Enter">
  <rect x="4" y="14" width="84" height="56" rx="16" fill="#14123A"/><rect x="4" y="6" width="84" height="56" rx="16" fill="#fff"/><text x="46.0" y="43" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="600" font-size="19" fill="#14123A">Ctrl</text><rect x="100" y="14" width="64" height="56" rx="16" fill="#14123A"/><rect x="100" y="6" width="64" height="56" rx="16" fill="#fff"/><text x="132.0" y="43" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="600" font-size="19" fill="#14123A">Esc</text><rect x="180" y="14" width="116" height="56" rx="16" fill="#14123A"/><rect x="180" y="6" width="116" height="56" rx="16" fill="#FFC53D"/><text x="238.0" y="43" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="600" font-size="19" fill="#14123A">Enter</text>
</svg>
```

**chip**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" role="img" aria-label="Processor chip">
  <g fill="#14123A">
    <rect x="55" y="20" width="10" height="22" rx="5"/><rect x="85" y="20" width="10" height="22" rx="5"/><rect x="115" y="20" width="10" height="22" rx="5"/>
    <rect x="55" y="138" width="10" height="22" rx="5"/><rect x="85" y="138" width="10" height="22" rx="5"/><rect x="115" y="138" width="10" height="22" rx="5"/>
    <rect x="20" y="55" width="22" height="10" rx="5"/><rect x="20" y="85" width="22" height="10" rx="5"/><rect x="20" y="115" width="22" height="10" rx="5"/>
    <rect x="138" y="55" width="22" height="10" rx="5"/><rect x="138" y="85" width="22" height="10" rx="5"/><rect x="138" y="115" width="22" height="10" rx="5"/>
  </g>
  <rect x="40" y="40" width="100" height="100" rx="26" fill="#4D8DFF"/>
  <rect x="62" y="62" width="56" height="56" rx="16" fill="#FFF9ED"/>
  <circle cx="80" cy="80" r="7" fill="#FF5A87"/><circle cx="100" cy="80" r="7" fill="#FFC53D"/><circle cx="80" cy="100" r="7" fill="#4D8DFF"/><circle cx="100" cy="100" r="7" fill="#3FDC96"/>
</svg>
```

**commit-graph**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 120" role="img" aria-label="Commit graph with a branch and a merge">
  <g fill="none" stroke-width="8" stroke-linecap="round">
    <path d="M24 84H236" stroke="#E3E8F0"/>
    <path d="M64 84C84 84 84 36 108 36H152C176 36 176 84 196 84" stroke="#4D8DFF"/>
  </g>
  <g stroke="#FFF9ED" stroke-width="5">
    <circle cx="24" cy="84" r="13" fill="#FF5A87"/><circle cx="64" cy="84" r="13" fill="#FFC53D"/>
    <circle cx="108" cy="36" r="13" fill="#4D8DFF"/><circle cx="152" cy="36" r="13" fill="#3FDC96"/>
    <circle cx="196" cy="84" r="13" fill="#FF5A87"/><circle cx="236" cy="84" r="13" fill="#FFC53D"/>
  </g>
</svg>
```

**rocket**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 220" role="img" aria-label="Rocket built from the brand shapes">
  <defs><clipPath id="rocket-body"><path d="M80 14C112 46 114 100 108 168H52C46 100 48 46 80 14Z"/></clipPath></defs>
  <path d="M62 166H98L80 206Z" fill="#FF5A87" stroke="#FF5A87" stroke-width="8" stroke-linejoin="round"/>
  <path d="M70 166H90L80 186Z" fill="#FFC53D" stroke="#FFC53D" stroke-width="4" stroke-linejoin="round"/>
  <path id="rocket-fin" d="M54 118C30 124 18 146 18 176C38 172 54 162 54 154Z" fill="#FFC53D"/>
  <use href="#rocket-fin" transform="translate(160 0) scale(-1 1)"/>
  <path d="M80 14C112 46 114 100 108 168H52C46 100 48 46 80 14Z" fill="#4D8DFF"/>
  <rect x="40" y="0" width="80" height="54" fill="#3FDC96" clip-path="url(#rocket-body)"/>
  <circle cx="80" cy="96" r="19" fill="#FFF9ED"/><circle cx="80" cy="96" r="12" fill="#FF5A87"/>
  <circle cx="128" cy="44" r="4" fill="#FFC53D"/><circle cx="26" cy="64" r="3.5" fill="#FF5A87"/><circle cx="136" cy="104" r="3" fill="#4D8DFF"/>
</svg>
```

**signal**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" role="img" aria-label="Live signal made of quarter-circle arcs">
  <g fill="none" stroke-width="14" stroke-linecap="round">
    <path d="M24 92A44 44 0 0 1 68 136" stroke="#FFC53D"/><path d="M24 56A80 80 0 0 1 104 136" stroke="#FF5A87"/><path d="M24 20A116 116 0 0 1 140 136" stroke="#4D8DFF"/>
  </g>
  <circle cx="24" cy="136" r="13" fill="#14123A"/>
</svg>
```

**cloud**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 130" role="img" aria-label="Cloud with a deploy arrow">
  <g fill="#fff"><rect x="26" y="62" width="148" height="46" rx="23"/><circle cx="76" cy="62" r="30"/><circle cx="116" cy="48" r="36"/><circle cx="152" cy="70" r="24"/></g>
  <path d="M100 96V62M86 75l14-14 14 14" fill="none" stroke="#14123A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

---

## 20. Community elements

Illustrated people are **abstract**: heads are brand colours and bodies are the logo shapes. The logo's left column (a circle over a squircle) is already a person. Use **real photography** for real members and speakers (section 11) and abstract people only in illustration.

| Element | Use for |
|---|---|
| `crew` | Team formation, "find your team", community hero |
| `avatar-stack` | Social proof next to a join button ("+120 members") |
| `chat` | Community channels, discussion, Q&A. The typing dots are three ink circles |
| `ticket` | Event cards and registration confirmation. Tilt −6° |
| `medal` | Winners, certificates, achievements |
| `network` | Community map, "everyone in one place" |

**crew**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180" role="img" aria-label="Three people built from circles and the brand shapes">
  <g transform="translate(24 82)"><rect x="0" y="4" width="72" height="70" rx="26" fill="#4D8DFF"/><circle cx="36" cy="-26" r="24" fill="#FF5A87"/>
    <circle cx="28" cy="-30" r="3" fill="#14123A"/><circle cx="44" cy="-30" r="3" fill="#14123A"/><path d="M29 -20q7 7 14 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/></g>
  <g transform="translate(114 62)"><path d="M0 74V4A70 70 0 0 1 70 74Z" fill="#FFC53D"/><circle cx="36" cy="-26" r="24" fill="#4D8DFF"/>
    <circle cx="28" cy="-30" r="3" fill="#14123A"/><circle cx="44" cy="-30" r="3" fill="#14123A"/><path d="M29 -20q7 7 14 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/></g>
  <g transform="translate(204 86)"><path d="M36 10L66 70H6Z" fill="#3FDC96" stroke="#3FDC96" stroke-width="12" stroke-linejoin="round"/><circle cx="36" cy="-26" r="24" fill="#FFC53D"/>
    <circle cx="28" cy="-30" r="3" fill="#14123A"/><circle cx="44" cy="-30" r="3" fill="#14123A"/><path d="M29 -20q7 7 14 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/></g>
</svg>
```

**avatar-stack**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 80" role="img" aria-label="Avatar stack with 120 more members">
  <circle cx="36" cy="40" r="26" fill="#FF5A87" stroke="#FFF9ED" stroke-width="5"/><circle cx="28" cy="35" r="3" fill="#14123A"/><circle cx="44" cy="35" r="3" fill="#14123A"/><path d="M28 46q8 7 16 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/><circle cx="74" cy="40" r="26" fill="#FFC53D" stroke="#FFF9ED" stroke-width="5"/><circle cx="66" cy="35" r="3" fill="#14123A"/><circle cx="82" cy="35" r="3" fill="#14123A"/><path d="M66 46q8 7 16 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/><circle cx="112" cy="40" r="26" fill="#4D8DFF" stroke="#FFF9ED" stroke-width="5"/><circle cx="104" cy="35" r="3" fill="#14123A"/><circle cx="120" cy="35" r="3" fill="#14123A"/><path d="M104 46q8 7 16 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/><circle cx="150" cy="40" r="26" fill="#3FDC96" stroke="#FFF9ED" stroke-width="5"/><circle cx="142" cy="35" r="3" fill="#14123A"/><circle cx="158" cy="35" r="3" fill="#14123A"/><path d="M142 46q8 7 16 0" fill="none" stroke="#14123A" stroke-width="3.2" stroke-linecap="round"/>
  <rect x="176" y="14" width="76" height="52" rx="26" fill="#14123A"/>
  <text x="214" y="48" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="600" font-size="20" fill="#FFF9ED">+120</text>
</svg>
```

**chat**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 190" role="img" aria-label="Chat bubbles with a typing indicator and an LGTM reaction">
  <rect x="10" y="10" width="170" height="70" rx="26" fill="#FF5A87"/>
  <path d="M34 72L28 100L68 76Z" fill="#FF5A87" stroke="#FF5A87" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="64" cy="45" r="7" fill="#14123A"/><circle cx="94" cy="45" r="7" fill="#14123A"/><circle cx="124" cy="45" r="7" fill="#14123A"/>
  <rect x="100" y="104" width="190" height="62" rx="24" fill="#CFE0FF"/>
  <path d="M262 160L272 184L232 164Z" fill="#CFE0FF" stroke="#CFE0FF" stroke-width="6" stroke-linejoin="round"/>
  <rect x="122" y="122" width="110" height="9" rx="4.5" fill="#14123A"/><rect x="122" y="140" width="72" height="9" rx="4.5" fill="#5B4B8A"/>
  <g transform="translate(232 88) rotate(-8)"><rect x="-36" y="-14" width="72" height="28" rx="14" fill="#3FDC96"/>
  <text x="0" y="5" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="700" font-size="13" fill="#14123A">LGTM</text></g>
</svg>
```

**ticket**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 170" role="img" aria-label="Event ticket for 14 December">
  <g transform="translate(20 22) rotate(-6 130 60)">
    <path d="M16 0H158A12 12 0 0 0 182 0H244A16 16 0 0 1 260 16V104A16 16 0 0 1 244 120H182A12 12 0 0 0 158 120H16A16 16 0 0 1 0 104V16A16 16 0 0 1 16 0Z" fill="#FFC53D"/>
    <rect x="24" y="28" width="104" height="12" rx="6" fill="#14123A"/><rect x="24" y="50" width="72" height="9" rx="4.5" fill="#5B4B8A"/>
    <rect x="24" y="78" width="46" height="20" rx="10" fill="#FFD9E3"/><rect x="76" y="78" width="46" height="20" rx="10" fill="#CFE0FF"/>
    <path d="M170 16V104" stroke="#14123A" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"/>
    <text x="221" y="66" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="800" font-size="38" fill="#14123A">14</text>
    <text x="221" y="88" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="600" font-size="14" fill="#14123A">Dec</text>
  </g>
</svg>
```

**medal**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 190" role="img" aria-label="First-place medal">
  <path d="M38 0H70L84 64H52Z" fill="#4D8DFF"/><path d="M102 0H70L56 64H88Z" fill="#FF5A87"/>
  <circle cx="70" cy="112" r="50" fill="#FFC53D"/><circle cx="70" cy="112" r="34" fill="#FFEDC6"/>
  <text x="70" y="127" text-anchor="middle" font-family="Poppins, 'Segoe UI', system-ui, sans-serif" font-weight="800" font-size="42" fill="#14123A">1</text>
</svg>
```

**network**
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" role="img" aria-label="Community network of connected members">
  <g stroke="#CFE0FF" stroke-width="6" stroke-linecap="round"><path d="M150 100L50 50M150 100L252 56M150 100L62 150M150 100L246 148M150 100V28"/></g>
  <circle cx="150" cy="28" r="9" fill="#FF5A87" stroke="#FFF9ED" stroke-width="4"/>
  <g stroke="#FFF9ED" stroke-width="8" paint-order="stroke" stroke-linejoin="round">
    <circle cx="50" cy="50" r="20" fill="#FF5A87"/>
    <path d="M232 76V36A40 40 0 0 1 272 76Z" fill="#FFC53D"/>
    <rect x="42" y="130" width="40" height="40" rx="12" fill="#4D8DFF"/>
    <path d="M246 128L268 168H224Z" fill="#3FDC96"/>
  </g>
  <rect x="122" y="72" width="56" height="56" rx="18" fill="#14123A"/>
  <circle cx="139" cy="89" r="6.5" fill="#FF5A87"/><circle cx="161" cy="89" r="6.5" fill="#FFC53D"/><circle cx="139" cy="111" r="6.5" fill="#4D8DFF"/><circle cx="161" cy="111" r="6.5" fill="#3FDC96"/>
</svg>
```

---

## 21. UI patterns from the reference

Soft, rounded, game-like UI that makes the site feel like a place you hang out in.

| Pattern | What it is | Use for |
|---|---|---|
| **Sticker card** | Tilted white-border card with a cover and a duration badge | Event and hackathon cards on the Events & hackathons page |
| **Round ink button** | 64 px ink circle with a cream icon | "Watch recap", play, next |
| **Pager dots** | Seven small dots, active one in ink | Carousels |
| **Scrubber** | Thin track with an ink knob | Hackathon progress ("Day 1 of 2"), video recap |
| **Join pill** | Yellow pill with **stickers overlapping its left edge** and an ink round button | Primary community call to action |
| **Word stickers** | Heavy words set at different angles | Hero and section headlines |
| **Phone frame** | White bezel, 40 px radius, hard mist shadow | App or mobile previews |
| **Activity row** | Character avatar, one line, relative time | "Asha shipped a project · 23 mins ago" |

**Tilt budget:** stickers up to 14°, word stickers up to 8°, cards up to 6°. At most **three tilted items per viewport**. Never tilt body text, forms or navigation.

```css
/* Sticker: die-cut white outline + hard mist offset (use on <img>/<svg> or any shape) */
.sticker { position: relative; display: inline-block; transform: rotate(var(--tilt, -6deg)); }
.sticker > svg, .sticker > img { display: block; width: var(--size, 120px); height: auto; }

/* Tilted word sticker: big heavy words set at different angles */
.word-sticker { display: inline-block; font: 800 clamp(2rem, 1.2rem + 4vw, 4rem)/1 var(--font-body);
  letter-spacing: -0.02em; color: var(--ink); transform: rotate(var(--tilt, -6deg)); }

/* Round ink play / action button */
.round-btn { width: 64px; height: 64px; border-radius: 50%; background: var(--ink); color: var(--cream);
  display: inline-grid; place-items: center; border: 0; cursor: pointer; transition: transform .15s var(--ease-pop); }
.round-btn:hover { transform: scale(1.06); } .round-btn:active { transform: scale(.96); }

/* Carousel dots: active = ink, rest = mist */
.pager { display: flex; gap: 8px; }
.pager i { width: 8px; height: 8px; border-radius: 50%; background: var(--mist); }
.pager i[aria-current="true"] { background: var(--ink); }

/* Scrubber / progress (video recap, hackathon "day 1 of 2") */
.scrub { --pct: 42%; }
.scrub-track { position: relative; height: 4px; border-radius: 2px; background: var(--mist); }
.scrub-track::before { content: ""; position: absolute; inset: 0 auto 0 0; width: var(--pct); border-radius: 2px; background: var(--ink); }
.scrub-track::after { content: ""; position: absolute; top: 50%; left: var(--pct); width: 14px; height: 14px;
  margin: -7px 0 0 -7px; border-radius: 50%; background: var(--ink); }
.scrub-times { display: flex; justify-content: space-between; margin-top: 8px; font: 500 .75rem/1 var(--font-body); color: var(--purple); }

/* Tilted sticker card: white border, cover, duration badge */
.sticker-card { width: 240px; padding: 10px; background: #fff; border-radius: 22px; transform: rotate(-4deg);
  box-shadow: 4px 6px 0 var(--mist); }
.sticker-card__cover { position: relative; aspect-ratio: 1; border-radius: 14px; overflow: hidden; background: var(--yellow); }
.sticker-card__badge { position: absolute; left: 10px; bottom: 10px; padding: 4px 10px; border-radius: 999px;
  background: var(--ink); color: var(--cream); font: 600 .75rem/1.2 var(--font-body); }
.sticker-card__title { margin: 12px 4px 4px; font: 700 1.125rem/1.2 var(--font-body); color: var(--ink); }

/* Join pill: stickers overlap the left edge, round ink button on the right */
.join-pill { position: relative; display: flex; align-items: center; gap: 16px; min-height: 72px;
  padding: 0 12px 0 120px; border-radius: 999px; background: var(--yellow); color: var(--ink); font: 600 1.0625rem/1.25 var(--font-body); }
.join-pill .sticker { position: absolute; left: 8px; bottom: -6px; --size: 64px; }
.join-pill .sticker + .sticker { left: 52px; bottom: 6px; }
.join-pill .round-btn { margin-left: auto; width: 48px; height: 48px; }

/* Layered bands: fill any container (the SVG uses preserveAspectRatio="xMidYMid slice") */
.bands { position: absolute; inset: 0; width: 100%; height: 100%; }

/* Phone frame: white bezel, big radius, hard mist shadow */
.device-phone { width: 220px; aspect-ratio: 9/19; padding: 10px; background: #fff; border-radius: 40px; box-shadow: 6px 8px 0 var(--mist); }
.device-phone__screen { height: 100%; border-radius: 30px; overflow: hidden; background: var(--cream); }

/* Activity row */
.activity { display: flex; align-items: center; gap: 12px; font: 400 .9375rem/1.3 var(--font-body); color: var(--ink); }
.activity small { display: block; color: var(--purple); font-size: .8125rem; }
```

```html
<!-- Join pill -->
<a class="join-pill" href="/join">
  <span class="sticker" style="--tilt:-10deg">…ping svg…</span>
  <span class="sticker" style="--tilt:14deg">…pixel svg…</span>
  <span>Meet the people building with you</span>
  <span class="round-btn" aria-hidden="true">→</span>
</a>

<!-- Word stickers -->
<h1>
  <span class="word-sticker" style="--tilt:-7deg">Build</span>
  <span class="word-sticker" style="--tilt:5deg">with</span>
  <span class="word-sticker" style="--tilt:-3deg">people</span>
  <span class="word-sticker" style="--tilt:8deg">who</span>
  <span class="word-sticker" style="--tilt:-5deg">ship.</span>
</h1>
```

### Motion and accessibility for this part

- **One entrance:** stickers pop in once on load (`scale(.8)` to `1`, `--ease-pop`, 400 ms, staggered by 60 ms). On hover or press a sticker may wiggle by ±3°. No idle loops.
- Respect `prefers-reduced-motion`: show stickers in place with no animation.
- Decorative art is `aria-hidden="true"`. An illustration that carries meaning (an empty state, a 404) gets `role="img"` and an `aria-label`.
- A face is never the only signal. Status always has a text label.
- **Sticker pack (community):** export Ping, Pixel, Quad, Delta, Pulse and the six faces as 512 × 512 px transparent WebP files for WhatsApp and Telegram. Check each platform's current size limits before publishing.

---

## 22. Open items and assets to request

1. **Vector logo (SVG):** icon, wordmark and full lockup. The current files are raster.
2. **Reversed lockup (cream wordmark)** for ink backgrounds and the footer.
3. **Wordmark font name,** if one exists, to confirm the Fredoka match.
4. **Favicon set:** 32, 180 and 512 px from the transparent icon. Provide an SVG favicon if possible.
5. **Open Graph / social card template** at 1200 × 630, based on the launch post composition.
6. **Photography:** event photos with release permission.
7. **Individual SVG files** for every element in sections 17–21, plus the **sticker pack** (512 × 512 WebP).
8. **Illustrator review** of the cast and faces, to refine proportions and add more poses (waving, holding a laptop, celebrating).
9. **Confirm proposals:** the audience-to-shape mapping (section 7), clear space and minimum sizes (section 2), the text-safe ink colours (section 3.3), the one-page events structure with inline detail panels (section 10), the deferred list (section 10.3) and the character names Ping, Pixel, Quad, Delta and Pulse (section 17).
