# Source assets

Drop files in here, then run `npm run assets` from the project root. That copies
them into `public/` under the names the app expects; nothing in `public/` should
be edited by hand.

| Folder | Goes to | Named |
|---|---|---|
| `class-icons/` | `public/icons/` | `class-<classId>` — `druid.jpg` becomes `class-druid.jpg` |
| `spec-icons/` | `public/icons/` | `spec-<spec>-<class>` — `beast_mastery_hunter.jpg` becomes `spec-beast-mastery-hunter.jpg` |
| `spec-backgrounds/` | `public/backgrounds/` | `spec-<spec>-<class>` — same slug as the spec icon |
| `talent-icons/` | `public/icons/` | unprefixed, slugified — `spell_fire_flamebolt.jpg` becomes `spell-fire-flamebolt.jpg` |
| `images/` | `public/images/` | unchanged, e.g. `background.jpg` |
| `talent-videos/` | not copied | source recordings the talent data is transcribed from |

Underscores become hyphens and a trailing `_standard` is dropped, so
`shaman_standard.png` lands as `class-shaman.png`.

The file extension is taken from the file's actual contents, not its name —
`background.jpg` is really an AVIF and is written out as `background.avif`, so
browsers get the right `Content-Type`.

Icons may be `.jpg`, `.png` or `.webp`; `TalentIcon` tries each in turn and
falls back to the talent's initials when no file exists.

`talent-icons/` holds per-talent art, named exactly as the game names it. 245
of 315 talents have one; the rest still show initials and are listed in
`docs/questions/talent-icons.md`. The data refers to the slugified name, so
`spell_fire_flamebolt.jpg` is `icon: 'spell-fire-flamebolt'` — drop the file in
under its original name and let `npm run assets` do the renaming.

`spec-backgrounds/` is the vanilla talent-frame painting behind each tree. It
shares the spec icon's slug on purpose — the tree data points at one name, and
`TalentTree` uses it for both — so a background is added by dropping a file
named like its icon, and nothing in `src/data/` changes. These are **not**
probed for extension; keep them JPEG. A missing one leaves the plain card.
