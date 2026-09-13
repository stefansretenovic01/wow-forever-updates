# Shaman transcription — open questions (RESOLVED 2026-09-13)

> All questions below were answered in game on 2026-09-13 and applied to
> `src/data/classes/shaman.ts`. Kept as the record of what was asked and why.

From transcribing `assets/talent-videos/shaman.mp4` into
`src/data/classes/shaman.ts`. Timestamps are seconds into that video, so you can
scrub straight to the tooltip.

Everything here is already in the data file — transcribed literally, or marked
with an `EXTRAPOLATED` comment, or (in one case) left out with a comment saying
why. Nothing below blocks the class from rendering; `npx tsc -b` is clean and
all nine shaman data tests pass. These are corrections to make later.

Tree order and counts as transcribed: Elemental Combat 16, Enhancement 18,
Restoration 15 (+1 missing). 49 talents total, 7 prerequisite arrows.

---

## 1. One talent the recording never shows — Restoration row 1, col 2

The blocking gap, and the only one.

The icon is there in every clean frame of the Restoration tree, next to Tidal
Mastery, so the talent exists. But the recording opens at t=0 already panning,
and by t=0.25 s the Tidal Mastery tooltip (row 1, col 3) is up. The cursor then
snakes down the tree and never comes back. A 4 fps re-cut of 0–3 s shows no
tooltip for that cell in any frame.

So its **name, rank count and description are all unknown** — not just a number
inside a known tooltip. I left it out of `talents[]` rather than invent one,
because a placeholder `id` would immediately be encoded into any shared build
link and renaming it later breaks every one of those links.

**Question:** can you hover that one talent for ~2 seconds and send a clip, or
read the tooltip off in game? It's the only thing stopping Restoration being
complete.

Consequence while it's missing: Restoration renders with a hole at row 1 col 2,
and the tree caps at 46 points instead of whatever it should be.

---

## 2. Is linear extrapolation actually right for this version?

The guide says every tooltip is at rank 0, so the number shown is the rank-1
value, and ranks 2+ get extrapolated linearly. I followed that everywhere. Eight
talents came out looking wrong, and they're all wrong in the same direction — an
odd rank-1 value that doesn't land on a round number at full rank.

| Talent | Cell | Video | Rank 1 → full rank |
|---|---|---|---|
| Improved Stormstrike | Enh 5,3 | ~46 s | `50% \| 50% \| 50%` → `100% \| 100% \| 100%` |
| Mental Dexterity | Enh 2,2 | ~33 s | 33% of Int → 99% |
| Elemental Weapons | Enh 3,1 | ~36 s | Windfury 13% → 39% |
| Eye of the Storm | Ele 4,2 | ~70 s | 23% → 69% |
| Elemental Alacrity | Ele 6,3 | ~77 s | 0.17 sec → 0.51 sec |
| Elemental Reach | Ele 5,1 | ~75 s | `3 \| 8` yd → `6 \| 16` yd |
| Healing Focus | Resto 3,2 | ~11 s | 23% → 69% |
| Mindfulness | Resto 2,1 | ~9 s | 17% → 51% |

Look at the shape of those: 23→69, 23→69, 0.17→0.51, 33→99. Every one of them
lands one step short of a round 70 / 0.5 / 100. That is what you'd expect if the
game's real table is `[23, 46, 70]` rather than `[23, 46, 69]` — i.e. the last
rank is rounded up, not strictly linear.

**Question:** rather than checking eight talents, can you put **one point** into
any 3-rank talent above (Healing Focus is easiest, it's row 3 of Restoration) and
tell me what rank 2 reads? If rank 2 is 46% the middle ranks are linear and only
the top rank needs rounding up, and I can fix all eight mechanically. If rank 2
is something else, the whole class needs its ranks re-derived and the guide's
"extrapolate linearly" rule needs a caveat.

Two of these are worse than merely odd:

- **Improved Stormstrike** — all three numbers read 50% at rank 1, so doubling
  puts two separate proc chances at a guaranteed 100%. Almost certainly wrong.
- **Elemental Reach** — +16 yards on Flame Shock at 2/2 is a very large number
  for a two-point talent.

---

## 3. Elemental Combat only holds 46 points. Intended?

Maximum points per tree, as transcribed:

| Tree | Max points |
|---|---|
| Elemental Combat | 46 |
| Enhancement | **51** |
| Restoration | 46 + the missing talent |

Enhancement landing on exactly 51 — the full budget — looks deliberate. If the
missing Restoration talent turns out to be 5 ranks, Restoration is 51 too, and
then Elemental Combat is the odd one out by five points.

That smells like I misread a `maxRank` somewhere in Elemental Combat. The place
five points could hide is the four single-rank talents in that tree, each of
which I read as `Rank 0/1`:

| Talent | Cell | Video |
|---|---|---|
| Elemental Focus | Ele 3,2 | ~68 s |
| Call of Thunder | Ele 4,3 | ~71 s |
| Earthbound | Ele 5,4 | ~72 s |
| Lava Burst | Ele 7,2 | ~78 s |

All four read clearly as 0/1 to me, and Lava Burst and Earthbound are obviously
capstone-style abilities, so I don't think any of them is really 0/5.

**Question:** is 46 correct for Elemental Combat, or should the three trees each
hold 51? If they should match, one of those four is misread and I'd like to know
which before changing it.

---

## 4. Rules constants I can't verify from the video

`shaman.ts` uses `CLASSIC_RULES` — 51 total points, 5 points per tier, first
point at level 10 — because that's the shared default, not because the recording
shows it.

The character in the recording had **29 unspent talents**, not 51, so nothing on
screen confirms the total. Tier gating is never demonstrated either, since no
points are ever spent.

**Question:** confirm 51 / 5 / 10 for this version. If the tier step isn't 5, the
reachability maths in the data test is checking the wrong thing for every class,
not just Shaman.

---

## 5. "Time Left: 39 min" — was this recorded under a temporary effect?

The recording shows the talent panel in two different states:

- **Restoration frames (0–24 s):** window titled `Zul'Alai`, with a search box
  and an `Unspent Talents 29` counter.
- **Enhancement and Elemental frames (26–81 s):** a `Time Left: 39 min` banner,
  a `Talents` header, an `Apply Changes` button, and `Primary ✓ / Secondary 🔒`
  tabs.

I assumed both are the same talent data seen through two entry points, and
transcribed them the same way.

**Question:** is `Time Left: 39 min` a timed zone or event buff? If it can modify
tooltip values, the Enhancement and Elemental numbers I read may be inflated or
reduced relative to the base table, and those two trees would need re-recording
outside it. The Restoration numbers were captured without that banner, which is
what makes the difference worth asking about.

---

## 6. Smaller confirmations

None of these are blocking; they're places I want a second pair of eyes.

**Tree name.** The first tree is captioned **Elemental Combat** in game, not
"Elemental". I used the full name, with id `elemental-combat`, matching the way
Druid's `feral-combat` and Priest's `shadow-magic` are already handled. Say if
you'd rather the picker showed the short name.

**Two similar Enhancement names.** `Mental Dexterity` (row 2, col 2, ~33 s, AP
from Intellect) and `Mental Quickness` (row 5, col 2, ~47 s, spell damage from
Intellect) are two distinct talents in the same tree. Both tooltips are sharp and
I'm confident they aren't the same one read twice, but it's an easy mistake to
make and worth a glance.

**Improved Reincarnation** (Resto 2,4, ~3 s) carries three numbers —
`10 min / 2% / 10%` at rank 1, so `20 min / 4% / 20%` at 2/2. Knocking 20 minutes
off the Reincarnation cooldown is a big effect for a two-point talent; worth
confirming alongside §2.

**Water Shield** (Resto 3,3, ~12 s) reads `Rank 0/1` and restores 2% of maximum
mana per globe. Single-rank is plausible here, but Water Shield has historically
been a multi-rank trainer spell, so confirm the talent itself really is 1 point.

---

## What I'm confident about

To save you re-checking things that don't need it:

- Grid positions and the 7 prerequisite arrows. Every arrow was read off at
  least two frames, and the reachability test would fail if a row number were
  wrong.
- Tree order left-to-right: Elemental Combat, Enhancement, Restoration. The
  camera pans right-to-left across all three, so the ordering is directly
  observed, not assumed from the old game.
- The three ragged rows: Enhancement has no talent at row 3 col 2, Elemental
  Combat has none at row 5 col 3, and both trees' long arrows skip those empty
  cells. Restoration row 5 holds only cols 2 and 3.
- Every talent name and description not listed above. Where a tooltip ran off
  the right edge of frame (Improved Reincarnation, Earthbound) I found a later
  frame where the camera had panned and the full text was visible.
