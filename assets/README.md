# Source assets

Drop files in here, then run `npm run assets` from the project root. That copies
them into `public/` under the names the app expects; nothing in `public/` should
be edited by hand.

| Folder | Goes to | Named |
|---|---|---|
| `class-icons/` | `public/icons/` | `class-<classId>` — `druid.jpg` becomes `class-druid.jpg` |
| `spec-icons/` | `public/icons/` | `spec-<spec>-<class>` — `beast_mastery_hunter.jpg` becomes `spec-beast-mastery-hunter.jpg` |
| `images/` | `public/images/` | unchanged, e.g. `background.jpg` |
| `talent-videos/` | not copied | source recordings the talent data is transcribed from |

Underscores become hyphens and a trailing `_standard` is dropped, so
`shaman_standard.png` lands as `class-shaman.png`.

The file extension is taken from the file's actual contents, not its name —
`background.jpg` is really an AVIF and is written out as `background.avif`, so
browsers get the right `Content-Type`.

Icons may be `.jpg`, `.png` or `.webp`; `TalentIcon` tries each in turn and
falls back to the talent's initials when no file exists. Per-talent art hasn't
been collected yet, which is why most tiles show initials.
