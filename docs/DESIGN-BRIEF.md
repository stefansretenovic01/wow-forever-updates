# Talent Calculator — Design Brief

Stack: Vite 8 · React 19 · Tailwind v4 · Motion 13 · react-router 7 (hash)
Generated: 2026-09-13 · Source: ui-ux-pro-max + design-studio

## 1. Direction

A dense, dark planning tool that gets out of the way. Every bit of colour is
load-bearing: green means "points in here", orange means "finished", grey means
"you can't take this yet". The only decoration is the background art, blurred
and dimmed; it stays clearly visible, which is why every piece of text sits on
a translucent surface rather than on the art — see §6.

Style: **Dark Mode (OLED)** from ui-ux-pro-max (variance 4 / motion 4 /
density 8). The pattern the search returned alongside it — *FAQ/Documentation
Landing* — was rejected outright: it assumes a hero and a search bar, and the
brief here is explicitly no hero, calculator immediately. Game-themed styling
(parchment, gold filigree, stone frames) was also rejected: the product is a
spreadsheet with icons, and dressing it up costs scannability.

Reference points:

- **Wowhead talent calculator** — take the grid mechanics and the tier/arrow
  vocabulary, leave the chrome.
- **Linear** — take the restraint: one accent, hairline borders, mono numerals.
- **Vercel dashboard** — take the card-on-dark elevation model, borders over
  shadows.

## 2. Tokens

### Colour

Dark only. A light mode would fight the icon art, which is uniformly dark and
saturated, so `color-scheme: dark` is set and no light variants exist.

| Token | Value | Use |
|---|---|---|
| `--color-background` | `#0F172A` | Page background |
| `--color-surface` | `#151D30` | Panel headers, hover fills |
| `--color-card` | `#1B2336` | Cards, tree columns, tooltips |
| `--color-muted` | `#272F42` | Tile backing, icon fallback |
| `--color-border` | `#334155` | Hairlines, dividers |
| `--color-border-strong` | `#475569` | Tile frames, button borders |
| `--color-foreground` | `#F8FAFC` | Body text |
| `--color-muted-foreground` | `#94A3B8` | Secondary text, focus ring |
| `--color-available` | `#22C55E` | Talent holds points, not yet maxed |
| `--color-maxed` | `#F0A22E` | Talent at full rank; met prerequisite arrows |
| `--color-destructive` | `#F87171` | Unmet requirements |
| `--color-class` | per class | Class identity only — never talent state |
| `--color-coffee` | `#FFDD00` | Buy Me a Coffee button fill, brand-exact |

`--color-class` is rebound on the calculator root and is reserved for class
*identity* — the class heading, point totals, the active tile ring in the class
strip, and the page wash. It deliberately does **not** signal talent state:
Priest's near-white `#E6E6E6` read as a glowing call to action on maxed tiles,
so build state uses the fixed green/orange pair instead, which stays legible on
every class.

| Class | Value | Class | Value |
|---|---|---|---|
| Druid | `#FF7C0A` | Rogue | `#FFF468` |
| Hunter | `#AAD372` | Shaman | `#2E9BF0` |
| Mage | `#3FC7EB` | Warlock | `#8788EE` |
| Paladin | `#F48CBA` | Warrior | `#C69B6D` |
| Priest | `#E6E6E6` | | |

Contrast against an opaque `--color-card` `#1B2336`. Panels are actually
`bg-card/92` over the background art, which lifts the surface slightly — the
worst pairing under those real conditions is Warlock at 4.69:1, computed in §6:

- body `#F8FAFC` → **14.98:1**
- secondary `#94A3B8` → **6.11:1**
- available `#22C55E` → **6.88:1**
- maxed `#F0A22E` → **7.40:1**
- destructive `#F87171` → **5.66:1** (was `#EF4444` at 4.16 — failed, replaced)
- worst class colour, Warlock → **5.06:1**
- Shaman is **not** canonical `#0070DD`, which scores 3.25:1. Lightened to
  `#2E9BF0` → 5.27:1.
- `--color-coffee` is measured differently to the rest: it is a solid fill, not
  a colour on a panel. Its label is `--color-background` `#0F172A` on the
  yellow → **13.26:1**. Kept brand-exact so the button is recognisable.

### Type

| Role | Family | Size | Weight | Line height |
|---|---|---|---|---|
| Page title | IBM Plex Sans | 24px | 700 | 1.2 |
| Panel heading | IBM Plex Sans | 14px | 600 | 1.4 |
| Body | IBM Plex Sans | 16px | 400 | 1.5 |
| Tooltip body | IBM Plex Sans | 14px | 400 | 1.6 |
| Label / caption | IBM Plex Sans | 12px | 400 | 1.4 |
| **All numerals** | JetBrains Mono | 11–18px | 700 | 1.15 |

Mono on every number — rank badges, tree totals, required level, order levels —
with `tabular-nums`, so columns of figures line up and `3/5` never reflows into
`10/10`. That single choice carries most of the grid's legibility.

Loaded from Google Fonts with `preconnect` and `display=swap` in `index.html`.

### Space & shape

Scale: 4 / 8 / 12 / 16 / 24 / 32. Radius: `--radius-tile` 6px,
`--radius-card` 10px. Talent tile `--cell` 53px with `--gap` 15px.

The tree card was scaled up ~10% from its first pass (`--cell` 48px, `--gap`
14px): the tile art and the rank badge both read small once real spec
backgrounds went in behind them. Only two numbers, set on the calculator root,
drive the grid; the panel chrome that had to follow them by hand is the header
icon (`size-[1.9rem]`), its title and point count (`text-[0.95rem]`), the reset
control (`size-[1.1rem]`), the body padding (`p-[1.1rem]`), the rank badge
(`text-[0.75rem]`, `min-w-[1.76rem]`) and the initials fallback
(`text-[0.77rem]`). Anything else in the app kept its size.

Elevation is borders, not shadows. The exceptions are the tooltip
(`shadow-2xl shadow-black/60`) and the coffee button (`shadow-lg
shadow-black/40`), both of which genuinely float over content. Tiles carry
no glow at all — a maxed tile is a finished state, and glow reads as an
invitation to click.

### Drop-in block

Lives verbatim in `src/index.css` under `@theme`. That file is the source of
truth; the table above is the explanation.

## 3. Layout

Breakpoints: 375 / 768 / 1024 / 1280 / 1440. Container max-width 1600px.

```
Nav (sticky, blurred)  — "Talent Calculator" · Talents · Feedback
────────────────────────────────────────────────────────────────
ClassStrip             — 9 icon tiles, always visible
BuildSummary           — class name · spent · split · required level · actions
────────────────────────────────────────────────────────────────
Tree | Tree | Tree     | TalentOrder
```

- below 1024px: trees stack vertically, each keeping its own header and grid
- below 1280px: the order sidebar drops beneath the trees, full width
- each tree scrolls horizontally inside its card rather than shrinking the
  tiles, so a 4-column grid never falls below the 44px touch-target floor

## 4. Motion spec

Tokens used, all from `references/motion.md`: `instant` 0.1s, `fast` 0.15s,
`base` 0.25s, `slow` 0.4s; easing `standard` and `enter`; springs `snappy`
and `smooth`.

| Surface | Trigger | Animation | Transition |
|---|---|---|---|
| Talent tile | point spent | `scale: [1, 1.08, 1]` | spring, bounce 0, visualDuration 0.2 |
| Talent tile | state change | border colour | 0.15s `standard` |
| Tooltip | hover or focus | fade + 4px rise | 0.15s `enter`, 200ms open delay |
| Order row | added / removed | fade + 8px slide, `layout` | spring, bounce 0.15, visualDuration 0.35 |
| Tier unlock | tier threshold met | opacity 0.45 → 1, grayscale off | 0.25s `standard` |
| Home grid | first paint | `y:16, scale:0.92` → rest, stagger 0.05s | 0.4s `enter` |
| Page wash | class change | background cross-fade | 0.4s `standard` |
| Coffee button | 15s after load, then every 60s | 3 decaying hops, `y` to -26px, squash/stretch + ±5° tilt off `origin-bottom` | 1.1s, per-segment `easeOut`/`easeIn` |

Focal animation: **the tile pop on spend.** One per screen, and deliberately
absent on refund — undo shouldn't celebrate.

The coffee button is the one animation nothing on screen triggers, so it is
the one that is skipped entirely under reduced motion rather than shortened —
there is no user action left un-acknowledged by dropping it.

Reduced motion: `useReducedMotion()` branches in `TalentTile` and
`TalentOrder`, where Motion drives the values, plus a global
`prefers-reduced-motion` block in `index.css` that flattens every CSS
transition. Both are needed — the CSS rule cannot reach Motion's inline styles.

## 5. Components to pull

| Need | Registry | Component | Install |
|---|---|---|---|
| Tooltip positioning | Radix (shadcn's own dependency) | `@radix-ui/react-tooltip` | `npm i @radix-ui/react-tooltip` |
| Icons | lucide | `RotateCcw`, `Link2`, `Check` | `npm i lucide-react` |

Radix is used directly rather than through `npx shadcn add tooltip`, because
the shadcn generator rewrites `index.css` with its own token scheme, which
would collide with the `@theme` block above. The wrapper in
`components/ui/Tooltip.tsx` is about 30 lines and keeps the tokens intact.

Built by hand, since no registry covers them:

- **TalentTile** — the five-state tile (locked / available / partial / maxed /
  budget-capped) with its rank badge.
- **TalentArrow** — prerequisite arrows drawn with `calc()` against `--cell`
  and `--gap` rather than a measured SVG overlay, so they survive a tile-size
  change at a breakpoint with no resize observer.
- **BuildSummary**, **TalentOrder**, **ClassStrip**.

## 6. Backgrounds and assets

The page background is `assets/images/background.jpg` — a bright cloudscape,
which is the problem: untreated it makes the whole site read as light mode. It
is handled in two fixed layers behind the content, so the body's
`background-color` still paints beneath both and remains the fallback.

```css
/* Layer 1 — the art. Overscan past the viewport, because blur feathers the
   edges and would otherwise leave a pale rim. */
body::before {
  position: fixed; inset: -4rem; z-index: -2;
  background: url('/images/background.avif') center / cover no-repeat;
  filter: blur(11px) brightness(0.72) saturate(0.88);
}

/* Layer 2 — the tint that guarantees legibility, plus the class wash. */
body::after {
  position: fixed; inset: 0; z-index: -1;
  background:
    radial-gradient(60rem 40rem at 50% -10%,
      color-mix(in oklab, var(--color-class) 9%, transparent), transparent 70%),
    linear-gradient(to bottom,
      color-mix(in oklab, var(--color-background) 42%, transparent),
      color-mix(in oklab, var(--color-background) 54%, transparent));
}
```

The tint is light on purpose, so the art actually reads. The consequence is
that **the backdrop is no longer dark enough to carry text on its own** — over
the brightest cloud it lands around `rgb(101,108,119)`, where secondary text
would be 2.2:1.

So nothing textual sits directly on it. Every panel uses
`bg-card/92 backdrop-blur-sm`, and the two elements that were previously loose
over the background were moved onto surfaces:

- the Home intro line became a pill (`rounded-full bg-card/92`)
- the class-name heading moved inside `BuildSummary`; `Calculator` keeps an
  `sr-only` `<h1>` so the heading order is unchanged

Measured against the brightest cloud highlight (`~#EBF2FA`) with the lightest
tint stop, the worst text/surface pairing in the app is Warlock's `#8788EE` on
`bg-card/92` at **4.69:1**, and body text is **13.87:1**. Both clear AA. Every
other class colour and state colour scores higher.

Fully opaque panels were tried first and rejected: they left the image visible
only in the page gutters, which read as a disconnected border rather than a
background.

### Tree background art

Each tree carries the vanilla talent-frame painting for its specialisation —
the library for Arcane, the volcano for Fire, Duskwood for Affliction. The
files are the 300×331 versions Wowhead serves for Classic, one per spec, in
`assets/spec-backgrounds/`.

They are keyed by the **same slug as the tree's spec icon**, so `TalentTree`
derives the background from `tree.icon` and no talent data changed to add
them. A spec with no file just renders the plain card. Unlike `TalentIcon`
there is no extension probing: these are decorative, and probing would mean
mounting a broken `<img>` per tree to discover it.

Two layers inside the card body, below the header:

```css
/* Layer 1 — the painting, scaled to cover the grid. */
opacity: var(--tree-art-opacity);           /* 0.58 */
filter: blur(var(--tree-art-blur))          /* 3px  */
        saturate(var(--tree-art-saturate)); /* 0.85 */

/* Layer 2 — the scrim, heaviest at the top and bottom edges where the art
   would otherwise fight the panel border. */
background: linear-gradient(to bottom,
  color-mix(in oklab, var(--color-background) var(--tree-art-tint-edge), transparent),   /* 46% */
  color-mix(in oklab, var(--color-background) var(--tree-art-tint-mid), transparent) 40%,/* 28% */
  color-mix(in oklab, var(--color-background) var(--tree-art-tint-edge), transparent));
```

The art sits behind the **grid only**. The header is the one piece of text in
the panel and `bg-surface/80` is not opaque enough to carry it over a painting,
so the art starts below it. The layers belong to a wrapper around the
horizontal scroller rather than to the scroller itself, so a narrow viewport
slides the grid across a fixed painting instead of dragging it along.

Contrast was re-measured for all 27 backgrounds, compositing each one's
brightest pixel (after a downscale standing in for the 3px blur) over
`bg-card/92` on the brightest page backdrop, then the scrim's lightest stop.
The only text over the art is inside a rank badge, which carries its own
`bg-background/95`. Worst case of the 27 (Elemental Shaman): badge secondary
text **6.62:1**, badge body text **16.22:1**, badge against the surface behind
it **4.10:1**. Every background clears AA.

What breaks first here is *state*, not text. Past roughly `--tree-art-opacity`
0.45–0.6 the art starts to carry as much contrast as the `opacity-45 grayscale`
that marks an unavailable tile, and the dim stops reading as dim — that, not
legibility, is the ceiling on these numbers.

Icons and images are copied out of `assets/` by `npm run assets`
(`scripts/sync-assets.mjs`), which normalises filenames to the slugs the data
uses and **sets the extension from the file's magic number, not its name** —
the background arrived as an AVIF called `background.jpg`, which would have been
served with the wrong `Content-Type`. `TalentIcon` additionally probes
`.jpg` / `.png` / `.webp` at runtime, so swapping an icon's format needs no data
edit. Tree backgrounds land in `public/backgrounds/` under the same `spec-`
prefix.

Per-talent art is in for 245 of the 315 talents, matched to the game's own icon
by talent **name** — first against the 1.12 talent of that name in the same
class, then against the modern spell of that name where this version borrowed a
later one. The other 70 keep `icon: ''` and render as initials, which is the
designed fallback rather than a gap; `docs/questions/talent-icons.md` lists them
with candidates. Two tests guard the slugs: every non-empty icon and every tree
background must have a file in `public/`.

## 7. Snippets

Only one is non-obvious — the rank-up pop, which needs `useAnimate` rather than
an `animate` prop because it fires on a value *increase*, not on a state the
component can express declaratively:

```tsx
const [scope, animate] = useAnimate<HTMLButtonElement>()
const reduceMotion = useReducedMotion()
const previousRank = useRef(rank)

useEffect(() => {
  if (rank > previousRank.current && !reduceMotion && scope.current) {
    animate(scope.current, { scale: [1, 1.08, 1] },
      { type: 'spring', bounce: 0, visualDuration: 0.2 })
  }
  previousRank.current = rank
}, [rank, reduceMotion, animate, scope])
```

Keying the tile on `rank` instead would remount the `<img>` and flash the icon.

## 8. Build order

1. Tokens, fonts, hash router — done
2. Data model, rules engine, URL codec, tests — done
3. Tile, tree, tooltip, arrows — done
4. Summary bar and order sidebar — done
5. Home grid, nav, feedback — done
6. Real talent data per class — pending
7. Icon files into `public/icons/` — pending

Checklist before shipping:

- [x] Contrast verified at rendered sizes (two colours changed as a result)
- [x] Keyboard path through every interactive element, visible focus ring
- [x] `prefers-reduced-motion` honoured in CSS and in Motion
- [x] 44×44px minimum touch targets (tiles 53px, buttons `min-h-11`)
- [x] No CLS from fonts (`display=swap`, no hero media)
- [ ] Tested at 360px wide — needs a real browser pass
- [ ] Icon files present, fallback path exercised

## 9. Open questions

- **Right click to refund** is the genre convention but has no discoverable
  affordance. Currently documented in the tooltip footer. A modifier-click or
  a small minus control on hover would be more obvious; not added yet because
  it competes with the rank badge for the same corner.
- **Icon naming.** The data uses slugs like `spell-nature-starfall`, matching
  the usual asset naming. If the supplied files use a different convention,
  only the `icon` fields change — `iconUrl()` in `lib/utils.ts` is the single
  place the path is built.
- **Tree background art.** Was skipped as decoration that costs contrast; now
  in, because austere was the complaint. See §6 for the treatment and the
  measured figures. The costs are real but paid: one 25–45KB image per tree,
  and a ceiling on how far the art can come up before dimmed tiles stop
  reading as dimmed.
