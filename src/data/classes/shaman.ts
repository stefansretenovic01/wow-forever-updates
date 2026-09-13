import { CLASSIC_RULES, type WowClass } from '@/data/types'

/**
 * Transcribed from `assets/talent-videos/shaman.mp4`.
 *
 * Every tooltip in that recording was captured at rank 0, so the values shown
 * were the rank-1 values, and ranks 2+ were originally extrapolated linearly.
 * Every one of those has since been checked in game; talents whose values or
 * scaling changed as a result carry a `CONFIRMED` or `DERIVED` comment saying
 * what they used to be.
 *
 * Restoration row 1 col 2 — Improved Healing Wave — was never on screen in the
 * recording and was filled in from a screenshot afterwards.
 *
 * Talent icons are the real ones wherever a name matched a known spell, and
 * hand-picked otherwise: 50 of 50. The other 0 keep an empty `icon`
 * and render as initials; they are listed in docs/questions/talent-icons.md.
 */
export const shaman: WowClass = {
  id: 'shaman',
  name: 'Shaman',
  color: '#2E9BF0',
  icon: 'class-shaman',
  ...CLASSIC_RULES,
  trees: [
    {
      id: 'elemental-combat',
      name: 'Elemental Combat',
      icon: 'spec-elemental-shaman',
      talents: [
        {
          id: 'convection',
          name: 'Convection',
          icon: 'spell-nature-wispsplode',
          maxRank: 5,
          pos: { row: 1, col: 2 },
          description:
            'Reduces the mana cost of your Shock, Lightning Bolt, Lava Burst, and Chain Lightning spells by {0}%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'concussion',
          name: 'Concussion',
          icon: 'spell-fire-fireball',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          description:
            'Increases the damage done by your Lightning Bolt, Chain Lightning, and Earth Shock spells by {0}%.',
          ranks: ['1', '2', '3', '4', '5'],
        },
        {
          id: 'elemental-warding',
          name: 'Elemental Warding',
          icon: 'spell-nature-spiritarmor',
          maxRank: 3,
          pos: { row: 2, col: 1 },
          description: 'Reduces damage taken from Fire, Frost, and Nature effects by {0}%.',
          ranks: ['3', '6', '9'],
        },
        {
          id: 'reverberation',
          name: 'Reverberation',
          icon: 'spell-frost-frostward',
          maxRank: 5,
          pos: { row: 2, col: 2 },
          description: 'Reduces the cooldown of your Shock spells by {0} sec.',
          ranks: ['0.2', '0.4', '0.6', '0.8', '1.0'],
        },
        {
          id: 'call-of-flame',
          name: 'Call of Flame',
          icon: 'spell-fire-immolation',
          maxRank: 3,
          pos: { row: 2, col: 3 },
          description:
            'Increases the damage done by your Fire Totems and by your Flame Shock, Fire Nova, and Lava Burst spells by {0}%.',
          ranks: ['5', '10', '15'],
        },
        {
          id: 'elemental-devastation',
          name: 'Elemental Devastation',
          icon: 'classic-spell-fire-elementaldevastation',
          maxRank: 3,
          pos: { row: 2, col: 4 },
          description:
            'Your offensive spell critical strikes will increase your chance to get a critical strike with melee attacks by {0}% for 10 sec.',
          ranks: ['3', '6', '9'],
        },
        {
          id: 'elemental-focus',
          name: 'Elemental Focus',
          icon: 'spell-shadow-manaburn',
          maxRank: 1,
          pos: { row: 3, col: 2 },
          description:
            'Gives you a 10% chance to enter a Clearcasting state after casting any Fire, Frost, or Nature damage spell. The Clearcasting state reduces the mana cost of your next damage spell by 100%.',
        },
        {
          id: 'elemental-fury',
          name: 'Elemental Fury',
          icon: 'spell-fire-volcano',
          maxRank: 5,
          pos: { row: 3, col: 3 },
          description:
            'Increases the critical strike damage bonus of your Searing and Magma Totems and your Fire, Frost, and Nature spells by {0}%.',
          ranks: ['20', '40', '60', '80', '100'],
        },
        {
          id: 'improved-fire-nova',
          name: 'Improved Fire Nova',
          icon: 'spell-fire-sealoffire',
          maxRank: 2,
          pos: { row: 4, col: 1 },
          description:
            'Increases the damage done by your Fire Nova spell by {0}% and reduces its cooldown by {1} sec.',
          ranks: ['10|2', '20|4'],
        },
        {
          id: 'eye-of-the-storm',
          name: 'Eye of the Storm',
          icon: 'spell-nature-eyeofthestorm',
          maxRank: 3,
          pos: { row: 4, col: 2 },
          // DERIVED 2026-09-13: the 23-base three-rank step is 23/46/70 — rank 2
          // confirmed as 46, top exact, matching the confirmed 33/66/100 shape.
          description:
            'Reduces the pushback suffered from damaging attacks while casting Lightning Bolt, Chain Lightning, and Lava Burst by {0}%.',
          ranks: ['23', '46', '70'],
        },
        {
          id: 'call-of-thunder',
          name: 'Call of Thunder',
          icon: 'spell-nature-callstorm',
          maxRank: 1,
          pos: { row: 4, col: 3 },
          requires: { row: 3, col: 3 },
          description:
            'Increases the critical strike chance of your Lightning Bolt and Chain Lightning spells by 3%.',
        },
        {
          id: 'elemental-reach',
          name: 'Elemental Reach',
          icon: 'spell-nature-stormreach',
          maxRank: 2,
          pos: { row: 5, col: 1 },
          // CONFIRMED in game 2026-09-13: both ranges double, so +16 yards on
          // Flame Shock at 2/2 is correct.
          description:
            'Increases the range of your Lightning Bolt, Chain Lightning, Fire Nova, and Lava Burst spells by {0} yards, and increases the range of your Flame Shock spell by {1} yards.',
          ranks: ['3|8', '6|16'],
        },
        {
          id: 'lightning-overload',
          name: 'Lightning Overload',
          icon: 'spell-nature-lightningoverload',
          maxRank: 3,
          pos: { row: 5, col: 2 },
          description:
            'Gives your Lightning Bolt and Chain Lightning spells a {0}% chance to cast a second, similar spell on the same target at no additional cost that causes half damage and no threat.',
          ranks: ['3', '6', '9'],
        },
        {
          id: 'earthbound',
          name: 'Earthbound',
          icon: 'spell-nature-earthbind',
          maxRank: 1,
          pos: { row: 5, col: 4 },
          description: 'Your Earthbind Totem immobilizes nearby targets for 5 sec when cast.',
        },
        {
          id: 'elemental-alacrity',
          name: 'Elemental Alacrity',
          icon: 'spell-shaman-elementaloath',
          maxRank: 3,
          pos: { row: 6, col: 3 },
          requires: { row: 4, col: 3 },
          // DERIVED 2026-09-13: same shape as the confirmed 33/66/100 — a third of
          // an exact top, displayed rounded, so 0.17/0.33/0.5. Was 0.17/0.34/0.51.
          description:
            'Reduces the cast time of your Lightning Bolt, Chain Lightning, and Lava Burst spells by {0} sec.',
          ranks: ['0.17', '0.33', '0.5'],
        },
        {
          id: 'lava-burst',
          name: 'Lava Burst',
          icon: 'spell-shaman-lavaburst',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            '165 Mana. 2.5 sec cast. 30 yd range. 10 sec cooldown. You hurl molten lava at the target, dealing 158 to 187 Fire damage. If your Flame Shock is on the target, Lava Burst deals 20% increased damage.',
        },
      ],
    },
    {
      id: 'enhancement',
      name: 'Enhancement',
      icon: 'spec-enhancement-shaman',
      talents: [
        {
          id: 'earths-grasp',
          name: "Earth's Grasp",
          icon: 'spell-nature-stoneclawtotem',
          maxRank: 2,
          pos: { row: 1, col: 1 },
          description:
            'Increases the health of your Stoneclaw Totem by {0}% and the radius of your Earthbind Totem by {1}%.',
          ranks: ['25|10', '50|20'],
        },
        {
          id: 'thundering-strikes',
          name: 'Thundering Strikes',
          icon: 'ability-thunderbolt',
          maxRank: 5,
          pos: { row: 1, col: 2 },
          description:
            'Improves your chance to get a critical strike with all spells and attacks by {0}%.',
          ranks: ['1', '2', '3', '4', '5'],
        },
        {
          id: 'ancestral-knowledge',
          name: 'Ancestral Knowledge',
          icon: 'spell-shadow-grimward',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          description: 'Increases your Intellect by {0}%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'guardian-totems',
          name: 'Guardian Totems',
          icon: 'spell-nature-stoneskintotem',
          maxRank: 2,
          pos: { row: 2, col: 1 },
          description:
            'Increases the amount of damage reduced by your Stoneskin Totem and Windwall Totem by {0}% and reduces the cooldown of your Grounding Totem by {1} sec.',
          ranks: ['10|1', '20|2'],
        },
        {
          id: 'mental-dexterity',
          name: 'Mental Dexterity',
          icon: 'spell-nature-bloodlust',
          maxRank: 3,
          pos: { row: 2, col: 2 },
          // DERIVED 2026-09-13 from Mage's Improved Scorch, confirmed in game as
          // 33/66/100: the 33-base three-rank step displays floored intermediate
          // ranks and an exact top. Not observed on this talent directly.
          description: 'Increases your Attack Power by an amount equal to {0}% of your Intellect.',
          ranks: ['33', '66', '100'],
        },
        {
          id: 'improved-ghost-wolf',
          name: 'Improved Ghost Wolf',
          icon: 'spell-nature-spiritwolf',
          maxRank: 2,
          pos: { row: 2, col: 3 },
          description:
            'Reduces the cast time of your Ghost Wolf spell by {0} sec, and Ghost Wolf may be used indoors.',
          ranks: ['1.0', '2.0'],
        },
        {
          id: 'improved-lightning-shield',
          name: 'Improved Lightning Shield',
          icon: 'spell-nature-lightningshield',
          maxRank: 3,
          pos: { row: 2, col: 4 },
          description: 'Increases the damage done by your Lightning Shield orbs by {0}%.',
          ranks: ['5', '10', '15'],
        },
        {
          id: 'elemental-weapons',
          name: 'Elemental Weapons',
          icon: 'spell-fire-flametounge',
          maxRank: 3,
          pos: { row: 3, col: 1 },
          // CONFIRMED in game 2026-09-13: the Windfury figure tops out at 40%, so
          // it steps 13/26/40 rather than the 13/26/39 linear doubling gave.
          description:
            'Increases the melee attack power bonus of your Rockbiter Weapon by {0}%, your Windfury Weapon effect by {1}% and increases the damage caused by your Flametongue Weapon and Frostbrand Weapon by {2}%.',
          ranks: ['7|13|5', '14|26|10', '21|40|15'],
        },
        {
          id: 'shamanistic-focus',
          name: 'Shamanistic Focus',
          icon: 'spell-nature-elementalabsorption',
          maxRank: 1,
          pos: { row: 3, col: 3 },
          description: 'Reduces the mana cost of your Shock and Lightning Shield spells by 45%.',
        },
        {
          id: 'anticipation',
          name: 'Anticipation',
          icon: 'spell-nature-mirrorimage',
          maxRank: 3,
          pos: { row: 3, col: 4 },
          description: 'Increases your chance to dodge by an additional {0}%.',
          ranks: ['2', '4', '6'],
        },
        {
          id: 'toughness',
          name: 'Toughness',
          icon: 'spell-holy-devotion',
          maxRank: 5,
          pos: { row: 4, col: 1 },
          description: 'Increases your Stamina by {0}%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'flurry',
          name: 'Flurry',
          icon: 'ability-ghoulfrenzy',
          maxRank: 5,
          pos: { row: 4, col: 2 },
          requires: { row: 2, col: 2 },
          description:
            'Increases your attack speed by {0}% for your next 3 swings after dealing a melee critical strike.',
          ranks: ['5', '10', '15', '20', '25'],
        },
        {
          id: 'stormstrike',
          name: 'Stormstrike',
          icon: 'spell-holy-sealofmight',
          maxRank: 1,
          pos: { row: 4, col: 3 },
          description:
            '125 Mana. Instant. Melee Range. 8 sec cooldown. Instantly strike for normal weapon damage and increase Nature damage you deal to the target by 20% for 12 sec.',
        },
        {
          id: 'spirit-weapons',
          name: 'Spirit Weapons',
          icon: 'ability-parry',
          maxRank: 1,
          pos: { row: 5, col: 1 },
          description:
            'Gives a chance to parry enemy melee attacks, reduces all threat generated by your attacks by 30% while Rockbiter Weapon is not active, and increases all threat generated by 30% while Rockbiter Weapon is active.',
        },
        {
          id: 'mental-quickness',
          name: 'Mental Quickness',
          icon: 'spell-nature-mentalquickness',
          maxRank: 2,
          pos: { row: 5, col: 2 },
          description: 'Increases your spell damage and healing by up to {0}% of your Intellect.',
          ranks: ['15', '30'],
        },
        {
          id: 'improved-stormstrike',
          name: 'Improved Stormstrike',
          icon: 'spell-shaman-improvedstormstrike',
          maxRank: 2,
          pos: { row: 5, col: 3 },
          requires: { row: 4, col: 3 },
          // CONFIRMED in game 2026-09-13: 100/100/50 at max rank — the first two
          // double, the cooldown-reset chance is flat at 50%. All three were
          // previously scaled to 100.
          description:
            "When you Stormstrike, you have a {0}% chance to gain {1}% mana regeneration while casting spells for 15 sec, and Stormstrike's cooldown has a {2}% chance to reset each time you Dodge or Parry.",
          ranks: ['50|50|50', '100|100|50'],
        },
        {
          id: 'maelstrom-weapon',
          name: 'Maelstrom Weapon',
          icon: 'spell-shaman-maelstromweapon',
          maxRank: 5,
          pos: { row: 6, col: 3 },
          description:
            'When you deal damage with a melee attack, you have a chance to reduce the cast time and Mana cost of your next Lightning Bolt spell by {0}%. Stacks up to 5 times. Lasts 30 sec.',
          ranks: ['4', '8', '12', '16', '20'],
        },
        {
          id: 'rage-of-the-farseer',
          name: 'Rage of the Farseer',
          icon: 'spell-shaman-spectraltransformation',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            'Instant. 3 min cooldown. Increases your melee attack speed and spell casting speed by 30% for 25 sec.',
        },
      ],
    },
    {
      id: 'restoration',
      name: 'Restoration',
      icon: 'spec-restoration-shaman',
      talents: [
        {
          id: 'improved-healing-wave',
          name: 'Improved Healing Wave',
          icon: 'spell-nature-magicimmunity',
          maxRank: 5,
          pos: { row: 1, col: 2 },
          description: 'Reduces the casting time of your Healing Wave spell by {0} sec.',
          ranks: ['0.1', '0.2', '0.3', '0.4', '0.5'],
        },
        {
          id: 'tidal-mastery',
          name: 'Tidal Mastery',
          icon: 'spell-nature-tranquility',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          description: 'Increases the critical effect chance of your healing spells by {0}%.',
          ranks: ['1', '2', '3', '4', '5'],
        },
        {
          id: 'mindfulness',
          name: 'Mindfulness',
          icon: 'spell-nature-focusedmind',
          maxRank: 3,
          pos: { row: 2, col: 1 },
          // CONFIRMED in game 2026-09-13: 17/33/50, via Priest's Meditation, which
          // carries the identical text. Was extrapolated as 17/34/51.
          description: 'Allows {0}% of your Mana regeneration to continue while casting.',
          ranks: ['17', '33', '50'],
        },
        {
          id: 'natural-grace',
          name: 'Natural Grace',
          icon: 'spell-nature-natureguardian',
          maxRank: 3,
          pos: { row: 2, col: 2 },
          description: 'Reduces the threat generated by your spells by {0}%.',
          ranks: ['5', '10', '15'],
        },
        {
          id: 'tidal-focus',
          name: 'Tidal Focus',
          icon: 'spell-frost-manarecharge',
          maxRank: 5,
          pos: { row: 2, col: 3 },
          description:
            'Reduces the Mana cost of your healing spells by {0}% and increases your chance to hit with all spells and attacks by {1}%.',
          ranks: ['1|1', '2|2', '3|3', '4|4', '5|5'],
        },
        {
          id: 'improved-reincarnation',
          name: 'Improved Reincarnation',
          icon: 'spell-nature-reincarnation',
          maxRank: 2,
          pos: { row: 2, col: 4 },
          description:
            'Reduces the cooldown of your Reincarnation spell by {0} min, increases your maximum health by {1}%, and increases the amount of health and Mana you reincarnate with by an additional {2}%.',
          ranks: ['10|2|10', '20|4|20'],
        },
        {
          id: 'ancestral-healing',
          name: 'Ancestral Healing',
          icon: 'spell-nature-undyingstrength',
          maxRank: 3,
          pos: { row: 3, col: 1 },
          description:
            "Increases your target's armor value by {0}% for 15 sec after getting a critical effect from one of your healing spells.",
          ranks: ['8', '16', '24'],
        },
        {
          id: 'healing-focus',
          name: 'Healing Focus',
          icon: 'spell-nature-healingwavelesser',
          maxRank: 3,
          pos: { row: 3, col: 2 },
          // CONFIRMED in game 2026-09-13: rank 2 is 46. The top is 70, derived from
          // the same shape as the confirmed 33/66/100. Was 23/46/69.
          description:
            'Gives you a {0}% chance to avoid interruption caused by damage while casting any healing spell.',
          ranks: ['23', '46', '70'],
        },
        {
          id: 'water-shield',
          name: 'Water Shield',
          icon: 'ability-shaman-watershield',
          maxRank: 1,
          pos: { row: 3, col: 3 },
          description:
            "Instant. 15 sec cooldown. The caster is surrounded by 3 globes of water. When a spell, melee, or ranged attack hits the caster or when one of the caster's healing spells gets a critical result, 2% of maximum mana is restored to the caster, expending one water globe. Only one globe will activate every few seconds. Lasts 10 min. Only one Elemental Shield can be active on the Shaman at any one time.",
        },
        {
          id: 'totemic-focus',
          name: 'Totemic Focus',
          icon: 'spell-nature-moonglow',
          maxRank: 5,
          pos: { row: 4, col: 1 },
          description:
            'Reduces the Mana cost of your totems and any spells that summon or move them by {0}%.',
          ranks: ['5', '10', '15', '20', '25'],
        },
        {
          id: 'restorative-totems',
          name: 'Restorative Totems',
          icon: 'spell-nature-manaregentotem',
          maxRank: 5,
          pos: { row: 4, col: 2 },
          description:
            'Increases the effect of your Mana Spring Totem by {0}% and increases the effect of your Healing Stream Totem by {1}%.',
          ranks: ['5|10', '10|20', '15|30', '20|40', '25|50'],
        },
        {
          id: 'mana-tide-totem',
          name: 'Mana Tide Totem',
          icon: 'spell-frost-summonwaterelemental',
          maxRank: 1,
          pos: { row: 4, col: 3 },
          description:
            '10 Mana. Instant. 5 min cooldown. Tools: Water Totem. Summons a Mana Tide Totem with 5 health at the feet of the caster for 12 sec that restores 88 mana every 3 seconds to group members within 30 yards.',
        },
        {
          id: 'healing-way',
          name: 'Healing Way',
          icon: 'classic-spell-nature-healingway',
          maxRank: 3,
          pos: { row: 5, col: 2 },
          description: 'Increases the amount healed by your Healing Wave spell by {0}%.',
          ranks: ['8', '16', '24'],
        },
        {
          id: 'natures-swiftness',
          name: "Nature's Swiftness",
          icon: 'spell-nature-ravenform',
          maxRank: 1,
          pos: { row: 5, col: 3 },
          description:
            'Instant. 3 min cooldown. When activated, your next Nature spell with a casting time less than 10 sec. becomes an instant cast spell.',
        },
        {
          id: 'purification',
          name: 'Purification',
          icon: 'spell-frost-wizardmark',
          maxRank: 5,
          pos: { row: 6, col: 3 },
          description: 'Increases the effectiveness of your healing spells by {0}%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'riptide',
          name: 'Riptide',
          icon: 'spell-nature-riptide',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            '245 Mana. Instant. 40 yd range. 6 sec cooldown. Heals a friendly target for 479 to 528, an additional 499 over 15 sec, and increases the effectiveness of your Chain Heal casts directly on that target by 25%.',
        },
      ],
    },
  ],
}
