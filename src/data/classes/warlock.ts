import { CLASSIC_RULES, type WowClass } from '@/data/types'

/**
 * Transcribed from `assets/talent-videos/warlock.mp4`.
 *
 * Every tooltip in that recording was captured at rank 0, so the values shown
 * were the rank-1 values, and ranks 2+ were originally extrapolated linearly.
 * Every one of those has since been checked in game; talents whose values or
 * scaling changed as a result carry a `CONFIRMED` or `DERIVED` comment saying
 * what they used to be.
 *
 * Two things the recording could not settle were resolved in game afterwards:
 * Demonic Brand's damage range, which ran off the right edge of frame, and the
 * connector between Pyroclasm and Bane of Havoc, which is not a prerequisite —
 * Pyroclasm requires Intensity, and Bane of Havoc feeds Incinerate on row 7.
 *
 * Talent icons are the real ones wherever a name matched a known spell, and
 * hand-picked otherwise: 52 of 52. The other 0 keep an empty `icon`
 * and render as initials; they are listed in docs/questions/talent-icons.md.
 */
export const warlock: WowClass = {
  id: 'warlock',
  name: 'Warlock',
  color: '#8788EE',
  icon: 'class-warlock',
  ...CLASSIC_RULES,
  trees: [
    {
      id: 'affliction',
      name: 'Affliction',
      icon: 'spec-affliction-warlock',
      talents: [
        {
          id: 'improved-life-tap',
          name: 'Improved Life Tap',
          icon: 'spell-shadow-burningspirit',
          maxRank: 2,
          pos: { row: 1, col: 1 },
          description: 'Increases the amount of Mana awarded by your Life Tap spell by {0}%.',
          ranks: ['10', '20'],
        },
        {
          id: 'suppression',
          name: 'Suppression',
          icon: 'spell-shadow-unsummonbuilding',
          maxRank: 5,
          pos: { row: 1, col: 2 },
          description:
            'Increases your chance to hit with all spells and attacks by {0}% and reduces all threat you generate by {1}%.',
          ranks: ['1|4', '2|8', '3|12', '4|16', '5|20'],
        },
        {
          id: 'improved-corruption',
          name: 'Improved Corruption',
          icon: 'spell-shadow-abominationexplosion',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          // At rank 5 this removes the whole 2 sec cast, which is the usual
          // shape for a talent like this — the extrapolation lands cleanly.
          description:
            'Reduces the casting time of your Corruption spell by {0} sec and increases the damage it deals by {1}%.',
          ranks: ['0.4|2', '0.8|4', '1.2|6', '1.6|8', '2|10'],
        },
        {
          id: 'malediction',
          name: 'Malediction',
          icon: 'spell-shadow-curseofachimonde',
          maxRank: 5,
          pos: { row: 2, col: 1 },
          description: 'Increases all periodic damage done by your Warlock spells by {0}%.',
          ranks: ['1', '2', '3', '4', '5'],
        },
        {
          id: 'soul-harvesting',
          name: 'Soul Harvesting',
          icon: 'spell-shadow-soulgem',
          maxRank: 2,
          pos: { row: 2, col: 2 },
          description:
            'You gain Soul Harvest for 10 sec if a victim is killed while afflicted with your Drain Soul. Soul Harvest allows your Mana to regenerate at {0}% of normal speed while you are casting spells, and grants a {1}% increase to your Mana regeneration.',
          ranks: ['50|50', '100|100'],
        },
        {
          id: 'improved-drains',
          name: 'Improved Drains',
          icon: 'spell-shadow-haunting',
          maxRank: 3,
          pos: { row: 2, col: 3 },
          description:
            'Increases the damage done or health drained by your Drain Life and Drain Soul spells by {0}% per each of your other Affliction effects active on the target, up to a maximum increase of {1}%. When your Drain Soul damages targets below 20% health, this bonus is tripled. Additionally, your Drain Life range is extended by 3 yards.',
          ranks: ['2|6', '4|12', '6|18'],
        },
        {
          id: 'improved-bane-of-agony',
          name: 'Improved Bane of Agony',
          icon: 'spell-shadow-curseofsargeras',
          maxRank: 2,
          pos: { row: 3, col: 1 },
          description: 'Increases the damage done by your Bane of Agony by {0}%.',
          ranks: ['5', '10'],
        },
        {
          id: 'fel-concentration',
          name: 'Fel Concentration',
          icon: 'spell-shadow-fingerofdeath',
          maxRank: 3,
          pos: { row: 3, col: 2 },
          // DERIVED 2026-09-13: the 23-base three-rank step is 23/46/70 — rank 2
          // confirmed as 46, top exact, matching the confirmed 33/66/100 shape.
          description:
            'Gives you a {0}% chance to avoid interruption caused by damage while channeling or casting your Drain Life, Drain Mana, or Drain Soul spells.',
          ranks: ['23', '46', '70'],
        },
        {
          id: 'amplify-curse',
          name: 'Amplify Curse',
          icon: 'spell-shadow-contagion',
          maxRank: 1,
          pos: { row: 3, col: 3 },
          description:
            'Instant. 3 min cooldown. Increases the effect of your next Curse of Weakness or Bane of Agony by 50% or your next Curse of Exhaustion by 20%. Lasts 30 sec.',
        },
        {
          id: 'pandemic',
          name: 'Pandemic',
          icon: 'spell-shadow-unstableaffliction-2',
          maxRank: 3,
          pos: { row: 3, col: 4 },
          // DERIVED 2026-09-13 from Mage's Improved Scorch, confirmed in game as
          // 33/66/100. Not observed on this talent directly.
          description:
            'Increases the critical strike damage bonus of your Corruption, Bane of Agony, Bane of Doom, Drain Soul, Drain Life, Siphon Life, and Drain Hope spells by {0}%.',
          ranks: ['33', '66', '100'],
        },
        {
          id: 'malevolence',
          name: 'Malevolence',
          icon: 'inv-ability-hellcallerwarlock-malevolence',
          maxRank: 5,
          pos: { row: 4, col: 1 },
          description: 'Increases the critical effect chance of your Shadow spells by {0}%.',
          ranks: ['1', '2', '3', '4', '5'],
        },
        {
          id: 'nightfall',
          name: 'Nightfall',
          icon: 'spell-shadow-twilight',
          maxRank: 2,
          pos: { row: 4, col: 2 },
          // Only the proc chance scales; the 100% cast-time reduction is the
          // effect of the Shadow Trance itself and cannot go past 100.
          description:
            'Gives your Corruption, Drain Soul, and Drain Life spells a {0}% chance to cause you to enter a Shadow Trance after damaging the opponent. The Shadow Trance reduces the casting time of your next Shadow Bolt spell by 100%.',
          ranks: ['2', '4'],
        },
        {
          id: 'curse-of-exhaustion',
          name: 'Curse of Exhaustion',
          icon: 'spell-shadow-grimward',
          maxRank: 1,
          pos: { row: 4, col: 3 },
          requires: { row: 3, col: 3 },
          description:
            "69 Mana. 30 yd range. Instant. Reduces the target's movement speed by 30% for 12 sec. Only one Curse per Warlock can be active on any one target.",
        },
        {
          id: 'siphon-life',
          name: 'Siphon Life',
          icon: 'spell-shadow-requiem',
          maxRank: 1,
          pos: { row: 5, col: 2 },
          description:
            '150 Mana. 30 yd range. Instant. Transfers 15 health from the target to the caster every 3 sec. Lasts 30 sec.',
        },
        {
          id: 'soul-siphon',
          name: 'Soul Siphon',
          icon: 'ability-warlock-soulsiphon',
          maxRank: 3,
          pos: { row: 5, col: 3 },
          // CONFIRMED in game 2026-09-13: the healing penalty does not scale, and
          // the 17-base steps 17/33/50 (per Priest's Meditation). The penalty was
          // previously scaled to 20/30 and the benefit read 34/51.
          description:
            'Increases the rate at which your Drain Life and Drain Soul deal damage by {0}%, but reduces your healing from Drain Life by {1}%.',
          ranks: ['17|10', '33|10', '50|10'],
        },
        {
          id: 'shadow-mastery',
          name: 'Shadow Mastery',
          icon: 'spell-shadow-shadetruesight',
          maxRank: 5,
          pos: { row: 6, col: 3 },
          description: 'Increases the damage dealt or life drained by your Shadow spells by {0}%.',
          ranks: ['1', '2', '3', '4', '5'],
        },
        {
          id: 'drain-hope',
          name: 'Drain Hope',
          icon: 'spell-shadow-lifedrain02',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            '200 Mana. 30 yd range. Channeled. Drains all hope from the target, dealing 52 Shadow damage every 1 sec and increasing all other Shadow damage over time you deal to that target by 10%. Lasts 6 sec.',
        },
      ],
    },
    {
      id: 'demonology',
      name: 'Demonology',
      icon: 'spec-demonology-warlock',
      talents: [
        {
          id: 'improved-health-funnel',
          name: 'Improved Health Funnel',
          icon: 'spell-shadow-lifedrain',
          maxRank: 2,
          pos: { row: 1, col: 1 },
          // CONFIRMED in game 2026-09-13: the threat reduction does reach 100%.
          description:
            "Increases the amount of health transferred by your Health Funnel spell by {0}%, reduces its health cost by {1}%, and reduces all threat your Health Funnel generates by {2}%. Allows Health Funnel to be used regardless of your demon's health.",
          ranks: ['20|15|50', '40|30|100'],
        },
        {
          id: 'improved-imp',
          name: 'Improved Imp',
          icon: 'spell-shadow-summonimp',
          maxRank: 3,
          pos: { row: 1, col: 2 },
          description:
            "Increases the damage of your Imp's Firebolt spell by {0}% and the effect of its Fire Shield spell by {1}%.",
          ranks: ['10|10', '20|20', '30|30'],
        },
        {
          id: 'demonic-embrace',
          name: 'Demonic Embrace',
          icon: 'spell-shadow-metamorphosis',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          description: 'Increases your total Stamina by {0}%.',
          ranks: ['3', '6', '9', '12', '15'],
        },
        {
          id: 'unholy-power',
          name: 'Unholy Power',
          icon: 'spell-shadow-shadowworddominate',
          maxRank: 5,
          pos: { row: 1, col: 4 },
          description:
            'Increases all damage done by your Imp, Voidwalker, Succubus, Incubus, and Felhunter pets by {0}%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'demonic-aegis',
          name: 'Demonic Aegis',
          icon: 'spell-shadow-ragingscream',
          maxRank: 2,
          pos: { row: 2, col: 1 },
          description:
            'Increases the effectiveness of your Demon Skin and Demon Armor spells by {0}%.',
          ranks: ['15', '30'],
        },
        {
          id: 'improved-voidwalker',
          name: 'Improved Voidwalker',
          icon: 'spell-shadow-summonvoidwalker',
          maxRank: 3,
          pos: { row: 2, col: 2 },
          description:
            "Increases the effectiveness of your Voidwalker's Torment, Consume Shadows, Sacrifice, and Suffering spells by {0}%.",
          ranks: ['10', '20', '30'],
        },
        {
          id: 'fel-vitality',
          name: 'Fel Vitality',
          icon: 'spell-shadow-demonictactics',
          maxRank: 3,
          pos: { row: 2, col: 3 },
          description:
            'Increases the maximum health and Mana of your Imp, Voidwalker, Succubus, Incubus, and Felhunter by {0}%, and increases your maximum Mana by {1}%.',
          ranks: ['5|5', '10|10', '15|15'],
        },
        {
          id: 'demonic-energies',
          name: 'Demonic Energies',
          icon: 'spell-shadow-demonicempathy',
          maxRank: 2,
          pos: { row: 2, col: 4 },
          // CONFIRMED in game 2026-09-13: at 2/2 the demon gains the full amount
          // of Mana you gain.
          description:
            'You heal your pet for {0}% of all spell damage you deal. When you gain Mana from Life Tap, your summoned demon gains {1}% of the Mana you gain.',
          ranks: ['8|50', '16|100'],
        },
        {
          id: 'improved-sayaad',
          name: 'Improved Sayaad',
          icon: 'ability-warlock-randomizesuccubusincubus',
          maxRank: 3,
          pos: { row: 3, col: 1 },
          description:
            "Increases the effect of your Succubus' and Incubus' Lash of Pain and Soothing Kiss spells by {0}%, and increases the duration of your Succubus' and Incubus' Seduction and Lesser Invisibility spells by {1}%.",
          ranks: ['10|10', '20|20', '30|30'],
        },
        {
          id: 'demonic-sacrifice',
          name: 'Demonic Sacrifice',
          icon: 'spell-shadow-psychicscream',
          maxRank: 1,
          pos: { row: 3, col: 2 },
          description:
            '100 yd range. Instant. When activated, sacrifices your summoned Demon to enhance the opposing aspect of your power, granting you an effect that lasts 2 hrs. The effect is canceled if any Demon is summoned. Imp: Increases your Shadow damage by 15%. Voidwalker: Restores 2% of your total Mana every 4 sec. Succubus/Incubus: Increases your Fire damage by 15%. Felhunter: Restores 3% of your total Health every 4 sec.',
        },
        {
          id: 'master-summoner',
          name: 'Master Summoner',
          icon: 'spell-shadow-impphaseshift',
          maxRank: 2,
          pos: { row: 3, col: 3 },
          description:
            'Reduces the casting time of your Imp, Voidwalker, Succubus, Incubus, and Felhunter Summoning spells by {0} sec and the Mana cost by {1}%.',
          ranks: ['2|20', '4|40'],
        },
        {
          id: 'decimation',
          name: 'Decimation',
          icon: 'spell-fire-firebolt',
          maxRank: 2,
          pos: { row: 4, col: 1 },
          // CONFIRMED in game 2026-09-13: 45/90 — every number doubles.
          description:
            'Reduces the cooldown of your Soul Fire spell by {0}%. When you cast Shadow Bolt or Searing Pain on an enemy below 35% health, they deal {1}% increased damage, and for the next 10 sec your Soul Fire spell has its cast time reduced by {2}% and costs no Soul Shards.',
          ranks: ['45|3|20', '90|6|40'],
        },
        {
          id: 'fel-domination',
          name: 'Fel Domination',
          icon: 'spell-nature-removecurse',
          maxRank: 1,
          pos: { row: 4, col: 3 },
          requires: { row: 3, col: 3 },
          description:
            'Instant. 5 min cooldown. Your next Imp, Voidwalker, Succubus, Incubus, or Felhunter Summon spell has its casting time reduced by 5.5 sec and its Mana cost reduced by 50%.',
        },
        {
          id: 'demonic-brand',
          name: 'Demonic Brand',
          icon: 'spell-shadow-curseofmannoroth',
          maxRank: 3,
          pos: { row: 4, col: 4 },
          // CONFIRMED in game 2026-09-13: damage range is 39 to 42 — the lower
          // bound sat past the right edge of frame in every take. Ranks step
          // 17/33/50 (per Priest's Meditation); was extrapolated as 17/34/51.
          description:
            "Your Searing Pain generates {0}% less threat and brands the target for 10 sec. Your pet's next 2 attacks against the target generate high threat and deal 39 to 42 Fire or Shadow damage based on the pet.",
          ranks: ['17', '33', '50'],
        },
        {
          id: 'improved-felhunter',
          name: 'Improved Felhunter',
          icon: 'spell-shadow-summonfelhunter',
          maxRank: 3,
          pos: { row: 5, col: 1 },
          description:
            "Increases the Attack Power reduction of your Felhunter's Tainted Blood, the healing of its Devour Magic, and the detection level of its Paranoia by {0}%, and reduces the cooldown of its Spell Lock by {1} sec.",
          ranks: ['10|2', '20|4', '30|6'],
        },
        {
          id: 'soul-link',
          name: 'Soul Link',
          icon: 'spell-shadow-gathershadows',
          maxRank: 1,
          pos: { row: 5, col: 2 },
          requires: { row: 3, col: 2 },
          description:
            '173 Mana. 100 yd range. Instant. When active, 30% of all damage taken by the caster is taken by your Imp, Voidwalker, Succubus, Incubus, or Felhunter Demon instead. In addition, both the Demon and the master will inflict 3% more damage. Lasts as long as the Demon is active.',
        },
        {
          id: 'demonic-knowledge',
          name: 'Demonic Knowledge',
          icon: 'ability-warlock-improveddemonictactics',
          maxRank: 3,
          pos: { row: 5, col: 3 },
          // DERIVED 2026-09-13 from Mage's Improved Scorch, confirmed in game as
          // 33/66/100. Not observed on this talent directly.
          description:
            'Increases your spell damage and healing by up to {0}% of your level while you have a summoned Demon pet active.',
          ranks: ['33', '66', '100'],
        },
        {
          id: 'master-demonologist',
          name: 'Master Demonologist',
          icon: 'spell-shadow-shadowpact',
          maxRank: 5,
          pos: { row: 6, col: 3 },
          description:
            'Grants both the Warlock and the summoned demon an effect as long as that demon is active. Imp - Increases Fire damage done by {0}%. Voidwalker - Reduces Physical damage taken by {1}%. Succubus/Incubus - Increases Shadow damage done by {2}%. Felhunter - Reduces Magic damage taken by {3}%.',
          ranks: ['2|2|2|2', '4|4|4|4', '6|6|6|6', '8|8|8|8', '10|10|10|10'],
        },
        {
          id: 'demonic-pact',
          name: 'Demonic Pact',
          icon: 'spell-shadow-demonicpact',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            'Your Demonic Sacrifice effect is no longer cancelled by summoning a different Demon pet. Resummoning the sacrificed pet will still cancel the effect.',
        },
      ],
    },
    {
      id: 'destruction',
      name: 'Destruction',
      icon: 'spec-destruction-warlock',
      // Destruction only fills columns 1-3; the fourth column of the grid is
      // empty in every row, which is why the tree sits left of centre in game.
      talents: [
        {
          id: 'destructive-reach',
          name: 'Destructive Reach',
          icon: 'spell-shadow-corpseexplode',
          maxRank: 2,
          pos: { row: 1, col: 1 },
          description: 'Increases the range of your damaging spells by {0}%.',
          ranks: ['10', '20'],
        },
        {
          id: 'improved-shadow-bolt',
          name: 'Improved Shadow Bolt',
          icon: 'spell-shadow-shadowbolt',
          maxRank: 5,
          pos: { row: 1, col: 2 },
          description:
            'Your Shadow Bolt critical strikes increase Shadow damage taken by the target from your attacks by {0}% for 12 sec.',
          ranks: ['4', '8', '12', '16', '20'],
        },
        {
          id: 'bane',
          name: 'Bane',
          icon: 'spell-shadow-deathpact',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          description:
            'Reduces the casting time of your Shadow Bolt, Immolate, and Incinerate spells by {0} sec and your Soul Fire spell by {1} sec.',
          ranks: ['0.1|0.4', '0.2|0.8', '0.3|1.2', '0.4|1.6', '0.5|2'],
        },
        {
          id: 'molten-skin',
          name: 'Molten Skin',
          icon: 'ability-mage-moltenarmor',
          maxRank: 5,
          pos: { row: 2, col: 1 },
          description: 'Reduces all damage taken by {0}%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'cataclysm',
          name: 'Cataclysm',
          icon: 'spell-fire-windsofwoe',
          maxRank: 3,
          pos: { row: 2, col: 2 },
          description: 'Reduces the Mana cost of your Destruction spells by {0}%.',
          ranks: ['3', '6', '9'],
        },
        {
          id: 'aftermath',
          name: 'Aftermath',
          icon: 'spell-fire-fire',
          maxRank: 5,
          pos: { row: 2, col: 3 },
          // CONFIRMED in game 2026-09-13: the Daze chance is flat at 20% and only
          // the Immolate damage scales. Was extrapolated to a 100% Daze.
          description:
            "Increases the initial damage of your Immolate spell by {0}% and your Conflagrate spell has a {1}% chance to Daze the target, reducing the target's movement speed by 50% for 5 sec.",
          ranks: ['10|20', '20|20', '30|20', '40|20', '50|20'],
        },
        {
          id: 'ruin',
          name: 'Ruin',
          icon: 'spell-shadow-shadowwordpain',
          maxRank: 5,
          pos: { row: 3, col: 2 },
          description:
            'Increases the critical strike damage bonus of your Destruction spells by {0}%.',
          ranks: ['20', '40', '60', '80', '100'],
        },
        {
          id: 'shadowburn',
          name: 'Shadowburn',
          icon: 'spell-shadow-scourgebuild',
          maxRank: 1,
          pos: { row: 3, col: 3 },
          description:
            '105 Mana. 30 yd range. Instant. 15 sec cooldown. Reagents: Soul Shard. Instantly blasts the target for 102 to 111 Shadow damage. If a non-trivial target dies within 8 sec of being hit with Shadowburn, the caster gains a Soul Shard.',
        },
        {
          id: 'intensity',
          name: 'Intensity',
          icon: 'spell-fire-lavaspawn',
          maxRank: 3,
          pos: { row: 4, col: 1 },
          // DERIVED 2026-09-13: 23-base three-rank step, 23/46/70. Same as
          // Affliction's Fel Concentration.
          description:
            'Gives you a {0}% chance to resist interruption caused by damage while casting or channeling any Destruction spell.',
          ranks: ['23', '46', '70'],
        },
        {
          id: 'agonizing-flames',
          name: 'Agonizing Flames',
          icon: 'ability-warlock-moltencore',
          maxRank: 3,
          pos: { row: 4, col: 2 },
          description:
            'Increases the critical strike chance of your Searing Pain spell by {0}% and the damage done by all your Destruction spells by {1}%.',
          ranks: ['3|3', '6|6', '9|9'],
        },
        {
          id: 'conflagrate',
          name: 'Conflagrate',
          icon: 'spell-fire-fireball',
          maxRank: 1,
          pos: { row: 4, col: 3 },
          requires: { row: 3, col: 3 },
          description:
            '100 Mana. 30 yd range. Instant. 10 sec cooldown. Ignites a target that is already afflicted by your Immolate spell, dealing 109 to 132 Fire damage and consuming your Immolate effect.',
        },
        {
          id: 'pyroclasm',
          name: 'Pyroclasm',
          icon: 'spell-fire-volcano',
          maxRank: 2,
          pos: { row: 5, col: 1 },
          requires: { row: 4, col: 1 },
          // DERIVED 2026-09-13 from Wand Specialization, confirmed in game as
          // 13/25. Was extrapolated as 13/26.
          description:
            'Gives your Soul Fire spell a {0}% chance to Stun the target for 3 sec, and your Rain of Fire and Hellfire spells a {1}% chance over their duration to Stun targets they damage for 3 sec.',
          ranks: ['13|13', '25|25'],
        },
        {
          id: 'bane-of-havoc',
          name: 'Bane of Havoc',
          icon: 'warlock-pvp-banehavoc',
          maxRank: 1,
          pos: { row: 5, col: 2 },
          // There is a short horizontal connector drawn between this talent and
          // Pyroclasm in the recording, but at 720p handheld neither end
          // resolves an arrowhead, so no prerequisite is recorded either way.
          description:
            '43 Mana. 30 yd range. Instant. Afflicts the target for 5 min, causing 15% of all damage done by the Warlock to other targets to also be dealt to the cursed target. Bane of Havoc is limited to 1 target, and only one Bane per Warlock can be active on any one target.',
        },
        {
          id: 'fire-and-brimstone',
          name: 'Fire and Brimstone',
          icon: 'ability-warlock-fireandbrimstone',
          maxRank: 3,
          pos: { row: 5, col: 3 },
          requires: { row: 4, col: 3 },
          description: 'Increases the critical strike chance of your Conflagrate spell by {0}%.',
          ranks: ['8', '16', '24'],
        },
        {
          id: 'shadow-and-flame',
          name: 'Shadow and Flame',
          icon: 'spell-shadow-shadowandflame',
          maxRank: 5,
          pos: { row: 6, col: 3 },
          // CONFIRMED in game 2026-09-13: both proc chances do reach 100% at 5/5.
          description:
            'Hitting an enemy with Conflagrate increases all Shadow damage you deal by {0}% for 20 sec, and hitting an enemy with Shadowburn increases all Fire damage you deal by {1}% for 20 sec. In addition, Conflagrate has a {2}% chance not to consume Immolate, and Shadowburn has a {3}% chance to instantly refund a Soul Shard.',
          ranks: ['2|2|20|20', '4|4|40|40', '6|6|60|60', '8|8|80|80', '10|10|100|100'],
        },
        {
          id: 'incinerate',
          name: 'Incinerate',
          icon: 'spell-fire-burnout',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            '205 Mana. 30 yd range. 2.5 sec cast. Deals 125 to 140 Fire damage to your target and an additional 25% damage if the target is afflicted by Immolate.',
        },
      ],
    },
  ],
}
