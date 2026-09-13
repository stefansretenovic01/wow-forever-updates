# CLAUDE.md

## Never commit

Do not run `git commit`, `git push`, `git add`, or anything else that writes to
git history or the index. Stefan commits this repo by hand, always. Leave your
work in the working tree and say what you changed; he decides what goes in.

This applies to every agent and every task, with no exception for "just staging"
or "a quick checkpoint commit".

Talent calculator for a newly announced WoW version. No API exists for it, so
every talent table is hand-transcribed from phone recordings of the in-game UI
in `assets/talent-videos/`.

**Start here:**

- **[docs/CONTEXT.md](docs/CONTEXT.md)** — why the project is the way it is:
  product decisions and what was ruled out, what's known about this game
  version, which data is trustworthy, and the mistakes already made. Read it
  before changing behaviour or reopening a decision.
- **[docs/TRANSCRIBING-TALENTS.md](docs/TRANSCRIBING-TALENTS.md)** — how to turn
  a video into a class data file. The main ongoing job, designed to run several
  agents in parallel, with non-obvious steps (getting ffmpeg, reading grid
  positions off a handheld camera, what the tooltip numbers actually mean).
- **[docs/DESIGN-BRIEF.md](docs/DESIGN-BRIEF.md)** — tokens, layout, motion, and
  the measured contrast figures behind them.
- **[docs/questions/](docs/questions/)** — per-class open questions from
  transcription; values to confirm in game.

**Druid, Hunter and Rogue have no data yet** — they show "Talent data coming
soon" in the picker until a recording is transcribed.

## Commands

```bash
npm run dev      # http://localhost:5173
npm test         # rules, URL codec, data integrity — run before reporting done
npm run build    # tsc -b && vite build
npm run assets   # copy assets/ into public/ after adding art
node scripts/set-talent-icons.mjs picks.txt   # fill talent icons from a list
npx tsc -b       # types only
npx oxlint src scripts
```

## Layout

| Path | Role |
|---|---|
| `src/data/types.ts` | The shape every class file is written against |
| `src/data/classes/*.ts` | Talent tables, one file per class, **auto-discovered** |
| `src/data/roster.ts` | The nine classes' id/name/colour; globs the above |
| `src/talents/rules.ts` | Tier gating, prerequisites, refunds, required level |
| `src/talents/encode.ts` | Build ↔ URL |
| `src/talents/useTalentBuild.ts` | Reads state from the URL, writes it back |
| `docs/DESIGN-BRIEF.md` | Tokens, layout, motion, and the reasoning behind them |

## Things that will bite you

**The URL is the state.** `useTalentBuild` derives the build from the route on
every render and navigates with `replace` to change it. There is no second copy
in React. Don't add one — the point is that back/forward and pasted links can't
desync.

**A build must be reachable in order, not merely valid at rest.** Checking that
every talent's tier requirement is met by the tree's final total is *not
enough*: row 1 at 4/5 with row 2 holding points passes that check but could
never have been built, because row 2 needs 5 points in the tree first. `rules.ts`
enforces reachability via `treeOrder`, and `canRefund` uses it, which is why you
unwind a tree from the top. This caused a bug where refunding wiped the whole
tree; `src/talents/__tests__/regression.test.ts` guards it.

**Talent ids are a public format.** They're encoded positionally into shared
build links. Renaming an id, or moving a talent's `pos`, invalidates every link
already shared for that class.

**64 talents per class, maximum.** The pick-order encoding uses a 64-symbol
alphabet. A test fails past that. It needs a format change, not a data fix.

**Colours are contrast-checked.** `docs/DESIGN-BRIEF.md` records the measured
ratios and why two colours deviate from canonical (`#EF4444` and Shaman's
`#0070DD` both failed). If you change a colour, re-measure against
`bg-card/92` over the background art, not against a solid.

## How to work here

**Stefan judges the diff, not the process around it.** Do the thing asked, say
what changed, stop. Verification passes he didn't ask for, comment tidying and
doc polish read as stalling, not as thoroughness. Offer the follow-up instead
of doing it. One check at the end, not one after every step.

**Don't hand-patch throwaway scripts through shell heredocs.** Backslashes get
mangled between bash, python and node, and repairing the script costs more
turns than the task was worth. Write scripts with a file-writing tool, or edit
the target files directly.

**A mechanical job that recurs gets a script the second time you do it.**
`scripts/set-talent-icons.mjs` exists because filling in talent icons by hand
meant six coordinated edits — data file, art, sync, tallies, questions doc —
and every one of them was a chance to leave the repo half-updated.

## Conventions

- Tailwind v4, tokens in `@theme` in `src/index.css`. No config file, no raw hex
  in components.
- Talent `icon` is `''` until real art exists — that renders initials. Don't
  invent filenames. 252 of 315 are filled in; the rest are listed with
  candidates in [docs/questions/talent-icons.md](docs/questions/talent-icons.md),
  which also documents the one-command way to fill a batch in.
- Comments explain *why*, not what. The codebase has a fair number of decisions
  that look arbitrary without their reason attached; keep that up.
- `assets/` is the source of truth for art; `public/` is generated by
  `npm run assets` and shouldn't be hand-edited.
