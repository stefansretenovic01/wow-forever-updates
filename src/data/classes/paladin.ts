import { CLASSIC_RULES, type WowClass } from '@/data/types'

/**
 * Transcribed from `assets/talent-videos/paladin.mp4`.
 *
 * Unlike the priest recording, this paladin already had 21 points spent in
 * Holy, so its tooltips are a mix: the Protection and Retribution trees are
 * empty and show rank-1 values, while eight Holy talents show their *final*
 * rank. For those the per-rank values here are divided down from the maxed
 * number rather than multiplied up from rank 1 — same linear assumption, other
 * direction. Everything the division didn't land cleanly on has since been
 * checked in game and carries a `CONFIRMED` or `DERIVED` comment.
 *
 * Talent icons are the real ones wherever a name matched a known spell, and
 * hand-picked otherwise: 52 of 52. The other 0 keep an empty `icon`
 * and render as initials; they are listed in docs/questions/talent-icons.md.
 */
export const paladin: WowClass = {
  id: 'paladin',
  name: 'Paladin',
  color: '#F48CBA',
  icon: 'class-paladin',
  ...CLASSIC_RULES,
  trees: [
    {
      id: 'holy',
      name: 'Holy',
      icon: 'spec-holy-paladin',
      talents: [
        {
          id: 'improved-holy-strike',
          name: 'Improved Holy Strike',
          icon: 'spell-holy-crusaderstrike',
          maxRank: 2,
          pos: { row: 1, col: 1 },
          description: 'Reduces the cooldown of your Holy Strike ability by {0} sec.',
          ranks: ['1', '2'],
        },
        {
          id: 'divine-strength',
          name: 'Divine Strength',
          icon: 'ability-golemthunderclap',
          maxRank: 5,
          pos: { row: 1, col: 2 },
          description: 'Increases your Strength by {0}%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'divine-intellect',
          name: 'Divine Intellect',
          icon: 'spell-nature-sleep',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          // Tooltip was at 5/5 showing 10%, so rank 1 is 2%.
          description: 'Increases your total Intellect by {0}%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'healing-light',
          name: 'Healing Light',
          icon: 'spell-holy-holybolt',
          maxRank: 3,
          pos: { row: 2, col: 1 },
          // Tooltip was at 3/3 showing 12%.
          description:
            'Increases the amount healed by your Holy Light, Flash of Light, and Holy Shock spells by {0}%.',
          ranks: ['4', '8', '12'],
        },
        {
          id: 'spiritual-focus',
          name: 'Spiritual Focus',
          icon: 'spell-arcane-blink',
          maxRank: 2,
          pos: { row: 2, col: 2 },
          // CONFIRMED in game 2026-09-13: 35/70.
          description:
            "Gives your Flash of Light, Holy Light, and Light's Vigil spells a {0}% chance to not lose casting time when you take damage.",
          ranks: ['35', '70'],
        },
        {
          id: 'improved-seals',
          name: 'Improved Seals',
          icon: 'spell-holy-sealofwrath',
          maxRank: 3,
          pos: { row: 2, col: 3 },
          description: 'Increases the damage done by your Seals and Judgements by {0}%.',
          ranks: ['5', '10', '15'],
        },
        {
          id: 'unyielding-faith',
          name: 'Unyielding Faith',
          icon: 'spell-holy-unyieldingfaith',
          maxRank: 2,
          pos: { row: 2, col: 4 },
          // The tooltip ran off the right edge of the recording in every frame
          // it was up; the 15 read cleanly, the trailing "%." is inferred.
          description: 'Reduces the duration of Fear and Disorient effects on you by {0}%.',
          ranks: ['15', '30'],
        },
        {
          id: 'voice-of-truth',
          name: 'Voice of Truth',
          icon: 'spell-holy-holyguidance',
          maxRank: 1,
          pos: { row: 3, col: 1 },
          description:
            'Instant. 3 min cooldown. Grants you immunity to Silence and Interrupt effects. Lasts 6 sec.',
        },
        {
          id: 'reverence',
          name: 'Reverence',
          icon: 'spell-holy-sealofwisdom',
          maxRank: 3,
          pos: { row: 3, col: 2 },
          // Tooltip was at 3/3 showing 30%.
          description: 'Allows {0}% of your Mana regeneration to continue while casting.',
          ranks: ['10', '20', '30'],
        },
        {
          id: 'purifying-power',
          name: 'Purifying Power',
          icon: 'spell-holy-purifyingpower',
          maxRank: 2,
          pos: { row: 3, col: 3 },
          // CONFIRMED in game 2026-09-13: rank 1 is 16%, not the 16.5 that halving
          // the 2/2 tooltip produced.
          description:
            'Reduces the mana cost of your Cleanse and Purify spells by {0}% and reduces the cooldown of your Exorcism and Holy Wrath spells by {1}%.',
          ranks: ['10|16', '20|33'],
        },
        {
          id: 'infusion-of-light',
          name: 'Infusion of Light',
          icon: 'ability-paladin-infusionoflight',
          maxRank: 2,
          pos: { row: 4, col: 1 },
          // Tooltip was at 2/2 showing 1.0 sec.
          description:
            'Your Holy Shock and Flash of Light critical hits reduce the cast time of your next Holy Light cast within 15 sec by {0} sec.',
          ranks: ['0.5', '1.0'],
        },
        {
          id: 'illumination',
          name: 'Illumination',
          icon: 'spell-holy-greaterheal',
          maxRank: 5,
          pos: { row: 4, col: 2 },
          requires: { row: 3, col: 2 },
          // The only tooltip in the recording that showed a Next Rank block:
          // 20% at rank 1, 40% at rank 2. The 50% mana return is flat.
          description:
            "After getting a critical effect from your Flash of Light, Holy Light, Light's Vigil, or Holy Shock heal spell you have a {0}% chance to gain Mana equal to 50% of the base cost of the spell.",
          ranks: ['20', '40', '60', '80', '100'],
        },
        {
          id: 'divine-favor',
          name: 'Divine Favor',
          icon: 'spell-holy-heal',
          maxRank: 1,
          pos: { row: 4, col: 3 },
          description:
            '37 Mana. Instant. 2 min cooldown. When activated, gives your next Flash of Light, Holy Light, or Holy Shock spell a 100% critical effect chance.',
        },
        {
          id: 'divine-precision',
          name: 'Divine Precision',
          icon: 'spell-holy-divinepurpose',
          maxRank: 3,
          pos: { row: 5, col: 1 },
          requires: { row: 5, col: 2 },
          // CONFIRMED in game 2026-09-13: 6% per rank, so 18% at 3/3. The priest's
          // Holy Precision has the same shape and the same values.
          description: 'Increases your chance to hit with Holy spells by {0}%.',
          ranks: ['6', '12', '18'],
        },
        {
          id: 'holy-shock',
          name: 'Holy Shock',
          icon: 'spell-holy-searinglight',
          maxRank: 1,
          pos: { row: 5, col: 2 },
          description:
            '160 Mana. Instant. Enemy: 20 yd range. Friendly: 40 yd range. 10 sec cooldown. Blasts the target with Holy energy, causing 129 to 139 Holy damage to an enemy, or 110 to 118 healing to an ally.',
        },
        {
          id: 'consecrated-ground',
          name: 'Consecrated Ground',
          icon: 'ability-paladin-righteousvengeance',
          maxRank: 2,
          pos: { row: 5, col: 3 },
          description:
            'Gives your Holy spells {0}% increased damage against the first 4 enemies that enter your Consecration.',
          ranks: ['5', '10'],
        },
        {
          id: 'holy-power',
          name: 'Holy Power',
          icon: 'spell-holy-power',
          maxRank: 5,
          pos: { row: 6, col: 3 },
          description:
            'Increases the critical strike chance of your Holy Shock spell by {0}%, and all other spells by {1}%.',
          ranks: ['3|1', '6|2', '9|3', '12|4', '15|5'],
        },
        {
          id: 'lights-vigil',
          name: "Light's Vigil",
          icon: 'spell-holy-auramastery',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            "730 Mana. 1.5 sec cast. Enemy: 20 yd range. Friendly: 40 yd range. 6 sec cooldown. Applies Light's Vigil to the target for 30 sec. Your next Holy Shock cast on them triggers no cooldown and causes friendly targets to heal their party for 315 to 333, or enemy targets to suffer 175 to 189 Holy damage and refund 75% of Light's Vigil's Mana cost. You may only have 1 Light's Vigil active per Paladin, per party.",
        },
      ],
    },
    {
      id: 'protection',
      name: 'Protection',
      icon: 'spec-protection-paladin',
      talents: [
        {
          id: 'toughness',
          name: 'Toughness',
          icon: 'spell-holy-devotion',
          maxRank: 5,
          pos: { row: 1, col: 2 },
          description: 'Increases your armor value from items by {0}%.',
          ranks: ['2', '4', '6', '8', '10'],
        },
        {
          id: 'redoubt',
          name: 'Redoubt',
          icon: 'ability-defend',
          maxRank: 5,
          pos: { row: 1, col: 3 },
          // CONFIRMED in game 2026-09-13: the 10% proc chance is flat; only the
          // block value scales. Was extrapolated with both growing.
          description:
            'Damaging melee attacks against you have a {0}% chance to increase your chance to block by {1}%. Lasts 10 sec or 5 blocks.',
          ranks: ['10|6', '10|12', '10|18', '10|24', '10|30'],
        },
        {
          id: 'precision',
          name: 'Precision',
          icon: 'ability-marksmanship',
          maxRank: 3,
          pos: { row: 2, col: 1 },
          description: 'Increases your chance to hit with all spells and attacks by {0}%.',
          ranks: ['1', '2', '3'],
        },
        {
          id: 'guardians-favor',
          name: "Guardian's Favor",
          icon: 'spell-holy-sealofprotection',
          maxRank: 2,
          pos: { row: 2, col: 2 },
          description:
            'Reduces the cooldown of your Blessing of Protection by {0} min and increases the duration of your Blessing of Freedom by {1} sec.',
          ranks: ['1|3', '2|6'],
        },
        {
          id: 'anticipation',
          name: 'Anticipation',
          icon: 'spell-magic-lesserinvisibilty',
          maxRank: 5,
          pos: { row: 2, col: 4 },
          description: 'Increases your Defense Skill by {0}.',
          ranks: ['4', '8', '12', '16', '20'],
        },
        {
          id: 'improved-seal-of-fury',
          name: 'Improved Seal of Fury',
          icon: 'spell-holy-sealoffury',
          maxRank: 1,
          pos: { row: 3, col: 1 },
          description:
            "When Seal of Fury's shield is fully absorbed, restore 38 Mana, increased by 15% per level the attacker is above you, up to 45%.",
        },
        {
          id: 'improved-righteous-fury',
          name: 'Improved Righteous Fury',
          icon: 'spell-holy-sealoffury',
          maxRank: 3,
          pos: { row: 3, col: 2 },
          description: 'While Righteous Fury is active, all damage taken is reduced by {0}%.',
          ranks: ['2', '4', '6'],
        },
        {
          id: 'shield-specialization',
          name: 'Shield Specialization',
          icon: 'inv-shield-06',
          maxRank: 3,
          pos: { row: 3, col: 3 },
          requires: { row: 1, col: 3 },
          // CONFIRMED in game 2026-09-13: the block proc reaches 100% at 3/3 and
          // the Mana percentage is flat. Was extrapolated as 99% with the Mana
          // scaling to 18%.
          description:
            'Increases the amount of damage absorbed by your shield by {0}%, and gives your blocks a {1}% chance to restore {2}% of your maximum Mana. May only occur once every 3 sec.',
          ranks: ['10|33|6', '20|66|6', '30|100|6'],
        },
        {
          id: 'sacred-duty',
          name: 'Sacred Duty',
          icon: 'spell-holy-sealofprotection',
          maxRank: 2,
          pos: { row: 3, col: 4 },
          description:
            "Increases your total Stamina by {0}% and reduces the cooldown of your Divine Shield, Divine Protection, and Templar's Bulwark spells by {1} sec.",
          ranks: ['2|30', '4|60'],
        },
        {
          id: 'swift-judgement',
          name: 'Swift Judgement',
          icon: 'ability-paladin-judgementsofthejust',
          maxRank: 1,
          pos: { row: 4, col: 1 },
          requires: { row: 3, col: 1 },
          description:
            'Instant. 1 min cooldown. Finishes the remaining cooldown on your Judgement ability and reduces the Mana cost of your next Judgement by 100%.',
        },
        {
          id: 'one-handed-weapon-specialization',
          name: 'One-Handed Weapon Specialization',
          icon: 'inv-sword-20',
          maxRank: 3,
          pos: { row: 4, col: 2 },
          description: 'Increases the damage you deal with one-handed melee weapons by {0}%.',
          ranks: ['3', '6', '9'],
        },
        {
          id: 'improved-hammer-of-justice',
          name: 'Improved Hammer of Justice',
          icon: 'spell-holy-sealofmight',
          maxRank: 3,
          pos: { row: 4, col: 3 },
          description: 'Decreases the cooldown of your Hammer of Justice spell by {0} sec.',
          ranks: ['5', '10', '15'],
        },
        {
          id: 'templars-bulwark',
          name: "Templar's Bulwark",
          icon: 'ability-paladin-shieldofthetemplar',
          maxRank: 1,
          pos: { row: 5, col: 2 },
          description:
            '110 Mana. Instant. 5 min cooldown. When activated, this ability grants you an absorb shield equal to 100% of your maximum health for 8 sec. Applies Forbearance for 1 min. Cannot be cast while Forbearance is active.',
        },
        {
          id: 'reckoning',
          name: 'Reckoning',
          icon: 'spell-holy-blessingofstrength',
          maxRank: 5,
          pos: { row: 5, col: 3 },
          // CONFIRMED in game 2026-09-13: the second proc tops out at 20%, not
          // 100% — the tooltip shows the full-rank figure, so it divides by 5
          // rather than multiplying. Was extrapolated as 20/40/60/80/100.
          description:
            'Gives you a {0}% chance to gain an extra attack after Blocking a melee attack and a {1}% chance to gain an extra attack after being the victim of a non-periodic critical strike.',
          ranks: ['8|4', '16|8', '24|12', '32|16', '40|20'],
        },
        {
          id: 'iron-creed',
          name: 'Iron Creed',
          icon: 'spell-holy-devotionaura',
          maxRank: 5,
          pos: { row: 6, col: 3 },
          // The missing "by" after "ability" is in the game text, not a typo here.
          description:
            'Increases the threat generated by your Holy Strike ability {0}%. While Righteous Fury is active, Holy Strike also reduces your damage taken by {1}% for 6 sec.',
          ranks: ['5|2', '10|4', '15|6', '20|8', '25|10'],
        },
        {
          id: 'holy-shield',
          name: 'Holy Shield',
          icon: 'classic-spell-holy-blessingofprotection',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          requires: { row: 5, col: 2 },
          description:
            '150 Mana. Instant. 10 sec cooldown. Requires Shields. Increases chance to block by 20% for 10 sec, and deals 110 Holy damage for each attack blocked while active. Damage caused by Holy Shield causes 20% additional threat. Each block expends a charge. 4 charges.',
        },
      ],
    },
    {
      id: 'retribution',
      name: 'Retribution',
      icon: 'spec-retribution-paladin',
      talents: [
        {
          id: 'deflection',
          name: 'Deflection',
          icon: 'ability-parry',
          maxRank: 5,
          pos: { row: 1, col: 2 },
          description: 'Increases your Parry chance by {0}%.',
          ranks: ['1', '2', '3', '4', '5'],
        },
        {
          id: 'benediction',
          name: 'Benediction',
          icon: 'spell-frost-windwalkon',
          maxRank: 3,
          pos: { row: 1, col: 3 },
          description: 'Reduces the Mana cost of all instant cast spells and abilities by {0}%.',
          ranks: ['2', '4', '6'],
        },
        {
          id: 'improved-judgement',
          name: 'Improved Judgement',
          icon: 'spell-holy-righteousfury',
          maxRank: 2,
          pos: { row: 2, col: 1 },
          description: 'Decreases the cooldown of your Judgement ability by {0} sec.',
          ranks: ['1', '2'],
        },
        {
          id: 'holy-conduit',
          name: 'Holy Conduit',
          icon: 'spell-holy-surgeoflight',
          maxRank: 2,
          pos: { row: 2, col: 2 },
          description:
            'Reduces the mana cost of your Consecration, Holy Wrath, Exorcism, and Hammer of Wrath spells by {0}%.',
          ranks: ['20', '40'],
        },
        {
          id: 'conviction',
          name: 'Conviction',
          icon: 'spell-holy-retributionaura',
          maxRank: 5,
          pos: { row: 2, col: 3 },
          description: 'Increases your chance to get a critical strike with melee attacks by {0}%.',
          ranks: ['1', '2', '3', '4', '5'],
        },
        {
          id: 'vindication',
          name: 'Vindication',
          icon: 'spell-holy-vindication',
          maxRank: 3,
          pos: { row: 3, col: 1 },
          description:
            "Gives your damaging melee attacks a chance to reduce the target's Attack Power by {0} and increase your Attack Power by {1}% for 30 sec.",
          ranks: ['42|1', '84|2', '126|3'],
        },
        {
          id: 'sanctified-judgement',
          name: 'Sanctified Judgement',
          icon: 'ability-paladin-judgementofthewise',
          maxRank: 3,
          pos: { row: 3, col: 2 },
          // CONFIRMED in game 2026-09-13: the chance scales to 100% but the Mana
          // return is flat at 20%, the same shape as Shield Specialization. Was
          // extrapolated as 33/66/99 with the Mana growing to 60%.
          description:
            'Gives your Judgement ability a {0}% chance to return {1}% of the Mana cost of the judged seal.',
          ranks: ['33|20', '66|20', '100|20'],
        },
        {
          id: 'seal-of-command',
          name: 'Seal of Command',
          icon: 'ability-warrior-innerrage',
          maxRank: 1,
          pos: { row: 3, col: 3 },
          description:
            "65 Mana. Instant. Gives the Paladin a chance to deal additional Holy damage equal to 70% of normal weapon damage. Only one Seal can be active on the Paladin at any one time. Lasts 30 sec. Unleashing this Seal's energy will judge an enemy, instantly causing 68 to 73 Holy damage, 137 to 146 if the target is stunned or incapacitated.",
        },
        {
          id: 'pursuit-of-justice',
          name: 'Pursuit of Justice',
          icon: 'spell-holy-persuitofjustice',
          maxRank: 2,
          pos: { row: 3, col: 4 },
          description:
            'Increases movement speed and mounted movement speed by {0}%. This does not stack with other movement speed increasing effects.',
          ranks: ['8', '16'],
        },
        {
          id: 'eye-for-an-eye',
          name: 'Eye for an Eye',
          icon: 'spell-holy-eyeforaneye',
          maxRank: 2,
          pos: { row: 4, col: 1 },
          description:
            "All critical strikes against you cause {0}% of the damage taken to the attacker as well. The damage caused by Eye for an Eye will not exceed 50% of the Paladin's total health.",
          ranks: ['5', '10'],
        },
        {
          id: 'sacred-arbiter',
          name: 'Sacred Arbiter',
          icon: 'ability-paladin-hammeroftherighteous',
          maxRank: 1,
          pos: { row: 4, col: 3 },
          description:
            'Increases the damage of your Holy Strike ability by 10% and causes it to refresh all Judgement effects on the target.',
        },
        {
          id: 'crusade',
          name: 'Crusade',
          icon: 'ability-paladin-sanctifiedwrath',
          maxRank: 2,
          pos: { row: 4, col: 4 },
          description:
            'Increases all damage dealt by {0}%. Increased by an additional {1}% against Demon and Undead targets.',
          ranks: ['1|1', '2|2'],
        },
        {
          id: 'two-handed-weapon-specialization',
          name: 'Two-Handed Weapon Specialization',
          icon: 'inv-hammer-04',
          maxRank: 3,
          pos: { row: 5, col: 1 },
          description: 'Increases the damage you deal with two-handed melee weapons by {0}%.',
          ranks: ['3', '6', '9'],
        },
        {
          id: 'vengeance',
          name: 'Vengeance',
          icon: 'ability-racial-avatar',
          maxRank: 3,
          pos: { row: 5, col: 2 },
          requires: { row: 3, col: 2 },
          description:
            'Increases your Physical and Holy damage dealt by {0}% for 30 sec after landing a critical strike. Stacks up to 5 times.',
          ranks: ['1', '2', '3'],
        },
        {
          id: 'repentance',
          name: 'Repentance',
          icon: 'spell-holy-prayerofhealing',
          maxRank: 1,
          pos: { row: 5, col: 3 },
          description:
            '60 Mana. Instant. 20 yd range. 1 min cooldown. Puts the enemy target in a state of meditation, incapacitating them for up to 6 sec. Any damage caused will awaken the target. Only works against Humanoids.',
        },
        {
          id: 'champion-of-the-light',
          name: 'Champion of the Light',
          icon: 'ability-paladin-sheathoflight',
          maxRank: 3,
          pos: { row: 6, col: 2 },
          // DERIVED 2026-09-13 from Mage's Improved Scorch, confirmed in game as
          // 33/66/100. Not observed on this talent directly.
          description: 'Increases your spell damage and healing by up to {0}% of your Intellect.',
          ranks: ['33', '66', '100'],
        },
        {
          id: 'instrument-of-law',
          name: 'Instrument of Law',
          icon: 'ability-paladin-artofwar',
          maxRank: 2,
          pos: { row: 6, col: 3 },
          description:
            'Reduces the cast time of your Hammer of Wrath by {0} sec, and reduces all threat you generate by {1}% while Righteous Fury is not active.',
          ranks: ['0.5|10', '1|20'],
        },
        {
          id: 'twist-of-light',
          name: 'Twist of Light',
          icon: 'ability-paladin-toweroflight',
          maxRank: 1,
          pos: { row: 7, col: 2 },
          description:
            "Requires Level 40. When you replace your Seal of Command, Seal of Righteousness, Seal of Fury, or Seal of Justice with a different Seal, gain an Echo. Your next melee attack applies the replaced Seal's effects, consuming the Echo.",
        },
      ],
    },
  ],
}
