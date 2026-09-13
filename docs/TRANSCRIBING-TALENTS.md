# Transcribing a class from video

How to turn a phone recording of the in-game talent UI into a data file this app
can render. One class per agent; several agents can work at once without
touching the same files.

**Your deliverable is one file: `src/data/classes/<classid>.ts`.** Nothing else
needs editing — the class is picked up automatically.

---

## 0. Before you start

Read `src/data/types.ts`. It is short and it is the contract.

Check your source exists: `assets/talent-videos/<class> talents.mp4`.

If your class already has a file, read it first — you may be correcting rather
than creating.

## 1. Get ffmpeg

There is no ffmpeg on this machine and the project doesn't depend on one. Put a
static build in your scratchpad, not in the repo:

```bash
SP="$CLAUDE_SCRATCHPAD"        # or any temp dir outside the repo
cd "$SP" && npm init -y >/dev/null && npm i ffmpeg-static ffprobe-static
FFMPEG="$SP/node_modules/ffmpeg-static/ffmpeg.exe"
FFPROBE="$SP/node_modules/ffprobe-static/bin/win32/x64/ffprobe.exe"
```

Check the length and resolution before extracting:

```bash
"$FFPROBE" -v error -show_entries format=duration \
  -show_entries stream=width,height -of default=noprint_wrappers=1 "$VIDEO"
```

## 2. Extract frames

Start at 1 frame per second. A 78-second video gives 78 frames, which is enough
to map the tree and catch most tooltips.

```bash
mkdir -p "$SP/frames"
"$FFMPEG" -v error -i "$VIDEO" -vf fps=1 -q:v 2 "$SP/frames/f%03d.jpg"
```

Read them with the Read tool. Go in order, in batches of four — reading them
one at a time wastes turns, reading ten at a time makes it easy to lose track of
which cursor belonged to which tooltip.

**Expect to miss talents.** The recorder hovers each talent for roughly two
seconds, so 1 fps drops a few. When you know which cells you're missing, re-cut
just that window at 4 fps:

```bash
"$FFMPEG" -v error -ss 48.5 -to 54 -i "$VIDEO" -vf fps=4 -q:v 2 "$SP/gap/g%02d.jpg"
```

`-ss` before `-i` is the fast seek; keep it that way or long videos crawl.

## 3. Map the grid first, tooltips second

Do this before transcribing any text. Pick two or three frames where no tooltip
covers the tree and work out the geometry.

- The camera is handheld, so **every frame has different pixel coordinates**.
  Never carry coordinates from one frame to the next. Re-derive per frame.
- Read the column centres off the top row, then the pitch between them. Columns
  are 1–4, left to right. Rows are 1–7, top to bottom.
- **Row 1 is simply the topmost row**, found by geometry — `{ row: 1, col: n }`.
  It needs no points to spend into because its tier cost is `(1-1) × 5 = 0`, but
  do not identify it by border colour. Border colour tracks a talent's *rank
  state*, not its row: in the Warrior recording yellow marked talents holding
  points, green marked a part-trained talent on Protection row 3, and several
  row-1 talents were plain grey.
- Rows are ragged. A row may hold 1, 2, 3 or 4 talents, and may have a gap in
  the middle: Holy's row 3 is `c1, c2, c4` with nothing at `c3`. Record what you
  see, don't assume it fills left to right.

To attribute a tooltip to a cell, use the **cursor hotspot — the tip at the
top-left of the pointer graphic**, not the middle of the arrow. Being one row
off is the single most common transcription error.

### Arrows are prerequisites

A line with an arrowhead means the talent at the **head** requires the talent at
the **tail** at full rank. Lines run vertically (often skipping empty cells),
horizontally between neighbours, or as an L across a column.

Record it on the talent at the head, as the tail's position:

```ts
requires: { row: 1, col: 2 }
```

The prerequisite must be in the same tree and at the same row or above.

## 4. Read the tooltips

Each gives you: name, `Rank 0/N` (so `maxRank` is N), and the description.
Abilities also show mana cost, range, cast time and cooldown — fold those into
the description text, there are no separate fields.

**First, check whether the character has points spent.** Find the
`Unspent Talents` counter and the number badge on each tree header. If the tree
is at 0, every tooltip in it reads at rank 0 and the numbers shown are the
**rank-1** values — extrapolate upward: `2%` at `maxRank: 5` becomes
`['2', '4', '6', '8', '10']`.

If a tree already has points, its tooltips read at the talent's **current**
rank, and you have to divide down instead. The Paladin recording is like this:
21 points were already in Holy, so nine of its tooltips showed final-rank
values. Getting this backwards silently multiplies every number in the tree, and
no test will catch it. Confirm per tree, not once for the video.

Flag the ones where linear extrapolation looks wrong — an odd rank-1 value, a
proc chance that would exceed 100%, a percentage that would end up implausibly
large. Leave a comment above the talent and mention it in your summary:

```ts
// EXTRAPOLATED: rank 1 is 6% hit, so 18% at full rank — unusually high.
```

Do not quietly round to a "nicer" number. Transcribe what the video says and
flag the doubt.

**Expect linear extrapolation to be wrong fairly often.** The first full pass
over six classes flagged 64 values; checking them in game changed roughly a
third. The rank tables are hand-authored per talent, so there is no formula to
fall back on — some are genuinely linear (Improved Channeling, 20/40/60/80/100),
while others are a round total divided and displayed rounded (Improved Scorch is
33/66/**100**, Meditation is 17/33/**50**). The two behaviours contradict each
other, so a suspicious value can only be settled by reading it in game.

Equally, **do not assume every number in a tooltip scales.** Enrage's proc
chance is flat at 30% while its damage grows; Improved Stormstrike scales two of
its three numbers and not the third. Where a description has several numbers,
say in your summary which one you think is per-rank and why.

**When a flagged value is later confirmed in game**, write the real values into
`ranks` and replace the flag with a note saying what it used to be, so the
correction is visible in the file and not just in the diff:

```ts
// CONFIRMED in game 2026-09-13: 17/33/50. Was extrapolated as 17/34/51.
```

**Transcribe the game's own typos verbatim.** Paladin's Iron Creed really does
read "Increases the threat generated by your Holy Strike ability 5%", with no
"by". Keep it, with a comment saying the error is the game's, so nobody
"corrects" it back later. The file is meant to match what a player sees on
screen — that is what makes it checkable against a recording.

### Descriptions

Put the per-rank number in a `{0}` placeholder and list the values in `ranks`:

```ts
description: 'Increases your Shadow damage done by {0}%.',
ranks: ['2', '4', '6', '8', '10'],
```

Several placeholders, separated by `|` in rank order:

```ts
description: 'Reduces threat by {0}% and Stun duration by {1}%.',
ranks: ['10|5', '20|10', '30|15'],
```

Single-rank abilities take a plain description and no `ranks`.

Use a real apostrophe in names (`Nature's Grasp`) and switch the surrounding
quotes to double quotes. Never write `&apos;` — this is TypeScript, not HTML.

## 5. Write the file

`src/data/classes/<classid>.ts`, exporting a `WowClass` named after the class.
Copy the shape from `src/data/classes/priest.ts`.

```ts
import { CLASSIC_RULES, type WowClass } from '@/data/types'

export const mage: WowClass = {
  id: 'mage',                    // must match the roster id in src/data/roster.ts
  name: 'Mage',
  color: '#3FC7EB',              // must match the roster colour exactly
  icon: 'class-mage',
  ...CLASSIC_RULES,              // 51 points, 5 per tier, first point at level 10
  trees: [ /* in the order they appear left to right in game */ ],
}
```

Rules to hold to:

- `id` on talents: kebab-case of the name (`improved-mind-blast`), unique in its
  tree, stable — it is what shared build links encode.
- `icon: ''` for every talent. Per-talent art doesn't exist yet and an empty
  string renders the talent's initials. Don't invent filenames.
- Tree `icon` is `spec-<spec>-<class>`, matching a file in `public/icons/`. Run
  `ls public/icons | grep <class>` to see what's there.
- Tree order matches the game, left to right.

## 6. Verify

```bash
npm test          # data integrity + rules + URL round-trip
npx tsc -b        # types
```

`src/data/__tests__/classes.test.ts` runs against every class automatically.
It catches duplicate ids, duplicate grid cells, prerequisites pointing at empty
cells, `ranks` that disagree with `maxRank`, `{0}` placeholders with no value
behind them, and — most usefully — **any talent that can't be reached with 51
points**, which almost always means a row or prerequisite was misread.

Two failures worth knowing how to read:

- *"cannot be reached with 51 points"* — you have a talent deeper than the tree
  can support, or a prerequisite chain that can't be satisfied. Re-check the row
  numbers on that tree.
- *"has N talents; the order encoding holds 64"* — the class has more than 64
  talents, which the URL format can't express. Stop and flag it; this needs a
  format change, not a data change.

Then look at it: `npm run dev`, open `#/<classid>`, and spend points down each
tree. Tier gating and arrows being wrong is obvious on screen in a way it isn't
in a diff.

## 7. Report back

Write your open questions to `docs/questions/<classid>.md` — one file per class,
so nothing collides. For each item say what to look at in game and what you'd
change if the answer goes the other way.

Then summarise in chat:

- talent counts per tree, and the total
- every prerequisite arrow you found
- **every `EXTRAPOLATED` value**, so it can be checked in game
- whether the tree already had points spent, and which direction you scaled
- anything you could not read — a tooltip the recording never showed, a number
  blurred past recognition. Say which cell it is. A gap that's flagged is fine;
  a gap that's quietly guessed is not.

---

## Running several agents at once

One agent per class. The work is naturally parallel because each agent writes
exactly one new file.

- **Only touch `src/data/classes/<yourclass>.ts`.** Registration is automatic —
  `src/data/roster.ts` globs that directory. There is no list to append to, and
  therefore nothing to collide on.
- `src/data/roster.ts` already holds all nine classes' name and colour. Use
  those values verbatim; a test fails if a class file disagrees with the roster.
- Don't edit shared files (`rules.ts`, `encode.ts`, components, the roster).
  If your class seems to need a rules change, stop and report it instead — it
  probably means a misread tree, and if it doesn't, it affects every class.
- `npm test` runs the whole suite, so a red test may belong to another agent's
  class. Check which class the failure names before assuming it's yours.
