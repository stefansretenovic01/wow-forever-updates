import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { basename, extname, join } from 'node:path'

/**
 * Copies the hand-collected art in `assets/` into `public/`, normalising the
 * filenames to the slugs the app refers to.
 *
 * The source folders are a dumping ground — files arrive with whatever name
 * they were saved under (`shaman_standard.png`, `beast_mastery_hunter.jpg`).
 * Rather than rename them by hand or teach the data about each quirk, this
 * turns them into one predictable scheme:
 *
 *   assets/class-icons/druid.jpg          -> public/icons/class-druid.jpg
 *   assets/spec-icons/beast_mastery_hunter.jpg
 *                                         -> public/icons/spec-beast-mastery-hunter.jpg
 *   assets/spec-backgrounds/arcane_mage.jpg
 *                                         -> public/backgrounds/spec-arcane-mage.jpg
 *   assets/talent-icons/spell_fire_flamebolt.jpg
 *                                         -> public/icons/spell-fire-flamebolt.jpg
 *   assets/images/background.jpg (AVIF)   -> public/images/background.avif
 *
 * Extensions come from the file's actual contents, not its name — the site
 * background arrived as an AVIF named `.jpg`, which browsers would have been
 * served with the wrong Content-Type. `TalentIcon` probes extensions at
 * runtime, so a format change on an icon needs no data edit.
 *
 * Run with `npm run assets` after adding files.
 */

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')

const SOURCES = [
  { dir: join(root, 'assets', 'class-icons'), out: join(root, 'public', 'icons'), prefix: 'class-' },
  { dir: join(root, 'assets', 'spec-icons'), out: join(root, 'public', 'icons'), prefix: 'spec-' },
  // Per-talent art. No prefix: the data refers to the icon by its own name,
  // slugified — `spell_fire_flamebolt.jpg` is `icon: 'spell-fire-flamebolt'`.
  { dir: join(root, 'assets', 'talent-icons'), out: join(root, 'public', 'icons'), prefix: '' },
  // Tree background art, keyed by the same `spec-<spec>-<class>` slug as the
  // spec icons — `TalentTree` derives the background from `tree.icon`, so a
  // background needs no data edit, only a file named like its icon.
  {
    dir: join(root, 'assets', 'spec-backgrounds'),
    out: join(root, 'public', 'backgrounds'),
    prefix: 'spec-',
  },
  { dir: join(root, 'assets', 'images'), out: join(root, 'public', 'images'), prefix: '' },
]

/** Magic-number sniffing, because at least one file has a lying extension. */
function detectExtension(buffer, fallback) {
  if (buffer.length >= 12) {
    if (buffer[0] === 0xff && buffer[1] === 0xd8) return '.jpg'
    if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
      return '.png'
    const brand = buffer.subarray(8, 12).toString('latin1')
    if (buffer.subarray(4, 8).toString('latin1') === 'ftyp') {
      if (brand === 'avif' || brand === 'avis') return '.avif'
    }
    if (
      buffer.subarray(0, 4).toString('latin1') === 'RIFF' &&
      buffer.subarray(8, 12).toString('latin1') === 'WEBP'
    )
      return '.webp'
  }
  return fallback
}

/** `beast_mastery_hunter` -> `beast-mastery-hunter`, `shaman_standard` -> `shaman`. */
function slugify(name) {
  return name
    .toLowerCase()
    .replace(/_standard$/, '')
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
}

let copied = 0
for (const { dir, out, prefix } of SOURCES) {
  if (!existsSync(dir)) {
    console.warn(`skipped (not found): ${dir}`)
    continue
  }
  mkdirSync(out, { recursive: true })

  for (const file of readdirSync(dir)) {
    const named = extname(file).toLowerCase()
    if (!['.jpg', '.jpeg', '.png', '.webp', '.avif'].includes(named)) continue

    const source = join(dir, file)
    const ext = detectExtension(readFileSync(source), named === '.jpeg' ? '.jpg' : named)
    const target = `${prefix}${slugify(basename(file, named))}${ext}`

    copyFileSync(source, join(out, target))
    console.log(`${file}  ->  ${target}${ext !== named ? '   (extension corrected)' : ''}`)
    copied++
  }
}

console.log(`\n${copied} file${copied === 1 ? '' : 's'} synced into public/`)
