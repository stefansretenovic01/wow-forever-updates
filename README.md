# Talent Calculator

A talent calculator for the Classic class roster. Pick a class, spend points
across its trees, and share the build as a link.

The game version this targets has no API, so every talent table is hand-authored
under `src/data/classes/`.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run test     # rules engine + URL codec
npm run build    # static bundle in dist/
npm run preview  # serve the built bundle
npm run assets   # copy assets/ into public/ (see assets/README.md)
```

The output is a fully static SPA using hash routing, so it deploys to GitHub
Pages, Netlify or any file host with no rewrite rules.

## How it fits together

| Path | Role |
|---|---|
| `src/data/types.ts` | The shape every class file is written against |
| `src/data/classes/` | The talent tables, one file per class, auto-discovered |
| `src/data/roster.ts` | The nine classes' identity; globs the directory above |
| `src/talents/rules.ts` | Tier gating, prerequisites, refunds, required level |
| `src/talents/encode.ts` | Build ↔ URL, defensively |
| `src/talents/useTalentBuild.ts` | Reads state from the URL, writes it back |
| `src/components/` | Grid, tiles, arrows, tooltips, summary, order sidebar |
| `docs/DESIGN-BRIEF.md` | Tokens, layout, motion spec and the reasoning |

The URL is the single source of truth for a build. There is no separate React
copy to fall out of sync on back/forward or on a pasted link.

### Rules

- `maxPoints` points total, `pointsPerTier` per row to unlock the next tier
- a prerequisite must be at full rank before its dependant can be trained
- a refund is refused unless the build it leaves behind is still **reachable in
  order** — you have to unwind a tree from the top. Checking only the resting
  totals is not enough: a tree with row 1 at 4/5 and row 2 holding points meets
  every tier requirement yet could never have been built, and no levelling
  order exists for it
- required level is `firstPointLevel - 1 + pointsSpent`, so 31 points is level 40

All three are per-class fields, so a version that changes the budget or the tier
step only touches the data files.

## Adding a class

Talent data is transcribed from the recordings in `assets/talent-videos/`. The
full procedure — including how to pull frames out of a video and how to read the
grid — is in **[docs/TRANSCRIBING-TALENTS.md](docs/TRANSCRIBING-TALENTS.md)**.
It's written so several agents can transcribe different classes at once.

The short version:

1. Write `src/data/classes/<classid>.ts` exporting a `WowClass`. Copy the shape
   from `priest.ts`. `pos` is 1-indexed `{ row, col }`; `requires` points at
   another talent's `pos`.
2. That's the only file. `src/data/roster.ts` globs the directory, so there is
   no registry to update.
3. Drop icon files into `assets/class-icons/` or `assets/spec-icons/` and run
   `npm run assets` — see `assets/README.md`.

Talents are sorted into row-major order internally, so the order within the data
file does not matter. That ordering is what the URL encoding is built on, so
changing a talent's `pos` invalidates previously shared links for that class.
