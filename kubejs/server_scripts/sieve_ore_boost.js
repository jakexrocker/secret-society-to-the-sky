// Secret Society - sieve drops by mesh (v4.9)
// Every better mesh gives a lot more than the one before it. This replaces the old doubling (ORE_MULTIPLIER).
//
// Each row is: block, drop, [string, flint, iron, golden, diamond, netherite].
// The numbers are how many you get on average from ONE block, before Fortune. 0.2 is one in five blocks, 4 is four per block.
// Four ore chunks make one raw ore. 0 means this file adds no drop for that mesh.
// Hand sieves and the mechanical sieve share these numbers. Compressed blocks give COMPRESSED times as much.
// Pebbles, saplings, plants and most seeds are not in this list and keep Ex Deorum's own rates.
// To tune, change a number and run /reload.
const SIEVE_COMPRESSED = 7

ServerEvents.recipes(event => {
  const MESHES = ['string', 'flint', 'iron', 'golden', 'diamond', 'netherite']
  const DROPS = [
    // Iron and gold
    ['gravel', 'exdeorum:iron_ore_chunk', [0.5, 0.8, 1.1, 1.6, 2.5, 4]],
    ['gravel', 'exdeorum:gold_ore_chunk', [0.25, 0.45, 0.7, 1.25, 2, 3.2]],
    ['crushed_deepslate', 'exdeorum:iron_ore_chunk', [0.6, 0.95, 1.3, 1.9, 3, 4.8]],
    ['crushed_deepslate', 'exdeorum:gold_ore_chunk', [0.3, 0.55, 0.85, 1.5, 2.4, 3.8]],
    ['sand', 'minecraft:iron_nugget', [0.3, 0.5, 0.8, 1.2, 1.8, 3]],
    ['sand', 'minecraft:gold_nugget', [0.25, 0.4, 0.65, 1.1, 1.6, 2.8]],
    ['red_sand', 'minecraft:gold_nugget', [0.15, 0.25, 0.4, 0.6, 0.8, 1.4]],
    ['red_sand', 'minecraft:raw_gold', [0.05, 0.1, 0.17, 0.3, 0.5, 0.9]],
    ['dust', 'minecraft:iron_nugget', [0, 0, 0.25, 0.4, 0.65, 1.2]],
    ['dust', 'minecraft:gold_nugget', [0, 0, 0, 0.36, 0.5, 0.9]],
    ['crushed_netherrack', 'minecraft:gold_nugget', [0.5, 0.9, 1.5, 2.5, 4, 7]],
    ['crushed_blackstone', 'minecraft:gold_nugget', [1.6, 2.4, 3.2, 5.2, 7, 12]],
    // Other metals
    ['gravel', 'exdeorum:aluminum_ore_chunk', [0.084, 0.112, 0.14, 0.168, 0.224, 0.336]],
    ['gravel', 'exdeorum:boron_ore_chunk', [0.063, 0.084, 0.105, 0.126, 0.168, 0.252]],
    ['gravel', 'exdeorum:copper_ore_chunk', [0.168, 0.224, 0.28, 0.336, 0.448, 0.672]],
    ['gravel', 'exdeorum:lead_ore_chunk', [0.084, 0.112, 0.14, 0.168, 0.224, 0.336]],
    ['gravel', 'exdeorum:magnesium_ore_chunk', [0.147, 0.196, 0.245, 0.294, 0.392, 0.588]],
    ['gravel', 'exdeorum:nickel_ore_chunk', [0.084, 0.112, 0.14, 0.168, 0.224, 0.336]],
    ['gravel', 'exdeorum:osmium_ore_chunk', [0.063, 0.084, 0.105, 0.126, 0.168, 0.252]],
    ['gravel', 'exdeorum:silver_ore_chunk', [0.084, 0.112, 0.14, 0.168, 0.224, 0.336]],
    ['gravel', 'exdeorum:thorium_ore_chunk', [0.105, 0.14, 0.175, 0.21, 0.28, 0.42]],
    ['gravel', 'exdeorum:tin_ore_chunk', [0.126, 0.168, 0.21, 0.252, 0.336, 0.504]],
    ['gravel', 'exdeorum:zinc_ore_chunk', [0.0735, 0.098, 0.123, 0.147, 0.196, 0.294]],
    ['crushed_deepslate', 'exdeorum:boron_ore_chunk', [0.105, 0.14, 0.175, 0.21, 0.28, 0.42]],
    ['crushed_deepslate', 'exdeorum:copper_ore_chunk', [0.252, 0.336, 0.42, 0.504, 0.672, 1.01]],
    ['crushed_deepslate', 'exdeorum:lead_ore_chunk', [0.105, 0.14, 0.175, 0.21, 0.28, 0.42]],
    ['crushed_deepslate', 'exdeorum:lithium_ore_chunk', [0.0945, 0.126, 0.158, 0.189, 0.252, 0.378]],
    ['crushed_deepslate', 'exdeorum:magnesium_ore_chunk', [0.189, 0.252, 0.315, 0.378, 0.504, 0.756]],
    ['crushed_deepslate', 'exdeorum:nickel_ore_chunk', [0.084, 0.112, 0.14, 0.168, 0.224, 0.336]],
    ['crushed_deepslate', 'exdeorum:osmium_ore_chunk', [0.126, 0.168, 0.21, 0.252, 0.336, 0.504]],
    ['crushed_deepslate', 'exdeorum:platinum_ore_chunk', [0.063, 0.084, 0.105, 0.126, 0.168, 0.252]],
    ['crushed_deepslate', 'bigreactors:raw_yellorium', [0, 0.168, 0.23, 0.295, 0.39, 0.56]],
    ['crushed_deepslate', 'exdeorum:silver_ore_chunk', [0.105, 0.14, 0.175, 0.21, 0.28, 0.42]],
    ['crushed_deepslate', 'exdeorum:thorium_ore_chunk', [0.126, 0.168, 0.21, 0.252, 0.336, 0.504]],
    ['crushed_deepslate', 'exdeorum:tin_ore_chunk', [0.105, 0.14, 0.175, 0.21, 0.28, 0.42]],
    ['crushed_deepslate', 'powah:uraninite_raw', [0, 0.168, 0.23, 0.295, 0.39, 0.56]],
    ['crushed_deepslate', 'exdeorum:uranium_ore_chunk', [0.084, 0.112, 0.14, 0.168, 0.224, 0.336]],
    ['crushed_netherrack', 'exdeorum:cobalt_ore_chunk', [0.084, 0.112, 0.14, 0.168, 0.224, 0.336]],
    ['crushed_netherrack', 'occultism:raw_iesnium', [0, 0, 0.056, 0.077, 0.112, 0.168]],
    // Gems, dusts and fuel
    ['gravel', 'minecraft:amethyst_shard', [0.01, 0.015, 0.048, 0.12, 0.12, 0.24]],
    ['gravel', 'minecraft:coal', [0.1, 0.125, 0.18, 0.3, 0.3, 0.3]],
    ['gravel', 'minecraft:diamond', [0.02, 0.03, 0.06, 0.135, 0.16, 0.3]],
    ['gravel', 'minecraft:emerald', [0.01, 0.015, 0.048, 0.135, 0.14, 0.27]],
    ['gravel', 'minecraft:lapis_lazuli', [0.03, 0.05, 0.096, 0.15, 0.22, 0.33]],
    ['crushed_deepslate', 'minecraft:amethyst_shard', [0.05, 0.06, 0.072, 0.12, 0.14, 0.3]],
    ['crushed_deepslate', 'actuallyadditions:black_quartz', [0, 0.07, 0.113, 0.178, 0.287, 0.504]],
    ['crushed_deepslate', 'minecraft:diamond', [0.04, 0.05, 0.072, 0.12, 0.16, 0.3]],
    ['crushed_deepslate', 'minecraft:emerald', [0.03, 0.04, 0.06, 0.105, 0.16, 0.3]],
    ['crushed_deepslate', 'mekanism:fluorite_gem', [0, 0, 0.048, 0.081, 0.136, 0.246]],
    ['crushed_deepslate', 'minecraft:lapis_lazuli', [0.04, 0.05, 0.096, 0.105, 0.24, 0.42]],
    ['crushed_deepslate', 'ae2:sky_stone_block', [0, 0.08, 0.13, 0.204, 0.328, 0.576]],
    ['sand', 'ae2:certus_quartz_crystal', [0.03, 0.04, 0.072, 0.105, 0.18, 0.285]],
    ['sand', 'ae2:charged_certus_quartz_crystal', [0.005, 0.005, 0.015, 0.0225, 0.04, 0.105]],
    ['sand', 'minecraft:prismarine_crystals', [0, 0, 0.072, 0.12, 0.18, 0.36]],
    ['sand', 'minecraft:prismarine_shard', [0, 0, 0.072, 0.12, 0.18, 0.36]],
    ['sand', 'mekanism:salt', [0, 0.06, 0.0972, 0.153, 0.246, 0.432]],
    ['red_sand', 'minecraft:redstone', [0.08, 0.09, 0.132, 0.132, 0.28, 0.51]],
    ['dust', 'minecraft:blaze_powder', [0.03, 0.04, 0.06, 0.09, 0.12, 0.3]],
    ['dust', 'minecraft:bone_meal', [0.1, 0.11, 0.144, 0.165, 0.2, 0.39]],
    ['dust', 'ae2:certus_quartz_dust', [0.06, 0.07, 0.09, 0.12, 0.2, 0.33]],
    ['dust', 'minecraft:glowstone_dust', [0.04, 0.07, 0.108, 0.165, 0.22, 0.45]],
    ['dust', 'minecraft:gunpowder', [0.1, 0.11, 0.156, 0.195, 0.28, 0.42]],
    ['dust', 'minecraft:redstone', [0.06, 0.09, 0.12, 0.18, 0.24, 0.42]],
    ['dust', 'ae2:sky_dust', [0.06, 0.07, 0.09, 0.12, 0.2, 0.33]],
    ['crushed_netherrack', 'minecraft:blaze_powder', [0.08, 0.09, 0.12, 0.165, 0.28, 0.45]],
    ['crushed_netherrack', 'minecraft:gunpowder', [0.08, 0.09, 0.12, 0.165, 0.26, 0.39]],
    ['crushed_netherrack', 'minecraft:magma_cream', [0.05, 0.06, 0.084, 0.12, 0.2, 0.3]],
    ['crushed_netherrack', 'minecraft:quartz', [0.08, 0.09, 0.132, 0.195, 0.26, 0.45]],
    ['crushed_blackstone', 'minecraft:gunpowder', [0.07, 0.09, 0.108, 0.15, 0.22, 0.33]],
    ['crushed_blackstone', 'minecraft:magma_cream', [0.08, 0.09, 0.108, 0.15, 0.22, 0.36]],
    ['soul_sand', 'minecraft:glowstone_dust', [0.06, 0.07, 0.072, 0.135, 0.22, 0.39]],
    ['soul_sand', 'minecraft:gunpowder', [0.07, 0.08, 0.084, 0.15, 0.22, 0.42]],
    ['soul_sand', 'minecraft:quartz', [0.12, 0.14, 0.18, 0.255, 0.38, 0.63]],
    // Rare drops
    ['gravel', 'mysticalagriculture:prosperity_shard', [0, 0, 0, 0, 0.41, 0.72]],
    ['crushed_deepslate', 'armorplus:frost_crystal', [0, 0, 0, 0.12, 0.216, 0.408]],
    ['crushed_netherrack', 'minecraft:blaze_rod', [0, 0.02, 0.0324, 0.051, 0.082, 0.144]],
    ['crushed_netherrack', 'armorplus:lava_crystal', [0, 0, 0.12, 0.203, 0.34, 0.615]],
    ['crushed_blackstone', 'minecraft:ancient_debris', [0.02, 0.03, 0.048, 0.075, 0.12, 0.3]],
    ['soul_sand', 'minecraft:ghast_tear', [0.06, 0.07, 0.072, 0.12, 0.18, 0.33]],
    ['soul_sand', 'mysticalagriculture:soulium_dust', [0, 0.1, 0.162, 0.255, 0.41, 0.72]],
    ['soul_sand', 'minecraft:wither_skeleton_skull', [0, 0, 0.0024, 0.00405, 0.0068, 0.0123]],
    ['soul_sand', 'mysticalagradditions:withering_soul', [0, 0, 0.012, 0.0203, 0.034, 0.0615]],
    ['crushed_end_stone', 'rftoolsbase:dimensionalshard', [0, 0.08, 0.13, 0.204, 0.328, 0.576]],
    ['crushed_end_stone', 'draconicevolution:draconium_dust', [0, 0.06, 0.0972, 0.153, 0.246, 0.432]],
    ['crushed_end_stone', 'minecraft:echo_shard', [0, 0, 0, 0, 0, 0.09]],
    ['crushed_end_stone', 'minecraft:ender_eye', [0.02, 0.03, 0.048, 0.105, 0.18, 0.27]],
    ['crushed_end_stone', 'minecraft:ender_pearl', [0.07, 0.08, 0.12, 0.18, 0.3, 0.51]],
    ['crushed_end_stone', 'minecraft:sculk_shrieker', [0, 0, 0, 0, 0, 0.03]],
    ['dirt', 'mysticalagriculture:inferium_essence', [0, 0.12, 0.194, 0.306, 0.492, 0.864]],
    // Unchanged on normal blocks, listed so compressed blocks give them too
    ['dirt', 'farmersdelight:cabbage_seeds', [0.04, 0.054, 0.068, 0.082, 0.096, 0.11]],
    ['dirt', 'actuallyadditions:canola_seeds', [0.04, 0.054, 0.068, 0.082, 0.096, 0.11]],
    ['dirt', 'actuallyadditions:coffee_beans', [0.04, 0.054, 0.068, 0.082, 0.096, 0.11]],
    ['dirt', 'occultism:datura_seeds', [0.04, 0.054, 0.068, 0.082, 0.096, 0.11]],
    ['dirt', 'actuallyadditions:flax_seeds', [0.04, 0.054, 0.068, 0.082, 0.096, 0.11]],
    ['dirt', 'farmersdelight:onion', [0.04, 0.054, 0.068, 0.082, 0.096, 0.11]],
    ['dirt', 'farmersdelight:rice', [0.04, 0.054, 0.068, 0.082, 0.096, 0.11]],
    ['dirt', 'immersiveengineering:seed', [0.05, 0.0675, 0.085, 0.102, 0.12, 0.138]],
    ['dirt', 'farmersdelight:tomato_seeds', [0.04, 0.054, 0.068, 0.082, 0.096, 0.11]]
  ]
  // Gold nuggets and raw gold from these blocks are now part of the gold numbers above.
  const FOLDED = [
    ['gravel', 'gold_nugget'], ['gravel', 'raw_gold'],
    ['crushed_deepslate', 'gold_nugget'], ['crushed_deepslate', 'raw_gold'],
    ['crushed_netherrack', 'raw_gold']
  ]
  const KINDS = ['sieve', 'compressed_sieve']
  const VANILLA = ['gravel', 'sand', 'red_sand', 'soul_sand', 'dirt']

  const removeOld = (kind, block, mesh, file) => {
    event.remove({ id: `exdeorum:${kind}/${block}/${mesh}/${file}` })
    event.remove({ id: `secretozone:${kind}/${block}/${mesh}/${file}` })
  }

  FOLDED.forEach(row => {
    KINDS.forEach(kind => MESHES.forEach(mesh => removeOld(kind, row[0], mesh, row[1])))
  })

  DROPS.forEach(row => {
    const block = row[0]
    const drop = row[1]
    const file = drop.split(':')[1]

    MESHES.forEach((mesh, i) => {
      const perBlock = row[2][i]
      if (perBlock <= 0) return

      KINDS.forEach(kind => {
        const compressed = kind === 'compressed_sieve'
        const average = compressed ? perBlock * SIEVE_COMPRESSED : perBlock
        // Enough rolls that no single roll is above 80%, so big amounts still vary a little.
        const rolls = Math.max(1, Math.ceil(average / 0.8))
        removeOld(kind, block, mesh, file)
        event.custom({
          type: `exdeorum:${kind}`,
          ingredient: compressed
            ? { tag: `exdeorum:compressed/${block}` }
            : { item: `${VANILLA.includes(block) ? 'minecraft' : 'exdeorum'}:${block}` },
          mesh: { item: `exdeorum:${mesh}_mesh` },
          result: { count: 1, id: drop },
          result_amount: { type: 'minecraft:binomial', n: rolls, p: average / rolls }
        }).id(`secretsociety:${kind}/${block}/${mesh}/${file}`)
      })
    })
  })
})
