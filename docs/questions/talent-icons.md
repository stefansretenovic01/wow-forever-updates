# Talent icons — the hand-picked ones

Every one of the 315 talents has an icon now. Most were matched to the game’s
own art by name; the 45 below had no spell of that name in any database
(Classic, WotLK, Cataclysm, MoP, retail), so they carry a **placeholder**
chosen from what the talent does and what the screenshot cell looks like.

They are not wrong, but they are not confirmed either. Replace any of them
with one command — see the recipe at the bottom.

The 18 that WotLK/Cataclysm *did* answer are not listed: those are the real
icons of a spell with the same name and the same class, e.g. Missile Barrage
→ `ability_mage_missilebarrage`, Lightning Overload →
`spell_nature_lightningoverload`.

## Mage

| Talent | Placeholder |
|---|---|
| Improved Channeling | `spell_nature_purge` |
| Arcane Geometry | `spell_arcane_arcane04` |
| Arcane Impact | `spell_arcane_arcanepotency` |
| Wake of Fire | `spell_fire_playingwithfire` |
## Paladin

| Talent | Placeholder |
|---|---|
| Improved Holy Strike | `spell_holy_crusaderstrike` |
| Improved Seals | `spell_holy_sealofwrath` |
| Voice of Truth | `spell_holy_holyguidance` |
| Reverence | `spell_holy_sealofwisdom` |
| Divine Precision | `spell_holy_divinepurpose` |
| Light's Vigil | `spell_holy_auramastery` |
| Precision | `ability_marksmanship` |
| Improved Seal of Fury | `spell_holy_sealoffury` |
| Swift Judgement | `ability_paladin_judgementsofthejust` |
| Templar's Bulwark | `ability_paladin_shieldofthetemplar` |
| Iron Creed | `spell_holy_devotionaura` |
| Holy Conduit | `spell_holy_surgeoflight` |
| Sanctified Judgement | `ability_paladin_judgementofthewise` |
| Sacred Arbiter | `ability_paladin_hammeroftherighteous` |
| Champion of the Light | `ability_paladin_sheathoflight` |
| Instrument of Law | `ability_paladin_artofwar` |
| Twist of Light | `ability_paladin_toweroflight` |
## Priest

| Talent | Placeholder |
|---|---|
| Power In Light | `spell_holy_divineillumination` |
| Holy Precision | `spell_holy_borrowedtime` |
| Twilight Focus | `spell_holy_divineprovidence` |
| Litany of Light | `spell_holy_divinehymn` |
| Improved Mind Flay | `spell_shadow_siphonmana` |
| Devouring Contagion | `spell_shadow_devouringplague` |
| Early Demise | `spell_shadow_painandsuffering` |
## Shaman

| Talent | Placeholder |
|---|---|
| Earthbound | `spell_nature_earthbind` |
| Elemental Alacrity | `spell_shaman_elementaloath` |
| Rage of the Farseer | `spell_shaman_spectraltransformation` |
| Mindfulness | `spell_nature_focusedmind` |
| Natural Grace | `spell_nature_natureguardian` |
## Warlock

| Talent | Placeholder |
|---|---|
| Demonic Energies | `spell_shadow_demonicempathy` |
| Demonic Brand | `spell_shadow_curseofmannoroth` |
| Molten Skin | `ability_mage_moltenarmor` |
| Agonizing Flames | `ability_warlock_moltencore` |
## Warrior

| Talent | Placeholder |
|---|---|
| Improved Tactical Mastery | `ability_warrior_challange` |
| Spearing Strike | `inv_spear_06` |
| Bloodthrill | `ability_warrior_bloodfrenzy` |
| Weaponmaster | `ability_warrior_weaponmastery` |
| Boundless Rage | `ability_warrior_endlessrage` |
| Raging Blows | `ability_hunter_swiftstrike` |
| Master of Defense | `ability_warrior_shieldmastery` |
| Bastion | `ability_warrior_shieldguard` |

## Replacing one

Write the picks in this shape and run the script — it resolves the talent by
name, fetches the art, rewrites the slug, re-syncs `public/` and updates the
tallies in the class files:

```
Paladin:
iron creed: spell_holy_blessingofprotection
```

```bash
node scripts/set-talent-icons.mjs picks.txt
```

A talent that already has an icon is skipped, not overwritten — clear it to
`icon: ''` first if you are replacing rather than filling in.
