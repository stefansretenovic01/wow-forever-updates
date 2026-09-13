# Warrior transcription — open questions (RESOLVED 2026-09-13)

> All questions below were answered in game on 2026-09-13 and applied to
> `src/data/classes/warrior.ts`. Kept as the record of what was asked and why.

From transcribing `assets/talent-videos/warrior.mp4` into
`src/data/classes/warrior.ts`. Timestamps are into that video, so you can jump
straight to the tooltip rather than hunt for it.

Everything here is already in the data file, either transcribed literally or
marked with an `EXTRAPOLATED` / `UNREADABLE` comment. Nothing is blocked on
these answers — they are corrections to make, not gaps that stop the class
rendering.

---

## 1. Two numbers the recording never showed

Both tooltips open to the right of a talent in column 4 and run off the right
edge of the frame. Re-cutting those windows at 4 fps didn't help — the camera
never pans far enough right, so the value is off-screen in every frame.

I left both descriptions without a `{0}` placeholder rather than guess, so they
currently render the same text at every rank.

| Talent | Cell | Video | What's missing |
|---|---|---|---|
| Improved Overpower | Arms row 2, col 4 | ~11–13 s | `Increases the critical strike chance of your Overpower ability by __%.` |
| Defiance | Protection row 3, col 4 | ~84–86 s | `Increases all threat generated in Defensive Stance by an additional __%…` |

**Question:** can you read these off in game, or re-record those two hovers with
the phone further left? Once I have the rank-1 value I'll add the placeholder
and the `ranks` array.

---

## 2. Proc chances that pass 100% when extrapolated linearly

This is the one place where following the guide's "extrapolate linearly, flag
the doubt" rule produces something I'm fairly sure is wrong, so I want a ruling
before correcting it.

**The evidence I have.** Master of Defense (Protection row 3, col 2, ~81 s) was
the only talent in the recording caught part-trained, at 1/2. Because of that
its tooltip printed a **Next Rank** block, and it showed two things:

- the proc chance went **50% → 100%** — it lands exactly on 100 at max rank
- the Rage figure stayed **5 at both ranks** — a secondary number in the same
  sentence did *not* scale

So this game does design proc chances to hit exactly 100%, and does hold some
numbers flat while others scale. That makes me doubt the ones below.

| Talent | Cell | Video | Rank 1 | Linear at max | Suspicion |
|---|---|---|---|---|---|
| **Enrage** | Fury 4,3 | ~53 s | 30% chance, 2% damage | **150%** chance, 10% damage | Chance is almost certainly flat at 30%, with only the damage scaling. This is the worst offender. |
| Dual Wield Specialization | Fury 4,1 | ~49 s | 5% dmg, 20% Rage gen, 2% hit | 25 / **100** / 10 | Three numbers in one sentence. Do all three scale? |
| Improved Berserker Rage | Fury 6,1 | ~63 s | 5 Rage, 50% dispel | 10 Rage, **100%** | If this mirrors Master of Defense, the 5 Rage is flat and only the chance scales — the same shape exactly. |
| Unbridled Wrath | Fury 2,3 | ~39 s | 12% chance | 60% | I already treated the Rage figures (1, and 2 for two-handers) as flat. Right call? |

For contrast, two I think are **fine** because they land exactly on 100:
Improved Shield Bash (Prot 5,3 — 50% → 100%) and Shield Specialization
(Prot 1,2 — 20% per rank → 100%).

**Question:** for a description with several numbers, is there a general rule in
this version — e.g. only the first scales, or only percentages scale — or is it
per-talent and I should just get each one checked?

---

## 3. Smaller confirmations

- **Improved Shield Wall** (Prot 5,1, ~90 s) reads clearly as **5.5 min** in
  several independent frames, which doubles to an 11 minute reduction at rank 2.
  What is Shield Wall's base cooldown in this version? If it's 30 min, 5.5/11 is
  unremarkable and I'll drop the flag.
- **Weaponmaster** (Arms 5,3, ~26 s) has three weapon-type clauses (Axe/Polearm
  1% crit, Mace/Staff 3% armor ignore, Sword 1% extra attack). I scaled all
  three together. Only the rank-1 line was ever shown.
- **Booming Voice** (Fury 1,2, ~34 s) — 10% shout radius per rank reaches 50%.
  Large, but radius isn't capped the way a proc chance is, so possibly fine.
- **Improved Rend** (Arms 1,3, ~7 s) — 12% per rank on a first-row talent,
  reaching 36%. High for row 1.
- **Vitality** (Prot 5,4, ~95 s) — the word after "Stamina and Stre…" is clipped
  by the frame edge. I wrote "Strength", which is the only sensible completion.
  The 2% is clearly legible. Flag if that's wrong.
- **Spearing Strike** (Arms 4,1) and **Bloodthrill** (Arms 5,1) are names I
  don't recognise from Classic. Both were legible, but worth a second pair of
  eyes on the spelling since talent ids are a public format and renaming one
  invalidates every shared link.

---

## 4. Two project decisions for you

### a. `npm test` has one failure, and it isn't the warrior data

`src/data/__tests__/classes.test.ts` → `fury/flurry cannot be reached with 51
points`.

The reachability check greedily maxes talents in row-major order until the
51-point budget runs out. Fury holds **57** points and Protection **55**, so the
greedy fill is out of points before it reaches the last rows, and reports the
bottom talents as unreachable. Protection fails the same way on `shield-slam`;
the assertion just throws on Fury first.

The talents are genuinely reachable — I verified against the real `rules.ts`
that Flurry reaches 5/5 at **30 points** in Fury (20 points across rows 1–2,
then Enrage 5/5, which satisfies both the row-6 tier and the prerequisite), and
Shield Slam likewise.

Every tree transcribed so far fits inside the budget (druid 43–49, priest
48–51), so this check has never met a tree holding more points than the
character can spend — which is the normal case for a real talent tree, and will
recur on most remaining classes.

The fix belongs in that greedy filler: seed toward each target talent
individually instead of filling the whole tree row-major once.
`CLAUDE.md` says to report rather than edit shared files, so I left it alone.

**Question:** want me to fix the test?

### b. One line in the transcription guide doesn't match this recording

`docs/TRANSCRIBING-TALENTS.md` says:

> **Row 1 is the row of always-lit talents** at the top (green borders,
> spendable at zero points).

In the warrior recording the border colours mean something else: **yellow** is
the highlight on a talent with points in it, and **green** appeared on Master of
Defense at Protection row 3 — a part-trained talent with more points available,
not a row-1 talent. Several row-1 warrior talents were plain grey.

This didn't affect the data, because row 1 is an ordinary row either way and I
mapped the grid off geometry. But anyone following that line literally on a
future class would look for a green row that isn't there.

**Question:** should that paragraph be reworded to describe the border colours
as rank state rather than as a row-1 marker?
