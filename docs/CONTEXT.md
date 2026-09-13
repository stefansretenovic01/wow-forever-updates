# Project context

Why this project exists, what was decided, and what is still unreliable.
Written for whoever picks this up next — including future agent sessions, which
start with no memory of the conversations that produced any of it.

`CLAUDE.md` is the short version and loads automatically. This file is the long
version: the reasoning, the rejected options, and the current state of the data.

---

## 1. What this is

A talent calculator for a **newly announced version of World of Warcraft**. It
was announced shortly before this project started (September 2026) and has no
API, no database dump and no third-party tooling. Every number in
`src/data/classes/` was read off a phone recording of the game UI, frame by
frame.

It targets the Classic class roster: the nine classes that existed before Death
Knights. It is not Classic itself — see §3.

## 2. What the product is meant to be

From the original brief, with the reasoning where it isn't obvious:

- **The calculator is the landing page.** No hero, no marketing copy, no call to
  action. The only decision on arrival is which class, so the home page is a
  grid of nine class cards and nothing else. This was explicit and it is worth
  defending — a hero section here would be pure obstruction.
- **Two navigation tabs: Talents and Feedback.** Feedback is a single button that
  opens a tweet to `@Sreti0x`. Not a form, not an email link.
- **Clean, not minimal, not game-themed.** The instruction was "nice clean
  visuals without too much overdone, but not minimalistic… not specifically
  World of Warcraft designed." So: no parchment, no gold filigree, no stone
  frames. It reads as a dense dark tool. Class colour is the one concession to
  the subject matter, and it is confined to identity, never to state. Details in
  `docs/DESIGN-BRIEF.md`.

### Features that were decided in or out

| Feature | Decision |
|---|---|
| Shareable build link | **In.** The URL is the state; see `CLAUDE.md`. |
| Talent order sidebar | **In.** Shows the order points were spent and the level each is earned at. |
| Required level, derived | **In.** `9 + pointsSpent`, read-only. |
| Level selector | **Out, explicitly.** The level is an *output*, not an input — "if someone only spends 31 points, he is level 40". |
| Embed code | **Out** for v1. |
| Wowhead icon hotlinking | **Out.** Icons are local files, supplied by hand. |

The order sidebar is not decoration — it is the reason the rules engine insists
a build be *reachable in order* rather than merely valid. See `CLAUDE.md`.

### Working arrangement

The `design-studio` skill's default is that it writes a spec and the user writes
the app. **For this project that was overridden: Claude writes the application
code.** The design direction still came through that skill, and its output lives
in `docs/DESIGN-BRIEF.md`.

## 3. What is known about the game version

Learned from the recordings, not from documentation. Treat as observed fact.

- **It is not vanilla.** Tree names differ (Priest's third tree is *Shadow
  Magic*, not *Shadow*), and the trees contain abilities that postdate Classic:
  Penance, Prayer of Mending, Binding Heal, Divine Aegis, Shadowform, Power
  Infusion, Devouring Plague, Shadow Word: Death, Ice Lance, Fingers of Frost.
  Roughly "Classic structure, later-expansion spell list".
- **Numbers differ from vanilla too.** Priest's Shadow Focus gives 1% hit per
  rank where vanilla gives 2%. Do not fill gaps from memory of any WoW version —
  if the video doesn't show it, flag it.
- **Grid is 4 columns, up to 7 rows.** Rows are ragged and may have interior
  gaps.
- **Row 1 costs nothing.** Its talents are spendable at zero points and render
  unlocked in game.
- **5 points per tier**, so row *R* needs `(R-1) × 5` points in that tree.
- **51 points at level 60, first point at level 10.** Confirmed arithmetically:
  the recordings show a level 38 character with 29 unspent points, and
  38 − 29 = 9, so `level = 9 + spent`.

These last three live in `CLASSIC_RULES` in `src/data/types.ts` as per-class
fields, precisely because the version is unreleased and may change them. A rule
change should be a data edit, not a code edit.

## 4. Current state

Run `npm test` for the truth; this is the narrative version.

| Class | Data | Confidence |
|---|---|---|
| Priest | Transcribed | Good. First class done; all flagged values since verified. |
| Mage, Paladin, Shaman, Warlock, Warrior | Transcribed | Good. Every open question answered in game on 2026-09-13. |
| Druid, Hunter, Rogue | Not started | No recording yet. |

### Druid used to be fabricated, and was deleted

`src/data/classes/druid.ts` was written before any video existed, purely as a
shape reference so the rules engine and layout had something to render — vanilla
names, invented numbers. It rendered like any other class, which made it easy to
mistake for transcribed data, so it was removed rather than left in place to be
patched later. Druid now shows the same "Talent data coming soon" empty state as
Hunter and Rogue, and needs transcribing from scratch when a recording exists.

It was also the fixture the URL codec tests ran against. Those now build their
own synthetic class, so correcting a rank in `data/classes/` can't turn the
codec suite red.

### Flagged values — all resolved

Every transcription originally carried `EXTRAPOLATED` comments where a rank
value was inferred rather than read: 64 of them across six classes. All were
checked in game on 2026-09-13 and none remain. Where a value or its scaling
changed, the talent now carries a `CONFIRMED` comment recording what it used to
be; where a value was reasoned across from a confirmed one rather than observed
directly, it carries `DERIVED`. The per-class files in `docs/questions/` are the
record of what was asked.

Two things that came out of it are worth knowing, because they contradict what
the transcription process assumed:

- **The rank tables are hand-authored, not generated.** Some are plainly linear
  (Improved Channeling, 20/40/60/80/100), others are a round total divided and
  displayed rounded (Improved Scorch is 33/66/**100**, not 33/66/99; Meditation
  is 17/33/**50**, not 17/34/51). Neither rounding rule explains the other, so a
  value can only be settled by reading it, never by arithmetic alone.
- **Not every number in a tooltip scales.** Enrage's proc chance is flat at 30%
  while its damage grows; Redoubt's chance is flat; Aftermath's Daze is flat;
  Improved Stormstrike scales two of its three numbers. Before this pass all 51
  multi-value talents assumed everything scaled, and roughly a quarter of them
  were wrong.

### Not verified

- **No browser pass.** The sessions that built this had no browser tool, so the
  UI has never been seen rendered by the agent that wrote it. The 360px layout
  and the prerequisite-arrow geometry are unverified by anything but reasoning.
- **Per-talent icons do not exist.** Every talent carries `icon: ''`, which
  renders the talent's initials. Class and spec icons are real.

## 5. Decisions you might otherwise reopen

Each of these had a live alternative that was considered and rejected.

**Hash routing, not history routing.** The build is a static bundle intended for
any file host. `BrowserRouter` would need server rewrites or a `404.html` hack;
`#` URLs also match the convention of every other talent calculator.

**Radix tooltip directly, not `npx shadcn add tooltip`.** The shadcn generator
rewrites `index.css` with its own token scheme, which collides with the `@theme`
block. The wrapper in `components/ui/Tooltip.tsx` is ~30 lines and keeps the
tokens intact. Radix is kept for the genuinely hard part: collision-aware
positioning and opening on keyboard focus.

**No toast library.** Copy-link uses a two-second inline `Copied` state. One
dependency avoided for one interaction.

**Class colour never signals talent state.** It signals identity only. Priest's
`#E6E6E6` on a maxed tile read as a glowing call to action; state now uses a
fixed green (`--color-available`) and orange (`--color-maxed`) that behave the
same on every class.

**Tree backgrounds are the vanilla art, and were reversed into.** The design
brief had ruled tree art out as decoration that costs contrast. It was asked
for anyway — the panels read austere without it — so the 27 Classic
talent-frame paintings now sit behind the grids, sourced from Wowhead's CDN
(`wow.zamimg.com/images/wow/talents/backgrounds/classic/<tabId>.jpg`, 300×331,
25–45KB each) and committed under `assets/spec-backgrounds/`. They are
Blizzard art; no licence was checked, which is the same footing as the class
and spec icons already in the repo.

The tab-id → spec mapping is not served by the talent calculator — it is
client-rendered and ships no id table — so it was first recovered from the DBC
ids and checked by looking at all 27 paintings, which settles 25 of them on
sight (a library for Arcane, a volcano for Fire, Stormwind for Protection).
The two that art alone cannot settle are Shaman **Elemental (261)**, a violet
storm, and **Enhancement (263)**, lightning over a canyon.

Both were then **confirmed from data**, while sourcing talent icons: Wowhead's
Classic per-class spell listings tag every talent spell with its `talentspec`
id, and 261 carries Convection, Concussion and Call of Flame while 263 carries
Enhancing Totems and Elemental Weapons. All 27 assignments are right. If a
background ever does look wrong, the fix is to swap two filenames in
`assets/spec-backgrounds/` and re-run `npm run assets` — nothing references
them by anything but the spec icon's slug.

**Talent icons were matched by name, never by eye.** Two automatic passes over
Wowhead, both keyed on the talent's name: the 1.12 talent of that name in the
same class (217), then the modern spell of that name where the name is a later
borrowing — Lava Burst, Hot Streak, Penance (28). A same-name hit with no class
breadcrumb was **rejected**, which is the rule worth keeping: `Pandemic` matches
a Death Knight spell and `Vitality` a shield enchantment, and a plausible-but-
wrong icon is worse than initials, because nobody will ever re-check it. The 70
that found nothing are in `docs/questions/talent-icons.md` with candidates.

**Two colours deviate from canonical, for contrast.** `#EF4444` scored 4.16:1
and Shaman's `#0070DD` scored 3.25:1 against the card background. They are
`#F87171` and `#2E9BF0`. Re-measure before changing any colour — against
`bg-card/92` over the background art, not against a solid.

**A per-talent level requirement needs no schema field.** Paladin's Twist of
Light is the only talent whose tooltip carries one — *Requires Level 40* — and
adding `requiresLevel` to `Talent` plus a gate in `rules.ts` would touch every
class for it. It isn't needed: the talent sits at Retribution row 7, so its tier
gate already demands 30 points in the tree, which is level 39, and spending the
31st point to take it puts the character at exactly level 40. The requirement
can never bind, so it stays description text. Re-derive this before adding the
field for some future talent — a shallower one could genuinely bind.

**Class data is auto-discovered.** `src/data/roster.ts` globs
`src/data/classes/*.ts`. This exists so several agents can transcribe different
classes simultaneously without all editing one registry file. Don't reintroduce
a manual list.

**Tailwind only.** Inherited constraint: the component registries this design
workflow draws on all emit Tailwind class strings, so any other styling system
forfeits copy-paste from them.

## 6. Mistakes already made here

Recorded so they aren't repeated.

**Refunding a point wiped the whole tree.** `canRefund` checked only that the
tree was valid at rest — every talent's tier requirement satisfied by the final
total. That admits builds no player could assemble, the URL codec found no legal
order for them, and `decodeBuild` treated that as a corrupt link and reset to
empty. Fixed by checking reachability. `src/talents/__tests__/regression.test.ts`
guards it.

**A data-integrity test gave a false failure.** "Every talent is reachable" was
implemented as "fill the tree greedily and see what you get". Several trees hold
more points than a character has — Mage's Frost tree holds 52 below its last row
— so the fill exhausted the 51-point budget before reaching the capstone and
reported good data as broken. The check now asks whether *some* build within
budget contains the talent.

**A blocked cursor was shown by accident, not by rule.** Maxed talents that
couldn't be refunded showed `cursor-not-allowed` only because spending was also
impossible; a 2/3 talent in the same situation showed a normal pointer. The rule
is now explicit.

**An asset lied about its format.** `assets/images/background.jpg` is an AVIF
file. Served under the `.jpg` name it would get the wrong `Content-Type`, so
`scripts/sync-assets.mjs` now reads magic numbers and writes the real extension.

**A transcription assumption didn't hold for every video.** The guide said all
tooltips read at rank 0. The Paladin recording had 21 points already spent in
Holy, so nine tooltips read at their *final* rank and had to be divided down
rather than multiplied up. Always check the per-tree spent badge first.
