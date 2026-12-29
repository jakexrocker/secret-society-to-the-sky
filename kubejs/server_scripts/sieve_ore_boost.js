// Metal ore drops from sieving gravel, crushed deepslate, crushed netherrack and crushed blackstone.
// Change ORE_MULTIPLIER to tune how much you get, then run /reload. 1 = the old amounts, 2 = double, 3 = triple.
const ORE_MULTIPLIER = 2

ServerEvents.recipes(event => {
  // [block, drop, chance per roll for each mesh]. [3, 0.1] means three rolls at 10%.
  // Iron on flint and better already includes the earlier doubling.
  const DROPS = [
    ['gravel', 'exdeorum:aluminum_ore_chunk', { string: 0.04, flint: 0.05, iron: 0.06, golden: 0.07, diamond: 0.08, netherite: 0.09 }],
    ['gravel', 'exdeorum:boron_ore_chunk', { string: 0.03, flint: 0.0325, iron: 0.045, golden: 0.04, diamond: 0.06, netherite: 0.065 }],
    ['gravel', 'exdeorum:copper_ore_chunk', { string: 0.08, flint: 0.1, iron: 0.12, golden: 0.07, diamond: 0.07, netherite: 0.1 }],
    ['gravel', 'exdeorum:gold_ore_chunk', { string: 0.03, flint: 0.04, iron: 0.06, golden: 0.1, diamond: 0.08, netherite: 0.09 }],
    ['gravel', 'exdeorum:iron_ore_chunk', { string: 0.1, flint: 0.24, iron: 0.28, golden: 0.28, diamond: 0.3, netherite: 0.34 }],
    ['gravel', 'exdeorum:lead_ore_chunk', { string: 0.04, flint: 0.05, iron: 0.06, golden: 0.07, diamond: 0.09, netherite: 0.11 }],
    ['gravel', 'exdeorum:magnesium_ore_chunk', { string: 0.07, flint: 0.075, iron: 0.09, golden: 0.04, diamond: 0.105, netherite: 0.12 }],
    ['gravel', 'exdeorum:nickel_ore_chunk', { string: 0.04, flint: 0.055, iron: 0.07, golden: 0.07, diamond: 0.09, netherite: 0.1 }],
    ['gravel', 'exdeorum:osmium_ore_chunk', { string: 0.03, flint: 0.04, iron: 0.045, golden: 0.05, diamond: 0.07, netherite: 0.09 }],
    ['gravel', 'exdeorum:silver_ore_chunk', { string: 0.04, flint: 0.05, iron: 0.055, golden: 0.12, diamond: 0.08, netherite: 0.11 }],
    ['gravel', 'exdeorum:thorium_ore_chunk', { string: 0.05, flint: 0.055, iron: 0.065, golden: 0.04, diamond: 0.07, netherite: 0.075 }],
    ['gravel', 'exdeorum:tin_ore_chunk', { string: 0.06, flint: 0.07, iron: 0.09, golden: 0.07, diamond: 0.11, netherite: 0.12 }],
    ['gravel', 'exdeorum:zinc_ore_chunk', { string: 0.035, flint: 0.04, iron: 0.06, golden: 0.05, diamond: 0.08, netherite: 0.08 }],
    ['gravel', 'minecraft:gold_nugget', { golden: 0.08, netherite: 0.04 }],
    ['gravel', 'minecraft:raw_gold', { golden: 0.02, netherite: 0.01 }],
    ['crushed_deepslate', 'exdeorum:boron_ore_chunk', { string: 0.05, flint: 0.06, iron: 0.06, golden: 0.065, diamond: 0.08, netherite: 0.09 }],
    ['crushed_deepslate', 'exdeorum:copper_ore_chunk', { string: 0.12, flint: 0.11, iron: 0.1, golden: 0.09, diamond: 0.09, netherite: 0.1 }],
    ['crushed_deepslate', 'exdeorum:gold_ore_chunk', { string: 0.08, flint: 0.08, iron: 0.09, golden: 0.15, diamond: 0.13, netherite: 0.15 }],
    ['crushed_deepslate', 'exdeorum:iron_ore_chunk', { string: 0.12, flint: 0.26, iron: 0.3, golden: 0.3, diamond: 0.36, netherite: 0.4 }],
    ['crushed_deepslate', 'exdeorum:lead_ore_chunk', { string: 0.05, flint: 0.08, iron: 0.1, golden: 0.09, diamond: 0.11, netherite: 0.12 }],
    ['crushed_deepslate', 'exdeorum:lithium_ore_chunk', { string: 0.045, flint: 0.05, iron: 0.06, golden: 0.065, diamond: 0.08, netherite: 0.085 }],
    ['crushed_deepslate', 'exdeorum:magnesium_ore_chunk', { string: 0.09, flint: 0.1, iron: 0.11, golden: 0.12, diamond: 0.12, netherite: 0.14 }],
    ['crushed_deepslate', 'exdeorum:nickel_ore_chunk', { string: 0.04, flint: 0.06, iron: 0.09, golden: 0.11, diamond: 0.11, netherite: 0.15 }],
    ['crushed_deepslate', 'exdeorum:osmium_ore_chunk', { string: 0.06, flint: 0.08, iron: 0.1, golden: 0.09, diamond: 0.12, netherite: 0.14 }],
    ['crushed_deepslate', 'exdeorum:platinum_ore_chunk', { string: 0.03, flint: 0.05, iron: 0.065, golden: 0.09, diamond: 0.075, netherite: 0.09 }],
    ['crushed_deepslate', 'exdeorum:silver_ore_chunk', { string: 0.05, flint: 0.08, iron: 0.1, golden: 0.15, diamond: 0.11, netherite: 0.12 }],
    ['crushed_deepslate', 'exdeorum:thorium_ore_chunk', { string: 0.06, flint: 0.065, iron: 0.075, golden: 0.075, diamond: 0.095, netherite: 0.11 }],
    ['crushed_deepslate', 'exdeorum:tin_ore_chunk', { string: 0.05, flint: 0.07, iron: 0.11, golden: 0.12, diamond: 0.13, netherite: 0.16 }],
    ['crushed_deepslate', 'exdeorum:uranium_ore_chunk', { string: 0.04, flint: 0.06, iron: 0.08, golden: 0.07, diamond: 0.1, netherite: 0.12 }],
    ['crushed_deepslate', 'minecraft:gold_nugget', { golden: [3, 0.1] }],
    ['crushed_deepslate', 'minecraft:raw_gold', { golden: 0.05 }],
    ['crushed_deepslate', 'bigreactors:raw_yellorium', { flint: 0.06, iron: 0.081, golden: 0.102, diamond: 0.123, netherite: 0.144 }],
    ['crushed_deepslate', 'powah:uraninite_raw', { flint: 0.06, iron: 0.081, golden: 0.102, diamond: 0.123, netherite: 0.144 }],
    ['crushed_netherrack', 'exdeorum:cobalt_ore_chunk', { string: 0.04, flint: 0.05, iron: 0.065, golden: 0.07, diamond: 0.09, netherite: 0.11 }],
    ['crushed_netherrack', 'minecraft:gold_nugget', { string: 0.07, flint: 0.08, iron: 0.1, golden: 0.14, diamond: 0.12, netherite: 0.12 }],
    ['crushed_netherrack', 'minecraft:raw_gold', { golden: 0.03 }],
    ['crushed_netherrack', 'occultism:raw_iesnium', { iron: 0.02, golden: 0.027, diamond: 0.034, netherite: 0.041 }],
    ['crushed_blackstone', 'minecraft:gold_nugget', { string: [4, 0.2], flint: [4, 0.225], iron: [4, 0.25], golden: [8, 0.325], diamond: [4, 0.275], netherite: [4, 0.325] }]
  ]
  const BLOCK_ID = { gravel: 'minecraft:gravel' }

  DROPS.forEach(row => {
    const block = row[0]
    const drop = row[1]
    const chances = row[2]
    const file = drop.split(':')[1]
    const isPack = !drop.startsWith('exdeorum:') && !drop.startsWith('minecraft:')

    Object.keys(chances).forEach(mesh => {
      const value = chances[mesh]
      const rolls = Array.isArray(value) ? value[0] : 1
      const chance = Array.isArray(value) ? value[1] : value

      const add = (kind, ingredient, baseRolls) => {
        // More rolls instead of a higher chance, so it can never pass 100%.
        const newRolls = Math.ceil(baseRolls * ORE_MULTIPLIER)
        event.remove({ id: `${isPack ? 'secretozone' : 'exdeorum'}:${kind}/${block}/${mesh}/${file}` })
        event.custom({
          type: `exdeorum:${kind}`,
          ingredient: ingredient,
          mesh: { item: `exdeorum:${mesh}_mesh` },
          result: { count: 1, id: drop },
          result_amount: { type: 'minecraft:binomial', n: newRolls, p: chance * baseRolls * ORE_MULTIPLIER / newRolls }
        }).id(`secretsociety:${kind}/${block}/${mesh}/${file}`)
      }

      add('sieve', { item: BLOCK_ID[block] || `exdeorum:${block}` }, rolls)
      // The pack's own additions have no compressed version.
      if (!isPack) add('compressed_sieve', { tag: `exdeorum:compressed/${block}` }, rolls * 7)
    })
  })
})
