// Secret Society - AgriCraft seeds work in recipes (v3.23)
// A crop grown on crop sticks gives AgriCraft seeds. Every plant shares one item, agricraft:seed, and the
// plant and stats are stored on it, so recipes asking for the normal seed never accepted them.
//
// 1. Inferium Seeds and the Prosperity Seed Base take AgriCraft wheat seeds directly, with any stats.
// 2. Any other AgriCraft seed turns into its normal seed: put it alone in a crafting grid.
//    The normal seed then works in every machine and recipe. The stats are lost.
//
// Delete this file and run /reload to go back to the old recipes.

(function () {
  if (!Platform.isLoaded('agricraft') || !Platform.isLoaded('mysticalagriculture')) return
  const AgriSeedItem = Java.loadClass('com.agricraft.agricraft.common.item.AgriSeedItem')

  // AgriCraft plant -> normal seed. Mystical Agriculture plants all follow one naming rule, see normalSeed.
  const SEEDS = {
    'minecraft:wheat': 'minecraft:wheat_seeds',
    'minecraft:beetroot': 'minecraft:beetroot_seeds',
    'minecraft:melon': 'minecraft:melon_seeds',
    'minecraft:pumpkin': 'minecraft:pumpkin_seeds',
    'minecraft:torchflower': 'minecraft:torchflower_seeds',
    'minecraft:pitcher_plant': 'minecraft:pitcher_pod',
    'minecraft:carrot': 'minecraft:carrot',
    'minecraft:potato': 'minecraft:potato',
    'minecraft:nether_wart': 'minecraft:nether_wart',
    'minecraft:sweet_berries': 'minecraft:sweet_berries',
    'minecraft:sugar_cane': 'minecraft:sugar_cane',
    'minecraft:cactus': 'minecraft:cactus',
    'minecraft:bamboo': 'minecraft:bamboo',
    'minecraft:kelp': 'minecraft:kelp',
    'minecraft:seagrass': 'minecraft:seagrass',
    'minecraft:sea_pickle': 'minecraft:sea_pickle',
    'minecraft:brown_mushroom': 'minecraft:brown_mushroom',
    'minecraft:red_mushroom': 'minecraft:red_mushroom',
    'minecraft:crimson_fungus': 'minecraft:crimson_fungus',
    'minecraft:warped_fungus': 'minecraft:warped_fungus',
    'immersiveengineering:hemp': 'immersiveengineering:seed',
    'farmersdelight:cabbage': 'farmersdelight:cabbage_seeds',
    'farmersdelight:tomato': 'farmersdelight:tomato_seeds',
    'farmersdelight:onion': 'farmersdelight:onion',
    'farmersdelight:rice': 'farmersdelight:rice'
  }

  // The normal seed of a plant, or null when it has none (AgriCraft's own resource plants and flowers).
  function normalSeed(plant) {
    const id = plant.indexOf('mysticalagriculture:') === 0 ? plant + '_seeds' : SEEDS[plant]
    return id && Item.exists(id) ? id : null
  }

  // The plants of the AgriCraft seeds in the crafting grid.
  function plantsIn(grid) {
    const plants = []
    for (let i = 0; i < grid.size(); i++) {
      let stack = grid.getItem(i)
      if (!stack.isEmpty() && String(stack.id) === 'agricraft:seed') plants.push(String(AgriSeedItem.getSpecies(stack)))
    }
    return plants
  }

  // Both events must always end in event.success. Without it the game gets no item at all and errors.
  ServerEvents.modifyRecipeResult('secretsociety:wheat_seed_only', event => {
    const wrong = plantsIn(event.grid).some(plant => plant !== 'minecraft:wheat')
    event.success(wrong ? Item.empty : event.item)
  })

  ServerEvents.modifyRecipeResult('secretsociety:agricraft_to_normal', event => {
    const plants = plantsIn(event.grid)
    const id = plants.length === 1 ? normalSeed(plants[0]) : null
    event.success(id ? Item.of(id) : Item.empty)
  })

  ServerEvents.recipes(event => {
    const wheat = ['minecraft:wheat_seeds', 'agricraft:seed']

    event.remove({ id: 'mysticalagriculture:inferium_seeds' })
    event.shaped('mysticalagriculture:inferium_seeds', ['EEE', 'ESE', 'EEE'], {
      E: 'mysticalagriculture:inferium_essence', S: wheat
    }).modifyResult('secretsociety:wheat_seed_only').id('mysticalagriculture:inferium_seeds')

    event.remove({ id: 'mysticalagriculture:prosperity_seed_base' })
    event.shaped('mysticalagriculture:prosperity_seed_base', [' P ', 'PSP', ' P '], {
      P: 'mysticalagriculture:prosperity_shard', S: wheat
    }).modifyResult('secretsociety:wheat_seed_only').id('mysticalagriculture:prosperity_seed_base')

    // JEI shows this one as wheat seeds, but it gives the seed of whatever plant goes in.
    event.shapeless('minecraft:wheat_seeds', ['agricraft:seed'])
      .modifyResult('secretsociety:agricraft_to_normal').id('secretsociety:agricraft_seed_to_normal')
  })
})()
