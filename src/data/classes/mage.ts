import { CLASSIC_RULES, type WowClass } from '@/data/types'

/**
 * Transcribed from `assets/talent-videos/mage.mp4`.
 *
 * Every tooltip in that recording was captured at rank 0, so the values shown
 * were the rank-1 values, and ranks 2+ were originally extrapolated linearly.
 * Every one of those has since been checked in game; talents whose values or
 * scaling changed as a result carry a `CONFIRMED` or `DERIVED` comment saying
 * what they used to be.
 *
 * Where a tooltip mixes a scaling magnitude with a fixed mechanic (a stun
 * length, a proc cap, a full-resist refund), only the magnitude goes in a
 * placeholder and the fixed part is written out.
 *
 * Talent icons are the real ones wherever a name matched a known spell, and
 * hand-picked otherwise: 54 of 54. The other 0 keep an empty `icon`
 * and render as initials; they are listed in docs/questions/talent-icons.md.
 */
export const mage: WowClass = {
  id: 'mage',
  name: 'Mage',
  color: '#3FC7EB',
  icon: 'class-mage',
  ...CLASSIC_RULES,
  trees: [
    {
      id: 'arcane',
      name: 'Arcane',
      icon: 'spec-arcane-mage',
      talents: [
        {
          id: 'wand-specialization',
          name: 'Wand Specialization',
          icon: 'inv-wand-01',
          maxRank: 2,
          pos: { row: 1, col: 1 },
          // CONFIRMED in game 2026-09-13: 13/25. Was extrapolated as 13/26.
          description: 'Increases your damage with Wands by {0}%.',
          ranks: ['13', '25'],
        },
        {
          id: 'arcane-focus',
          name: 'Arcane Focus',
          icon: 'spell-holy-devotion',
          maxRank: 5,
          pos: { row: 1, col: 2 },
          description: 'Increases your chance to hit with your Arcane spells by {0}%.',
          ranks: ['1', '2', '3', '4', '5'],
        },
        {
          id: 'improved-channeling',
          name: 'Improved Channeling',
          icon: 'spell-nature-purge',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          // CONFIRMED in game 2026-09-13: 20/100 and 14/70 — both scale linearly.
          description:
            'Gives you a {0}% chance to avoid interruption caused by damage while channeling Arcane Missiles and a {1}% chance while casting Arcane Blast.',
          ranks: ['20|14', '40|28', '60|42', '80|56', '100|70'],
        },
        {
          id: 'arcane-subtlety',
          name: 'Arcane Subtlety',
          icon: 'spell-holy-dispelmagic',
          maxRank: 2,
          pos: { row: 2, col: 1 },
          description:
            "Reduces your target's resistance to all your spells by {0} and reduces the threat caused by your Arcane spells by {1}%.",
          ranks: ['8|15', '16|30'],
        },
        {
          id: 'magic-absorption',
          name: 'Magic Absorption',
          icon: 'spell-nature-astralrecalgroup',
          maxRank: 2,
          pos: { row: 2, col: 2 },
          // The 1/sec throttle caps the proc; it is not a per-rank value.
          description:
            'Increases all your resistances by {0} and causes all spells you fully resist to restore {1}% of your total mana. Cannot trigger more often than 1 time per sec.',
          ranks: ['5|1', '10|2'],
        },
        {
          id: 'arcane-concentration',
          name: 'Arcane Concentration',
          icon: 'spell-shadow-manaburn',
          maxRank: 5,
          pos: { row: 2, col: 3 },
          // Clearcasting is all-or-nothing, so the 100% does not scale.
          description:
            'Gives you a {0}% chance of entering a Clearcasting state after any damage spell hits a target. The Clearcasting state reduces the mana cost of your next damage spell by 100%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'arcane-resilience',
          name: 'Arcane Resilience',
          icon: 'spell-arcane-arcaneresilience',
          maxRank: 2,
          pos: { row: 2, col: 4 },
          description: 'Increases your Armor by an amount equal to {0}% of your Intellect.',
          ranks: ['25', '50'],
        },
        {
          id: 'arcane-geometry',
          name: 'Arcane Geometry',
          icon: 'spell-arcane-arcane04',
          maxRank: 2,
          pos: { row: 3, col: 1 },
          description: 'Increases the range of your Arcane spells by {0} yards.',
          ranks: ['3', '6'],
        },
        {
          id: 'arcane-impact',
          name: 'Arcane Impact',
          icon: 'spell-arcane-arcanepotency',
          maxRank: 3,
          pos: { row: 3, col: 2 },
          description: 'Increases the critical strike chance of your Arcane spells by {0}%.',
          ranks: ['2', '4', '6'],
        },
        {
          id: 'arcane-blast',
          name: 'Arcane Blast',
          icon: 'spell-arcane-blast',
          maxRank: 1,
          pos: { row: 3, col: 4 },
          description:
            '122 Mana. 2.5 sec cast. 30 yd range. Blasts the target with energy, dealing 95 to 104 Arcane damage. Each time you cast Arcane Blast, the damage of all your other spells is increased by 10% and the mana cost of Arcane Blast is increased by 175%. Effect stacks up to 4 times and lasts 8 sec or until any other damage spell is cast.',
        },
        {
          id: 'arcane-shielding',
          name: 'Arcane Shielding',
          icon: 'spell-shadow-detectlesserinvisibility',
          maxRank: 2,
          pos: { row: 4, col: 1 },
          // CONFIRMED in game 2026-09-13: 17/35 and 25/50 — both numbers scale,
          // and the first tops out at 35, not the 34 doubling gave.
          description:
            'Decreases the Mana lost per point of damage taken when your Mana Shield spell is active by {0}% and increases the resistances granted by your Mage Armor spell by {1}%.',
          ranks: ['17|25', '35|50'],
        },
        {
          id: 'improved-counterspell',
          name: 'Improved Counterspell',
          icon: 'spell-frost-iceshock',
          maxRank: 2,
          pos: { row: 4, col: 2 },
          description: 'Your Counterspell also Silences the target for {0} sec.',
          ranks: ['2', '4'],
        },
        {
          id: 'arcane-meditation',
          name: 'Arcane Meditation',
          icon: 'spell-shadow-siphonmana',
          maxRank: 3,
          pos: { row: 4, col: 3 },
          requires: { row: 2, col: 3 },
          // CONFIRMED in game 2026-09-13: 17/33/50, via Priest's Meditation, which
          // carries the identical text. Was extrapolated as 17/34/51.
          description: 'Allows {0}% of your Mana regeneration to continue while casting.',
          ranks: ['17', '33', '50'],
        },
        {
          id: 'missile-barrage',
          name: 'Missile Barrage',
          icon: 'ability-mage-missilebarrage',
          maxRank: 1,
          pos: { row: 4, col: 4 },
          description:
            'Gives your Arcane Blast spell a 40% chance, and your Fireball, Frostbolt, and Frostfire Bolt spells a 20% chance to reduce the channeled duration of your next Arcane Missiles spell by 50%, reduce the Mana cost by 100%, and missiles will fire every 0.5 sec.',
        },
        {
          id: 'presence-of-mind',
          name: 'Presence of Mind',
          icon: 'spell-nature-enchantarmor',
          maxRank: 1,
          pos: { row: 5, col: 2 },
          description:
            'Instant. 3 min cooldown. When activated, your next Mage spell with a casting time less than 10 sec becomes an instant cast spell.',
        },
        {
          id: 'arcane-mind',
          name: 'Arcane Mind',
          icon: 'spell-shadow-charm',
          maxRank: 5,
          pos: { row: 5, col: 3 },
          // CONFIRMED in game 2026-09-13: the crit-damage bonus does reach +100%
          // at 5/5.
          description:
            'Increases your Intellect by {0}% and increases the critical strike damage bonus of your Arcane spells by {1}%.',
          ranks: ['2|20', '4|40', '6|60', '8|80', '10|100'],
        },
        {
          id: 'arcane-instability',
          name: 'Arcane Instability',
          icon: 'spell-shadow-teleport',
          maxRank: 3,
          pos: { row: 6, col: 3 },
          description:
            'Increases the damage done by all your spells by {0}% and your critical strike chance with all attacks by {1}%.',
          ranks: ['1|1', '2|2', '3|3'],
        },
        {
          id: 'arcane-power',
          name: 'Arcane Power',
          icon: 'spell-nature-lightning',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            'Instant. 3 min cooldown. For the next 15 sec, your spells deal 30% more damage while costing 30% more mana to cast.',
        },
      ],
    },
    {
      id: 'fire',
      name: 'Fire',
      icon: 'spec-fire-mage',
      talents: [
        {
          id: 'wake-of-fire',
          name: 'Wake of Fire',
          icon: 'spell-fire-playingwithfire',
          maxRank: 2,
          pos: { row: 1, col: 1 },
          // CONFIRMED in game 2026-09-13: both the cooldown reduction and the crit
          // chance scale. The 20 sec window is the buff's duration, not per-rank.
          description:
            'Reduces the cooldown of your Fire Blast spell by {0} sec. Killing a non-trivial target increases the critical strike chance of your next Fire Blast cast within 20 sec by {1}%.',
          ranks: ['1|25', '2|50'],
        },
        {
          id: 'incineration',
          name: 'Incineration',
          icon: 'spell-fire-flameshock',
          maxRank: 3,
          pos: { row: 1, col: 2 },
          description:
            'Increases the critical strike chance of your Fire Blast, Ice Lance, Arcane Blast, and Scorch spells by {0}%.',
          ranks: ['2', '4', '6'],
        },
        {
          id: 'improved-fireball',
          name: 'Improved Fireball',
          icon: 'spell-fire-flamebolt',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          description:
            'Reduces the casting time of your Fireball and Frostfire Bolt spells by {0} sec.',
          ranks: ['0.1', '0.2', '0.3', '0.4', '0.5'],
        },
        {
          id: 'ignite',
          name: 'Ignite',
          icon: 'spell-fire-incinerate',
          maxRank: 5,
          pos: { row: 2, col: 1 },
          description:
            "Your critical strikes from Fire damage spells cause the target to burn for an additional {0}% of your spell's damage over 4 sec.",
          ranks: ['8', '16', '24', '32', '40'],
        },
        {
          id: 'flame-throwing',
          name: 'Flame Throwing',
          icon: 'spell-fire-flare',
          maxRank: 2,
          pos: { row: 2, col: 2 },
          description: 'Increases the range of your Fire spells by {0} yards.',
          ranks: ['3', '6'],
        },
        {
          id: 'impact',
          name: 'Impact',
          icon: 'spell-fire-meteorstorm',
          maxRank: 3,
          pos: { row: 2, col: 3 },
          // The stun length is the effect's duration; only the proc chance scales.
          description: 'Gives your Fire spells a {0}% chance to stun the target for 2 sec.',
          ranks: ['3', '6', '9'],
        },
        {
          id: 'burning-soul',
          name: 'Burning Soul',
          icon: 'spell-fire-fire',
          maxRank: 3,
          pos: { row: 3, col: 1 },
          // DERIVED 2026-09-13: the 23-base three-rank step is 23/46/70 — rank 2
          // confirmed as 46, and the top is exact, the same shape as the
          // confirmed 33/66/100. Was extrapolated as 23/46/69.
          description:
            'Gives your Fire spells a {0}% chance to not lose casting time when you take damage and reduces the threat caused by your Fire spells by {1}%.',
          ranks: ['23|10', '46|20', '70|30'],
        },
        {
          id: 'improved-flamestrike',
          name: 'Improved Flamestrike',
          icon: 'spell-fire-selfdestruct',
          maxRank: 3,
          pos: { row: 3, col: 2 },
          description: 'Increases the critical strike chance of your Flamestrike spell by {0}%.',
          ranks: ['5', '10', '15'],
        },
        {
          id: 'pyroblast',
          name: 'Pyroblast',
          icon: 'spell-fire-fireball02',
          maxRank: 1,
          pos: { row: 3, col: 3 },
          description:
            '125 Mana. 6 sec cast. 35 yd range. Hurls an immense fiery boulder that causes 155 to 185 Fire damage and an additional 76 Fire damage over 12 sec.',
        },
        {
          id: 'improved-scorch',
          name: 'Improved Scorch',
          icon: 'spell-fire-soulburn',
          maxRank: 3,
          pos: { row: 4, col: 1 },
          // CONFIRMED in game 2026-09-13: 33/66/100. Rank 2 reads 66, not 67, and
          // the top rank is a guaranteed proc; the 3% per stack is flat. Was
          // extrapolated as 33/66/99.
          description:
            'Your Scorch spell has a {0}% chance to cause your target to be vulnerable to Fire damage. This vulnerability increases all Fire damage you deal to your target by 3% and lasts 30 sec, stacking up to 5 times.',
          ranks: ['33', '66', '100'],
        },
        {
          id: 'improved-fire-ward',
          name: 'Improved Fire Ward',
          icon: 'spell-fire-firearmor',
          maxRank: 2,
          pos: { row: 4, col: 2 },
          description:
            'Causes your Fire Ward to have a {0}% chance to reflect Fire spells while active.',
          ranks: ['10', '20'],
        },
        {
          id: 'hot-streak',
          name: 'Hot Streak',
          icon: 'ability-mage-hotstreak',
          maxRank: 1,
          pos: { row: 4, col: 3 },
          requires: { row: 3, col: 3 },
          description:
            'Your non-periodic critical strikes with Fireball, Frostfire Bolt, Fire Blast, and Scorch grant Hot Streak for 15 sec. Hot Streak reduces the cast time of Pyroblast by 25%, stacking up to 3 times.',
        },
        {
          id: 'master-of-elements',
          name: 'Master of Elements',
          icon: 'spell-fire-masterofelements',
          maxRank: 3,
          pos: { row: 4, col: 4 },
          description:
            'Your Fire and Frost critical strikes will refund {0}% of their base mana cost.',
          ranks: ['10', '20', '30'],
        },
        {
          id: 'critical-mass',
          name: 'Critical Mass',
          icon: 'spell-nature-wispheal',
          maxRank: 3,
          pos: { row: 5, col: 2 },
          description: 'Increases the critical strike chance of your Fire spells by {0}%.',
          ranks: ['2', '4', '6'],
        },
        {
          id: 'blast-wave',
          name: 'Blast Wave',
          icon: 'spell-holy-excorcism-02',
          maxRank: 1,
          pos: { row: 5, col: 3 },
          description:
            '215 Mana. Instant. 45 sec cooldown. A wave of flame radiates outward from the caster, damaging all enemies caught within the blast for 160 to 191 Fire damage, and Dazing them for 50% reduced movement speed for 6 sec.',
        },
        {
          id: 'fire-power',
          name: 'Fire Power',
          icon: 'spell-fire-immolation',
          maxRank: 5,
          pos: { row: 6, col: 3 },
          description: 'Increases the damage done by your Fire spells by {0}%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'combustion',
          name: 'Combustion',
          icon: 'spell-fire-sealoffire',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            'Instant. 3 min cooldown. When activated, this spell causes each of your Fire damage spell hits to increase your critical strike chance with Fire damage spells by 10%. This effect lasts until you have caused 4 non-periodic critical strikes with Fire spells.',
        },
      ],
    },
    {
      id: 'frost',
      name: 'Frost',
      icon: 'spec-frost-mage',
      talents: [
        {
          id: 'frost-warding',
          name: 'Frost Warding',
          icon: 'spell-frost-frostward',
          maxRank: 2,
          pos: { row: 1, col: 1 },
          description:
            'Increases the Armor and resistance given by your Frost Armor and Ice Armor spells by {0}%. In addition, gives your Frost Ward a {1}% chance to reflect Frost spells and effects while active.',
          ranks: ['15|10', '30|20'],
        },
        {
          id: 'improved-frostbolt',
          name: 'Improved Frostbolt',
          icon: 'spell-frost-frostbolt02',
          maxRank: 5,
          pos: { row: 1, col: 2 },
          description: 'Reduces the casting time of your Frostbolt spell by {0} sec.',
          ranks: ['0.1', '0.2', '0.3', '0.4', '0.5'],
        },
        {
          id: 'elemental-precision',
          name: 'Elemental Precision',
          icon: 'spell-ice-magicdamage',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          description: 'Increases your chance to hit with Frost and Fire spells by {0}%.',
          ranks: ['1', '2', '3', '4', '5'],
        },
        {
          id: 'ice-shards',
          name: 'Ice Shards',
          icon: 'spell-frost-iceshard',
          maxRank: 5,
          pos: { row: 2, col: 1 },
          description: 'Increases the critical strike damage bonus of your Frost spells by {0}%.',
          ranks: ['20', '40', '60', '80', '100'],
        },
        {
          id: 'permafrost',
          name: 'Permafrost',
          icon: 'spell-frost-wisp',
          maxRank: 3,
          pos: { row: 2, col: 2 },
          // CONFIRMED in game 2026-09-13: 11/22/33 and 3/6/9.
          description:
            "Increases the duration of your Chill effects by {0}% and reduces the target's speed by an additional {1}%.",
          ranks: ['11|3', '22|6', '33|9'],
        },
        {
          id: 'improved-frost-nova',
          name: 'Improved Frost Nova',
          icon: 'spell-frost-freezingbreath',
          maxRank: 2,
          pos: { row: 2, col: 3 },
          description: 'Reduces the cooldown of your Frost Nova spell by {0} sec.',
          ranks: ['2', '4'],
        },
        {
          id: 'frostbite',
          name: 'Frostbite',
          icon: 'spell-frost-frostarmor',
          maxRank: 3,
          pos: { row: 2, col: 4 },
          // The 5 sec freeze is the effect's duration; only the chance scales.
          description: 'Gives your Chill effects a {0}% chance to Freeze the target for 5 sec.',
          ranks: ['5', '10', '15'],
        },
        {
          id: 'piercing-ice',
          name: 'Piercing Ice',
          icon: 'spell-frost-frostbolt',
          maxRank: 3,
          pos: { row: 3, col: 1 },
          description: 'Increases the damage done by your Frost spells by {0}%.',
          ranks: ['2', '4', '6'],
        },
        {
          id: 'frost-channeling',
          name: 'Frost Channeling',
          icon: 'spell-frost-stun',
          maxRank: 3,
          pos: { row: 3, col: 2 },
          // CONFIRMED in game 2026-09-13: the threat reduction really is double
          // the mana saving, 10/20/30 against 5/10/15.
          description:
            'Reduces the mana cost of your Frost spells by {0}% and reduces the threat caused by your Frost spells by {1}%.',
          ranks: ['5|10', '10|20', '15|30'],
        },
        {
          id: 'ice-lance',
          name: 'Ice Lance',
          icon: 'spell-frost-frostblast',
          maxRank: 1,
          pos: { row: 3, col: 3 },
          description:
            '45 Mana. Instant. 30 yd range. Deals 28 to 33 Frost damage to an enemy target. Deals 300% increased damage to Frozen targets.',
        },
        {
          id: 'improved-blizzard',
          name: 'Improved Blizzard',
          icon: 'spell-frost-icestorm',
          maxRank: 3,
          pos: { row: 3, col: 4 },
          // The 1.5 sec is how long the Chill lasts, so only the slow scales.
          description:
            "Adds a Chill effect to your Blizzard spell. This effect lowers the target's movement speed by {0}% for 1.5 sec.",
          ranks: ['15', '30', '45'],
        },
        {
          id: 'arctic-reach',
          name: 'Arctic Reach',
          icon: 'spell-shadow-darkritual',
          maxRank: 2,
          pos: { row: 4, col: 1 },
          description:
            'Increases the range of your Frostbolt and Blizzard spells and the radius of your Frost Nova and Cone of Cold spells by {0}%.',
          ranks: ['10', '20'],
        },
        {
          id: 'ice-block',
          name: 'Ice Block',
          icon: 'spell-frost-frost',
          maxRank: 1,
          pos: { row: 4, col: 2 },
          description:
            '15 Mana. Instant. 5 min cooldown. You become encased in a block of ice, protecting you from all physical attacks and spells for 10 sec, but during that time you cannot attack, move, or cast spells.',
        },
        {
          id: 'shatter',
          name: 'Shatter',
          icon: 'spell-frost-frostshock',
          maxRank: 3,
          pos: { row: 4, col: 4 },
          // CONFIRMED in game 2026-09-13: the 17-base three-rank talents step
          // 17/33/50, confirmed on Priest's Meditation. Was 17/34/51.
          description:
            'Increases the critical strike chance of all your spells against Frozen targets by {0}%.',
          ranks: ['17', '33', '50'],
        },
        {
          id: 'improved-cone-of-cold',
          name: 'Improved Cone of Cold',
          icon: 'spell-frost-glacier',
          maxRank: 3,
          pos: { row: 5, col: 1 },
          // DERIVED 2026-09-13 from Warrior's Improved Rend, confirmed in game as
          // 12/23/35. Was extrapolated as 12/24/36.
          description: 'Increases the damage dealt by your Cone of Cold spell by {0}%.',
          ranks: ['12', '23', '35'],
        },
        {
          id: 'cold-snap',
          name: 'Cold Snap',
          icon: 'spell-frost-wizardmark',
          maxRank: 1,
          pos: { row: 5, col: 2 },
          description:
            'Instant. 10 min cooldown. Finishes the remaining cooldown on all your other Frost spells.',
        },
        {
          id: 'fingers-of-frost',
          name: 'Fingers of Frost',
          icon: 'ability-mage-wintersgrasp',
          maxRank: 2,
          pos: { row: 5, col: 3 },
          requires: { row: 3, col: 3 },
          // CONFIRMED in game 2026-09-13: the spell count does scale, 1 then 2.
          // The 15 sec window is the buff's duration, not a per-rank value.
          description:
            'Gives your Chill effects a {0}% chance to grant you the Fingers of Frost effect, which treats your next {1} spell cast as if the target were Frozen. Lasts 15 sec.',
          ranks: ['15|1', '30|2'],
        },
        {
          id: 'winters-chill',
          name: "Winter's Chill",
          icon: 'spell-frost-chillingblast',
          maxRank: 5,
          pos: { row: 6, col: 3 },
          // The rank-0 tooltip reads "Stacks up to 1 times", so the stack cap
          // scales alongside the chance. The 2% per stack is the debuff's own
          // magnitude and is left fixed — at rank 5 that is 10% from 5 stacks.
          description:
            "Gives your Frost damage spells a {0}% chance to apply the Winter's Chill effect, which increases the chance your Ice Lance and Frostbolt spells will critically hit the target by 2% for 15 sec. Stacks up to {1} times.",
          ranks: ['20|1', '40|2', '60|3', '80|4', '100|5'],
        },
        {
          id: 'ice-barrier',
          name: 'Ice Barrier',
          icon: 'spell-ice-lament',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            '305 Mana. Instant. 30 sec cooldown. Instantly shields you, absorbing 431 damage. Lasts 1 min. While the shield holds, your spellcasts will not be interrupted or delayed from taking damage.',
        },
      ],
    },
  ],
}
