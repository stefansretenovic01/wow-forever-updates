import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Fills in talent icons from a plain list, in one pass.
 *
 * Icons arrive as a hand-picked list — a class, then `talent name: icon` lines,
 * which is how they come out of a session of looking things up on Wowhead.
 * Applying them by hand meant editing six data files, fetching art, re-running
 * the sync, correcting the per-file counts and pruning the open-questions doc;
 * five chances to get it half-done. This does all of it:
 *
 *   1. resolves each talent by name inside its class file
 *   2. downloads any icon not already in `assets/talent-icons/`
 *   3. writes the slug into the class file (underscores become hyphens)
 *   4. runs the asset sync
 *   5. refreshes the icon tally in each class file's header comment
 *   6. drops the filled talents from `docs/questions/talent-icons.md`
 *
 * Usage:
 *   node scripts/set-talent-icons.mjs icons.txt
 *   cat icons.txt | node scripts/set-talent-icons.mjs
 *   node scripts/set-talent-icons.mjs --recount     (steps 4-6 only)
 *
 * Input format — blank lines and `#` comments ignored, `.jpg` optional:
 *
 *   Warlock:
 *   soul harvesting: spell_shadow_soulgem.jpg
 *   improved drains: spell_shadow_haunting
 *
 * Nothing here is destructive: a talent that already has an icon, or a name
 * that matches nothing, is reported and skipped rather than guessed at.
 */

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const CLASS_DIR = join(root, 'src', 'data', 'classes')
const ICON_DIR = join(root, 'assets', 'talent-icons')
const QUESTIONS = join(root, 'docs', 'questions', 'talent-icons.md')
const CDN = 'https://wow.zamimg.com/images/wow/icons/large/'

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')

/** `{ mage: [{ name, icon }] }` from the pasted list. */
function parseInput(text) {
  const byClass = {}
  let current = null
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue

    const header = /^([A-Za-z]+):$/.exec(line)
    if (header) {
      current = header[1].toLowerCase()
      byClass[current] ??= []
      continue
    }

    const pair = /^(.+?):\s*([A-Za-z0-9_]+)(?:\.(?:jpg|png|webp))?$/.exec(line)
    if (!pair) {
      console.warn(`ignored (not a "name: icon" line): ${line}`)
      continue
    }
    if (!current) {
      console.warn(`ignored (no class header yet): ${line}`)
      continue
    }
    byClass[current].push({ name: pair[1].trim(), icon: pair[2] })
  }
  return byClass
}

/** Class files are LF except priest.ts, which is CRLF. Keep whichever it is. */
function readLines(path) {
  const text = readFileSync(path, 'utf8')
  return { lines: text.split(/\r?\n/), eol: text.includes('\r\n') ? '\r\n' : '\n' }
}

async function download(icon) {
  const target = join(ICON_DIR, `${icon}.jpg`)
  if (existsSync(target)) return true
  const response = await fetch(CDN + icon + '.jpg')
  if (!response.ok) return false
  writeFileSync(target, Buffer.from(await response.arrayBuffer()))
  console.log(`  fetched ${icon}.jpg`)
  return true
}

/** Every talent in a class file, with the line its `icon` sits on. */
function talentsOf(lines) {
  const found = []
  lines.forEach((line, index) => {
    const id = /^ {10}id: '([^']+)',$/.exec(line)
    if (!id) return
    const window = lines.slice(index + 1, index + 6)
    const nameLine = window.find((l) => /^ {10}name: /.test(l))
    const iconOffset = window.findIndex((l) => /^ {10}icon: /.test(l))
    found.push({
      id: id[1],
      name: /^ {10}name: ["'](.*)["'],$/.exec(nameLine ?? '')?.[1] ?? '',
      iconLine: index + 1 + iconOffset,
      icon: /^ {10}icon: '(.*)',$/.exec(window[iconOffset] ?? '')?.[1] ?? '',
    })
  })
  return found
}

const applied = []
const problems = []

const args = process.argv.slice(2)
const recountOnly = args.includes('--recount')
const source = args.find((a) => !a.startsWith('--'))
const input = recountOnly
  ? ''
  : source
    ? readFileSync(source, 'utf8')
    : readFileSync(0, 'utf8')

for (const [cls, wanted] of Object.entries(parseInput(input))) {
  const path = join(CLASS_DIR, `${cls}.ts`)
  if (!existsSync(path)) {
    problems.push(`no class file for "${cls}"`)
    continue
  }
  console.log(`${cls}:`)
  const { lines, eol } = readLines(path)
  const talents = talentsOf(lines)
  let changed = 0

  for (const entry of wanted) {
    const talent = talents.find((t) => norm(t.name) === norm(entry.name))
    if (!talent) {
      problems.push(`${cls}: no talent named "${entry.name}"`)
      continue
    }
    if (talent.icon) {
      problems.push(`${cls}/${talent.id}: already set to ${talent.icon}, left alone`)
      continue
    }
    if (!(await download(entry.icon))) {
      problems.push(`${cls}/${talent.id}: ${entry.icon}.jpg is not on the CDN`)
      continue
    }
    lines[talent.iconLine] = `          icon: '${entry.icon.replace(/_/g, '-')}',`
    applied.push({ cls, id: talent.id, name: talent.name, icon: entry.icon })
    changed++
  }

  if (changed) writeFileSync(path, lines.join(eol))
  console.log(`  ${changed} set`)
}

// --- Steps 4-6: keep the generated bits in step with the data ---------------

execFileSync(process.execPath, [join(root, 'scripts', 'sync-assets.mjs')], { stdio: 'ignore' })
console.log('synced public/')

/**
 * The header tally. Held in one fixed shape so it can be rewritten from the
 * file itself rather than from whatever the last run happened to know.
 */
let stillEmpty = 0
let totalTalents = 0
for (const file of readdirSync(CLASS_DIR)) {
  const path = join(CLASS_DIR, file)
  const { lines, eol } = readLines(path)
  const talents = talentsOf(lines)
  const empty = talents.filter((t) => !t.icon).length
  stillEmpty += empty
  totalTalents += talents.length

  const start = lines.findIndex((l) => l.startsWith(' * Talent icons are'))
  if (start === -1) continue
  const end = lines.findIndex((l, i) => i >= start && l.includes('talent-icons.md.'))
  lines.splice(start, end - start + 1, ...[
    ' * Talent icons are the real ones wherever a name matched a known spell, and',
    ` * hand-picked otherwise: ${talents.length - empty} of ${talents.length}. The other ${empty} keep an empty \`icon\``,
    ' * and render as initials; they are listed in docs/questions/talent-icons.md.',
  ])
  writeFileSync(path, lines.join(eol))
}
console.log(`counts refreshed: ${totalTalents - stillEmpty} of ${totalTalents} talents have an icon`)

if (existsSync(QUESTIONS)) {
  const { lines, eol } = readLines(QUESTIONS)
  const filled = new Set(applied.map((a) => a.id))
  const kept = lines.filter((line) => {
    const row = /^\| \*\*.*<sub>`([^`]+)`<\/sub>/.exec(line)
    return !row || !filled.has(row[1])
  })

  // Section headings and the total both carry counts; re-derive both.
  let heading = -1
  for (let i = 0; i < kept.length; i++) {
    const section = /^## ([A-Z][a-z]+) — \d+$/.exec(kept[i])
    if (section) {
      if (heading !== -1) kept[heading] = kept[heading].replace(/— \d+$/, `— ${countRows(kept, heading, i)}`)
      heading = i
    }
  }
  if (heading !== -1) {
    kept[heading] = kept[heading].replace(/— \d+$/, `— ${countRows(kept, heading, kept.length)}`)
  }
  const total = kept.filter((l) => /^\| \*\*/.test(l)).length
  const totalLine = kept.findIndex((l) => l.includes('talents** still carry'))
  if (totalLine !== -1) {
    kept[totalLine] = kept[totalLine].replace(/\*\*\d+ of \d+ talents\*\*/, `**${total} of ${totalTalents} talents**`)
  }
  writeFileSync(QUESTIONS, kept.join(eol))
  console.log(`docs/questions/talent-icons.md: ${total} left open`)
}

function countRows(lines, from, to) {
  return lines.slice(from, to).filter((l) => /^\| \*\*/.test(l)).length
}

console.log(`\napplied ${applied.length}`)
for (const problem of problems) console.log(`  ! ${problem}`)
