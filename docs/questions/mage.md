# Mage — open questions (RESOLVED 2026-09-13)

> All questions below were answered in game on 2026-09-13 and applied to
> `src/data/classes/mage.ts`. Kept as the record of what was asked and why.

From transcribing `assets/talent-videos/mage.mp4` into `src/data/classes/mage.ts`.
Ordered by how much they block. Answer inline; I'll apply them.

---

## 1. The reachability test rejects a tree that is deeper than the point budget — blocking, and not mage-specific

`npm test` fails with:

```
frost/ice-barrier cannot be reached with 51 points
```

**What I checked.** I re-cut and zoomed the rank line of all 19 Frost tooltips.
Every `maxRank` is confirmed against the video. Frost rows 1–6 hold 52 points,
plus Ice Barrier's 1 = 53. It is not a misread.

**Why the test fails.** `classes.test.ts` fills each tree greedily in row-major
order, maxing each talent in turn. That burns all 51 points inside rows 1–6 and
leaves nothing for row 7.

**Ice Barrier is still legally reachable.** Spend 30 in rows 1–5, take Cold Snap,
then Ice Barrier at 31 points — I ran that through the real `canSpend` and it
returns `true`, with 20 points spare. A tree holding more points than you have is
normal for WoW; the greedy fill only held up because druid and priest both cap at
≤51 per tree.

Warrior's `fury/flurry` fails identically, so this is not just mage.

**Question:** should the reachability check become target-directed — spend only up
to the target row's tier cost, satisfy its prerequisite chain, then try the
talent — instead of greedy-filling? That is a change to the shared
`src/data/__tests__/classes.test.ts`, which the transcription guide tells agents
not to touch, so I left it alone.

- [ ] Yes, make the check target-directed (I'll do it)
- [ ] No — trees must fit in 51 points, so the Frost data is wrong and I should re-record
- [ ] Other:

---

## 2. Is `maxPoints: 51` right for this version?

I used `...CLASSIC_RULES` per the guide's template. The recording never shows a
max-level character, so I could not confirm it.

What the video does show: during the Frost section the panel header reads
**`Unspent Talents 29`** with nothing spent. Under `firstPointLevel: 10` that is a
level-38 character, which is consistent with 51 at max — but it does not prove it.

Mage totals 54 talents. If the real budget is lower than 51, several row-6 and
row-7 talents stop being reachable at all and question 1 changes shape.

- [ ] 51 is correct
- [ ] Actual value: ______

---

## 3. In a mixed tooltip, which number scales with rank?

Every tooltip was captured at rank 0, so where a description holds two numbers I
had to decide which is the per-rank magnitude and which is a fixed mechanic. Each
call has a comment in `mage.ts`. These are the ones I'd most like confirmed:

| Talent | I treated as **fixed** | I treated as **scaling** |
|---|---|---|
| Arcane Concentration | 100% mana cut (Clearcasting is all-or-nothing) | 2% proc chance |
| Magic Absorption | "1 time per sec" throttle | 5 resistance, 1% mana |
| Impact | 2 sec stun | 3% proc chance |
| Improved Scorch | 3% per stack, 5-stack cap | 33% proc chance |
| Frostbite | 5 sec freeze | 5% proc chance |
| Improved Blizzard | 1.5 sec chill | 15% slow |
| Wake of Fire | 20 sec window | 1 sec cooldown, 25% crit |
| Winter's Chill | 2% crit per stack | 20% chance **and** the stack cap |

Two of these scale a **count**, because the rank-0 text reads "1":

- Fingers of Frost — "treats your next **1** spell cast" → I scaled 1 → 2
- Winter's Chill — "Stacks up to **1** times" → I scaled 1 → 5

**Question:** is there (or can you make) a recording with a few points already
spent? One tooltip at rank 1 and rank 2 settles this whole table at once, and
would also resolve section 4 below. That is worth more than any other re-record.

---

## 4. Extrapolations that land on suspicious numbers

Linear extrapolation from rank 1 gives these. The guide says not to quietly round,
so I didn't — but these are the ones to eyeball in game first.

| Talent | Rank 1 | My rank N | Suspicion |
|---|---|---|---|
| Improved Channeling | 20% / 14% | 100% / 70% | hits *exactly* 100% — intended cap, or non-linear steps? |
| Improved Scorch | 33% | 99% | top rank is almost certainly 100% |
| Arcane Meditation | 17% | 51% | probably 17/33/50 |
| Arcane Shielding | 17% / 25% | 34% / 50% | probably 17/33 |
| Shatter | 17% | 51% | probably 17/33/50 |
| Arcane Mind | 2% / 20% | 10% / 100% | +100% crit damage is very large for 5 points |
| Burning Soul | 23% / 10% | 69% / 30% | 23% is an odd rank-1 base |
| Permafrost | 11% / 3% | 33% / 9% | 11% is an odd rank-1 base |
| Improved Cone of Cold | 12% | 36% | 12% is an odd rank-1 base |
| Wand Specialization | 13% | 26% | same odd 13% as Priest's — may be a shared pattern |

**Question:** when you check one in game and it turns out to be 17/33/50 rather
than 17/34/51, do you want me to correct the file, or keep the transcription
literal and leave the `EXTRAPOLATED` comment as the record?

---

## 5. Grammar of the scaled counts (cosmetic)

With the count scaling, rank 2 of Fingers of Frost renders as:

> treats your next **2** spell cast as if the target were Frozen

and rank 1 of Winter's Chill renders as:

> Stacks up to **1** times

The game's own text presumably handles the plural, or doesn't. I transcribed it
as shown rather than inventing wording.

**Question:** leave as-is, or reword to something rank-neutral ("spells", "stacks")?

---

## 6. One placement worth a second pair of eyes

**Arcane Blast** is a 0/1 active ability sitting at **row 3, column 4** — shallower
than I'd expect a signature spell to be, and the only placement in the class that
surprised me.

I'm confident in it: the tooltip hid the cursor, so I zoomed the frame and the
pointer's hotspot is unambiguously on the row-3 c4 icon, with Arcane Resilience
hovered at row 2 c4 half a second earlier and Arcane Impact at row 3 c2 half a
second later. Still, it's a two-second confirm if you're in game anyway.

Same for the two ragged rows, both of which have their gap at column 3:
Arcane row 3 is `c1, c2, c4`, Frost row 4 is `c1, c2, c4`.

---

## Not questions — just so you know

- All 54 cells got a tooltip. Nothing was unreadable, nothing was guessed.
- `npx tsc -b` and `npx oxlint` are clean. 92 of 94 tests pass; the two failures
  are question 1 above (mine) and `fury/flurry` (the warrior agent's file, same
  root cause).
- Per-talent `icon` is `''` throughout, per the guide. Tree icons use the real
  `spec-arcane-mage` / `spec-fire-mage` / `spec-frost-mage` files.
