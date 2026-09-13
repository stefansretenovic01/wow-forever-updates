# Warlock transcription — open questions (RESOLVED 2026-09-13)

> All questions below were answered in game on 2026-09-13 and applied to
> `src/data/classes/warlock.ts`. Kept as the record of what was asked and why.

From transcribing `assets/talent-videos/warlock.mp4` into
`src/data/classes/warlock.ts`. Timestamps are into that video, so you can jump
straight to the tooltip rather than hunt for it.

Everything here is already in the data file, either transcribed literally or
marked with an `EXTRAPOLATED` / `UNREAD` comment. Nothing is blocked on these
answers — they are corrections to make, not gaps that stop the class rendering.
All 52 talents are placed, all 9 integrity checks pass.

---

## 1. One number the recording never showed

**Demonic Brand** — Demonology row 4, col 4, ~32.8–33.6 s.

The tooltip opens to the right of a column-4 talent and runs off the right edge
of frame. The last line reads:

> Your pet's next 2 attacks against the target generate high threat and deal
> **3?** to 42 Fire or Shadow damage based on the pet.

The second digit of the lower bound is cut by the frame edge in every take — I
re-cut 32.6–34.2 s at 5 fps and boosted contrast, and the camera never pans far
enough right. So it's `30`–`39`, and I can't narrow it further.

I wrote the description as "deal **up to 42** Fire or Shadow damage" rather
than guess a lower bound.

**Question:** can you read it in game, or re-hover that talent with the phone
further left?

---

## 2. An arrow I can see but can't read the direction of

**Pyroclasm ↔ Bane of Havoc** — Destruction row 5, cols 1 and 2. Visible in any
clean Destruction frame, e.g. ~42 s, ~44.5 s, ~48 s.

There is a short horizontal connector drawn between these two icons. I'm
confident it's UI and not background art: it holds the same position relative to
the icons across frames where the camera has moved, and there is no matching
connector in the col2↔col3 gap.

What I can't do is resolve an arrowhead on either end. The vertical arrows in
the same tree (row 4 → row 5 on cols 1 and 3) show a clear dark triangle at the
head; this horizontal bar shows a uniform pale line at both ends, even at 16×.

So I recorded **no prerequisite** for it rather than pick a direction.

**Questions:**
- Is it a prerequisite arrow at all, or some other connector?
- If it is: does Bane of Havoc require Pyroclasm, or the other way round?

---

## 3. Linear extrapolation that lands exactly on 100%

Following the guide's "extrapolate linearly from rank 1" rule produces a max
rank of exactly 100% in five places. Some of those look intentional; some look
like the step should be smaller.

| Talent | Tree / cell | Video | Rank 1 → max | My read |
|---|---|---|---|---|
| Soul Harvesting | Affliction r2c2 | ~4.5 s | 50% → 100% mana regen while casting | Looks **right** — 100% of normal speed is a natural cap |
| Improved Health Funnel | Demonology r1c1 | ~21.5 s | 50% → 100% threat reduction | Plausible (full threat drop at max) |
| Demonic Energies | Demonology r2c4 | ~25.5 s | 50% → 100% of Life Tap mana to the demon | Plausible |
| Aftermath | Destruction r2c3 | ~45.5 s | 20% → 100% Daze chance | **Suspicious** — a guaranteed Daze off a 5-point talent |
| Shadow and Flame | Destruction r6c3 | ~56 s | 20% → 100% on *two* separate procs | **Suspicious** — same reason, twice |

**Question:** is landing on 100 the intended design here, or do these steps
taper? If there's a general rule (e.g. proc chances never scale past ~50%) I'll
apply it to all of them.

---

## 4. Odd rank-1 bases that don't divide nicely

These are transcribed correctly — I re-read each at 5 fps with the tooltip fully
opaque — but the *step* between ranks is a pure guess.

| Base | Talents | Extrapolates to |
|---|---|---|
| 23% | Fel Concentration (Affl r3c2, ~7.8 s), Intensity (Destr r4c1, ~52 s) | 23 / 46 / **69** |
| 33% | Pandemic (Affl r3c4, ~9.5 s), Demonic Knowledge (Demo r5c3, ~34.5 s) | 33 / 66 / **99** |
| 17% | Soul Siphon (Affl r5c3, ~15.5 s), Demonic Brand (Demo r4c4, ~33 s) | 17 / 34 / **51** |
| 13% | Pyroclasm (Destr r5c1, ~53 s) | 13 / **26** |
| 45% | Decimation (Demo r4c1, ~38 s), Soul Fire cooldown | 45 / **90** |

Two notes on these:

- The 23% base appears in **two different trees** with the same value, which is
  good evidence it's read right rather than a blurred 2%/28%/etc.
- `33 / 66 / 99` is one point short of a round hundred in both places it
  appears. If the real rank 3 is 100, the rank-2 value is probably 66 or 67 and
  the whole row needs correcting, not just the last entry.
- Decimation going 45% → 90% cooldown reduction is a very large step for two
  points.

**Question:** are any of these actually non-linear (i.e. is rank 3 a round
number with uneven steps)?

---

## 5. Two "does the drawback scale?" judgement calls

**Soul Siphon** — Affliction r5c3, ~15.5 s.

> Increases the rate at which your Drain Life and Drain Soul deal damage by
> **17%**, but reduces your healing from Drain Life by **10%**.

I scaled *both* numbers (17/34/51 and 10/20/30), on the reasoning that it's a
trade-off talent. But a flat 10% penalty across all three ranks would read just
as naturally.

**Nightfall** — Affliction r4c2, ~12 s.

> Gives your Corruption, Drain Soul, and Drain Life spells a **2%** chance to
> cause you to enter a Shadow Trance… reduces the casting time of your next
> Shadow Bolt spell by **100%**.

Here I scaled *only* the proc chance (2/4), since the 100% belongs to the Shadow
Trance effect and can't go past 100. That one I'm fairly confident about, but
it's the same shape of decision so it's worth confirming together.

**Question:** which numbers in a two-number tooltip are per-rank?

---

## 6. Two empty cells I'd like confirmed

Both of these are "the grid has a hole here", not "I failed to read a tooltip".
I checked each against high-zoom crops of clean frames, but a hole is exactly
the kind of thing that's easy to get wrong from video.

- **Demonology row 4, col 2** — the recorder swept row 4 as col3 → col4, then
  went down to row 5, then back up to col1, and never passed over col2. The
  zoomed clean frames (`c04` at ~38.5 s, `h069` at ~34 s) show no icon in that
  cell and the row3-col2 prerequisite line passing straight through it. So I
  believe the cell is genuinely empty — Demonology row 4 holds 3 talents, not 4.
- **Destruction column 4** — empty in all seven rows. That's why the whole
  Destruction tree sits noticeably left of centre in its panel while Affliction
  and Demonology are centred. I recorded Destruction as columns 1–3.

**Question:** both correct?

---

## 7. Point budget

The recording is a level-38 character and the Destruction panel reads
**"Unspent Talents: 29"** (~41.5 s onward). I used `CLASSIC_RULES` — 51 points,
5 per tier, first point at level 10 — same as the other classes, since 29 at
level 38 is consistent with that curve.

**Question:** is the Warlock on the standard budget, or does it differ?

---

## Talent counts, for reference

| Tree | Talents | Rows (talents per row) |
|---|---|---|
| Affliction | 17 | 3, 3, 4, 3, 2, 1, 1 |
| Demonology | 19 | 4, 4, 3, 3, 3, 1, 1 |
| Destruction | 16 | 3, 3, 2, 3, 3, 1, 1 |
| **Total** | **52** | (limit is 64) |

Prerequisite arrows found, all vertical:

- Affliction: Curse of Exhaustion ← Amplify Curse; Drain Hope ← Siphon Life
- Demonology: Fel Domination ← Master Summoner; Soul Link ← Demonic Sacrifice;
  Demonic Pact ← Soul Link
- Destruction: Conflagrate ← Shadowburn; Pyroclasm ← Intensity;
  Fire and Brimstone ← Conflagrate; Incinerate ← Bane of Havoc
- Plus the unresolved horizontal one in §2.
