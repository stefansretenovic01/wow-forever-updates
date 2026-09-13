# Paladin — open questions (RESOLVED 2026-09-13)

> All questions below were answered in game on 2026-09-13 and applied to
> `src/data/classes/paladin.ts`. Kept as the record of what was asked and why.

Transcribed from `assets/talent-videos/paladin.mp4`. Data file is
`paladin.ts`; it typechecks, lints, and passes all nine data-integrity tests.
Nothing below blocks the app — these are places where the recording could not
settle a value and I picked the documented default rather than guess quietly.

Every item says what to look at in game and what I'd change if the answer goes
the other way.

---

## 0. Why this class has more open numbers than priest

`docs/TRANSCRIBING-TALENTS.md` says every tooltip in these recordings is at rank
0, so the numbers shown are rank-1 values. **That does not hold for this video.**
The character had 21 points already spent in Holy (the per-icon corner digits
sum to 21, which matches the badge on the tree header), so nine Holy tooltips
read at their *final* rank. For those I divided down instead of multiplying up.

Protection and Retribution were both at 0 points, so those trees follow the
documented rank-1 rule.

One tooltip — Illumination, caught at 1/5 — showed a **Next Rank** block, which
is the only hard confirmation of a step size anywhere in the recording (20% →
40%). If a future recording can be made *mid-spend* rather than empty or full,
every multi-rank talent would show its own step and most of this document
disappears.

---

## 1. Proc chances that land on 99%

Four talents read 33% at rank 1. Linear extrapolation puts rank 3 at 99%, one
point short of a guaranteed proc, which is the classic sign that the real
progression is 33 / 66 / 100 and the last step is rounded up in game.

| Talent | Tree / cell | In file | Suspected real |
|---|---|---|---|
| Shield Specialization | Protection (3,3) | 33 / 66 / **99** | 33 / 66 / 100 |
| Sanctified Judgement | Retribution (3,2) | 33 / 66 / **99** | 33 / 66 / 100 |
| Champion of the Light | Retribution (6,2) | 33 / 66 / **99** | 33 / 66 / 100 |

**To check:** put 3 points in any one of them and read the maxed tooltip. One
answer settles all three — they're the same shape.

**If 100:** change the last entry of each `ranks` array. No structural change.

---

## 2. Purifying Power is the only non-integer in the file

Holy (3,3), read at **2/2**: "reduces the mana cost of your Cleanse and Purify
spells by 20% and reduces the cooldown of your Exorcism and Holy Wrath spells by
33%."

Halving 20 gives 10. Halving 33 gives **16.5**, which is in the file verbatim
because the guide says not to round to a nicer number. Three ways it could
actually work:

- rank 1 is 17%, rank 2 is 33% (game rounds the halfway point up)
- rank 1 is 16%, rank 2 is 33% (rounds down)
- rank 2 is really 34% and I misread the glyph — I read it off a 4× crop and
  it looked like 33, but 33/34 at that blur is not a distinction I'd defend

**To check:** refund one point from Purifying Power and read the 1/2 tooltip.

---

## 3. Does the proc *chance* scale, or only the magnitude?

Three talents pair a chance with an effect size. I scaled both linearly, per the
guide's worked example. That's the documented default, not evidence.

| Talent | Tree / cell | Scaled both (in file) | Alternative |
|---|---|---|---|
| Redoubt | Protection (1,3) | 10→50% chance, 6→30% block | chance flat at 10%, only block grows |
| Reckoning | Protection (5,3) | 8→40% and 20→**100%** | second chance flat at 20% |
| Shield Specialization | Protection (3,3) | absorb, chance, and mana all grow | only absorb grows |

Reckoning is the interesting one: scaling the second number lands on exactly
100% at rank 5, which is either a strong signal it's correct or a coincidence.

**To check:** one point into Redoubt, then read the 1/5 and 2/5 tooltips.

---

## 4. Spiritual Focus — 35% is an odd number to halve

Holy (2,2), read at **2/2** showing 70%. That makes rank 1 = 35%. Cast-pushback
talents in this family are usually 35/70 or 50/100 depending on the version, so
35 is plausible — but 70 divided by 2 is exactly the kind of clean division that
hides a 30/70 or 40/70 curve.

**To check:** refund to 1/2 and read it.

---

## 5. Divine Precision — and the same shape in priest

Holy (5,1), read at 0/3: "Increases your chance to hit with Holy spells by 6%."
Linear gives **18% spell hit at full rank**, which is very high.

This matters beyond paladin: `priest.ts` has **Holy Precision** with the exact
same text and the exact same 6% at 3 ranks, already carrying an `EXTRAPOLATED`
comment. Two independent transcriptions landing on the same suspicious number
suggests one of two things:

- it's genuinely 6/12/18 and the version is just generous with spell hit, or
- **6% is the maxed value** and the ranks are 2/4/6 — i.e. both of us read a
  rank-1 tooltip that was actually showing something else, or the game shows the
  full value in the rank-0 tooltip for this talent family

The second reading would be a problem, because it would mean rank-0 tooltips
can't be trusted as rank-1 values in general, which is the assumption the whole
transcription process rests on.

**To check:** one point into Divine Precision, read the 1/3 tooltip. If it says
2%, the guide's core rule needs a caveat and priest needs the same fix.

---

## 6. Twist of Light carries a level requirement the schema can't hold

Retribution (7,2). Its tooltip has a line the others don't:

> **Requires Level 40**

`src/data/types.ts` has no per-talent level field — only `firstPointLevel` on
the class. I folded the text into the `description` string rather than touch
shared types, since `docs/TRANSCRIBING-TALENTS.md` says to stop and report if a
class looks like it needs a rules change.

**The question:** is this cosmetic, or does `rules.ts` need to gate on it?

- If cosmetic, leave it as description text and this is closed.
- If real, it needs an optional `requiresLevel?: number` on `Talent` and the
  required-level calculation in `rules.ts` would have to take the max of the
  tier-derived level and this one. That's a shared-file change affecting every
  class, so it shouldn't happen on my say-so.

Worth asking the other class agents whether any of their talents showed the same
line. If paladin is the only one, a description string is probably fine.

---

## 7. Row 1 is not left-aligned in two of the three trees

Recorded as seen, per the guide's "record what you see, don't assume it fills
left to right":

- Holy row 1 → columns 1, 2, 3
- Protection row 1 → columns **2, 3** (nothing at column 1 or 4)
- Retribution row 1 → columns **2, 3**

Protection also has a hole at (2,3) and Retribution one at (4,2), both with a
prerequisite line running straight through the empty cell to the row below.

The data is right, but I did not do the `npm run dev` visual pass, so I have not
seen how a half-empty top row renders — whether it sits left or centres itself,
and whether the arrow that passes through an empty cell draws cleanly.

**To check:** open `#/paladin` and look at all three trees.

---

## 8. Two small text-fidelity calls

**Unyielding Faith**, Holy (2,4). The tooltip ran off the right edge of the
phone frame in every frame it was on screen — I re-cut that window at 8 fps and
it's clipped in all of them. The text reads:

> Reduces the duration of Fear and Disorient effects on you by 15

The `%.` is inferred. Everything before it is legible. Low risk, but it is the
one value in this class I could not read to the end.

**Iron Creed**, Protection (6,3). Reads, on a 4× crop:

> Increases the threat generated by your Holy Strike ability 5%.

The missing "by" is in the game text, not a typo in the file — I checked it
specifically. I transcribed it verbatim with a comment saying so. Say the word
if you'd rather the data file quietly fix obvious game-text typos; right now the
convention I assumed is that it shouldn't.

---

## Not questions — just so it's on the record

- All 52 tooltips were captured. No cell in any tree is missing or guessed.
- 52 talents is under the 64-symbol encoding limit, with room.
- Tree totals if fully maxed: Holy 48, Protection 48, Retribution 44 — all above
  the 51-point budget's reach individually, so the reachability test is a real
  constraint here and it passes.
- Six prerequisite arrows, all visible as `requires` fields in `paladin.ts`.
