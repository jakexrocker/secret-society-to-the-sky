// Secret Society - quests accept AgriCraft seeds
// A crop grown on crop sticks gives AgriCraft seeds, which are a different item from the normal seed,
// so quests asking for the normal seed never counted them.
// This counts normal seeds and AgriCraft seeds of the same plant together, whatever their stats are.
// To cover another quest, add a line to one of the lists, save, then run /reload in game.

(function () {
  if (!Platform.isLoaded('agricraft') || !Platform.isLoaded('ftbquests')) return
  const AgriSeedItem = Java.loadClass('com.agricraft.agricraft.common.item.AgriSeedItem')

  const TASKS = [
    { quest: '610000000000003A', task: '6200000000000740', seed: 'minecraft:wheat_seeds', plant: 'minecraft:wheat', count: 4 }, // Seed Money
    { quest: '61000000000000D2', task: '6200000000001A40', seed: 'immersiveengineering:seed', plant: 'immersiveengineering:hemp', count: 4 }, // High on Hemp
    { quest: '610000000000003C', task: '6200000000000780', seed: 'farmersdelight:cabbage_seeds', plant: 'farmersdelight:cabbage', count: 1 }, // Vegetable Patch
    { quest: '610000000000003C', task: '6200000000000781', seed: 'farmersdelight:tomato_seeds', plant: 'farmersdelight:tomato', count: 1 }, // Vegetable Patch
  ]

  // The Bloodline: AgriCraft plants to breed. Only seeds from crop sticks count.
  const BRED = [
    ['610000000000A001', '62000000000AA001', 'minecraft:carrot'],
    ['610000000000A002', '62000000000AA002', 'minecraft:pumpkin'],
    ['610000000000A003', '62000000000AA003', 'minecraft:sugar_cane'],
    ['610000000000A004', '62000000000AA004', 'minecraft:melon'],
    ['610000000000A005', '62000000000AA005', 'agricraft:ferranium'],
    ['610000000000A006', '62000000000AA006', 'agricraft:cuprosia'],
    ['610000000000A007', '62000000000AA007', 'agricraft:petinia'],
    ['610000000000A008', '62000000000AA008', 'agricraft:plombean'],
    ['610000000000A009', '62000000000AA009', 'agricraft:jaslumine'],
    ['610000000000A00A', '62000000000AA00A', 'agricraft:niccissus'],
    ['610000000000A00B', '62000000000AA00B', 'agricraft:lapender'],
    ['610000000000A00C', '62000000000AA00C', 'agricraft:redstodendron'],
    ['610000000000A00D', '62000000000AA00D', 'agricraft:aurigold'],
    ['610000000000A00E', '62000000000AA00E', 'agricraft:carbonation'],
    ['610000000000A00F', '62000000000AA00F', 'agricraft:amathyllis'],
    ['610000000000A010', '62000000000AA010', 'agricraft:platiolus'],
    ['610000000000A011', '62000000000AA011', 'agricraft:nitor_wart'],
    ['610000000000A012', '62000000000AA012', 'agricraft:quartzanthemum'],
    ['610000000000A013', '62000000000AA013', 'agricraft:osmonium'],
    ['610000000000A014', '62000000000AA014', 'agricraft:diamahlia'],
    ['610000000000A015', '62000000000AA015', 'agricraft:emeryllis'],
    ['610000000000A016', '62000000000AA016', 'agricraft:nethereed']
  ]
  BRED.forEach(row => {
    TASKS.push({ quest: row[0], task: row[1], seed: '', plant: row[2], count: 1 })
  })

  // Ten Out of Ten: any AgriCraft seed with 10 in every stat.
  TASKS.push({ quest: '610000000000A017', task: '62000000000AA017', seed: '', plant: 'ten in every stat', count: 1 })

  function isPerfect(stack) {
    try {
      const genome = stack.getItem().getGenome(stack).orElse(null)
      if (!genome) return false
      return [genome.getGain(), genome.getGrowth(), genome.getStrength(), genome.getFertility(), genome.getResistance(), genome.getMutativity()]
        .every(stat => stat >= 10)
    } catch (error) {
      return false
    }
  }

  // Mystical Agriculture seeds: quest, task, plant name. Each quest asks for one seed.
  const MYSTICAL = [
    ['6100000000000051', '6200000000000A20', 'inferium'],
    ['6100000000000062', '6200000000000C40', 'air'],
    ['6100000000000063', '6200000000000C60', 'earth'],
    ['6100000000000064', '6200000000000C80', 'water'],
    ['6100000000000065', '6200000000000CA0', 'fire'],
    ['6100000000000066', '6200000000000CC0', 'stone'],
    ['6100000000000067', '6200000000000CE0', 'dirt'],
    ['6100000000000068', '6200000000000D00', 'wood'],
    ['6100000000000069', '6200000000000D20', 'ice'],
    ['610000000000006A', '6200000000000D40', 'deepslate'],
    ['6100000000000094', '6200000000001280', 'gold'],
    ['6100000000000095', '62000000000012A0', 'lapis_lazuli'],
    ['6100000000000096', '62000000000012C0', 'end'],
    ['6100000000000097', '62000000000012E0', 'experience'],
    ['6100000000000099', '6200000000001320', 'blaze'],
    ['610000000000009A', '6200000000001340', 'ghast'],
    ['610000000000009B', '6200000000001360', 'enderman'],
    ['610000000000009C', '6200000000001380', 'steel'],
    ['610000000000009D', '62000000000013A0', 'nickel'],
    ['610000000000009E', '62000000000013C0', 'constantan'],
    ['610000000000009F', '62000000000013E0', 'electrum'],
    ['61000000000000A0', '6200000000001400', 'uranium'],
    ['61000000000000A1', '6200000000001420', 'soulium'],
    ['61000000000000A2', '6200000000001440', 'hop_graphite'],
    ['61000000000000A3', '6200000000001460', 'osmium'],
    ['61000000000000A4', '6200000000001480', 'fluorite'],
    ['61000000000000A5', '62000000000014A0', 'refined_glowstone'],
    ['61000000000000A6', '62000000000014C0', 'refined_obsidian'],
    ['61000000000000A7', '62000000000014E0', 'compressed_iron'],
    ['61000000000000A8', '6200000000001500', 'fluix'],
    ['61000000000000A9', '6200000000001520', 'energized_steel'],
    ['61000000000000AA', '6200000000001540', 'blazing_crystal'],
    ['61000000000000AB', '6200000000001560', 'diamond'],
    ['61000000000000AC', '6200000000001580', 'emerald'],
    ['61000000000000AD', '62000000000015A0', 'netherite'],
    ['61000000000000AE', '62000000000015C0', 'wither_skeleton'],
    ['61000000000000AF', '62000000000015E0', 'platinum'],
    ['61000000000000B0', '6200000000001600', 'iridium'],
    ['61000000000000B4', '6200000000001680', 'niotic_crystal'],
    ['61000000000000B5', '62000000000016A0', 'spirited_crystal'],
    ['61000000000000B6', '62000000000016C0', 'uraninite'],
    ['61000000000000B1', '6200000000001620', 'draconium'],
    ['61000000000000B2', '6200000000001640', 'yellorium'],
    ['61000000000000B3', '6200000000001660', 'cyanite'],
    ['610000000000006B', '6200000000000D60', 'nature'],
    ['610000000000006C', '6200000000000D80', 'dye'],
    ['610000000000006D', '6200000000000DA0', 'nether'],
    ['610000000000006E', '6200000000000DC0', 'coal'],
    ['610000000000006F', '6200000000000DE0', 'coral'],
    ['6100000000000070', '6200000000000E00', 'honey'],
    ['6100000000000071', '6200000000000E20', 'amethyst'],
    ['6100000000000072', '6200000000000E40', 'pig'],
    ['6100000000000073', '6200000000000E60', 'chicken'],
    ['6100000000000074', '6200000000000E80', 'cow'],
    ['6100000000000075', '6200000000000EA0', 'sheep'],
    ['6100000000000076', '6200000000000EC0', 'squid'],
    ['6100000000000077', '6200000000000EE0', 'fish'],
    ['6100000000000078', '6200000000000F00', 'slime'],
    ['6100000000000079', '6200000000000F20', 'turtle'],
    ['610000000000007B', '6200000000000F60', 'silicon'],
    ['610000000000007C', '6200000000000F80', 'sulfur'],
    ['610000000000007D', '6200000000000FA0', 'aluminum'],
    ['610000000000007E', '6200000000000FC0', 'iron'],
    ['610000000000007F', '6200000000000FE0', 'copper'],
    ['6100000000000080', '6200000000001000', 'nether_quartz'],
    ['6100000000000081', '6200000000001020', 'glowstone'],
    ['6100000000000082', '6200000000001040', 'redstone'],
    ['6100000000000083', '6200000000001060', 'obsidian'],
    ['6100000000000084', '6200000000001080', 'prismarine'],
    ['6100000000000086', '62000000000010C0', 'zombie'],
    ['6100000000000087', '62000000000010E0', 'skeleton'],
    ['6100000000000088', '6200000000001100', 'creeper'],
    ['6100000000000089', '6200000000001120', 'spider'],
    ['610000000000008B', '6200000000001160', 'rabbit'],
    ['610000000000008C', '6200000000001180', 'tin'],
    ['610000000000008D', '62000000000011A0', 'bronze'],
    ['610000000000008E', '62000000000011C0', 'zinc'],
    ['610000000000008F', '62000000000011E0', 'silver'],
    ['6100000000000090', '6200000000001200', 'lead'],
    ['6100000000000091', '6200000000001220', 'graphite'],
    ['6100000000000092', '6200000000001240', 'sky_stone'],
    ['6100000000000093', '6200000000001260', 'certus_quartz'],
    ['610000000000A02E', '62000000000AA02E', 'saltpeter']
  ]
  MYSTICAL.forEach(row => {
    TASKS.push({ quest: row[0], task: row[1], seed: 'mysticalagriculture:' + row[2] + '_seeds', plant: 'mysticalagriculture:' + row[2], count: 1 })
  })

  // Looks through the inventory once and totals the items by id. AgriCraft seeds go under "plant <id>".
  function countItems(player) {
    const inventory = player.getInventory()
    const totals = {}
    for (let i = 0; i < inventory.getContainerSize(); i++) {
      let stack = inventory.getItem(i)
      if (stack.isEmpty()) continue
      let key = String(stack.id)
      if (key === 'agricraft:seed') {
        key = 'plant ' + String(AgriSeedItem.getSpecies(stack))
        if (isPerfect(stack)) totals['plant ten in every stat'] = 1
      }
      totals[key] = (totals[key] || 0) + stack.getCount()
    }
    return totals
  }

  // Once a second, the same pace the quest book checks inventories.
  ServerEvents.tick(event => {
    if (event.server.getTickCount() % 20 !== 0) return
    event.server.players.forEach(player => {
      const totals = countItems(player)
      const data = FTBQuests.getServerDataFromPlayer(player)
      TASKS.forEach(entry => {
        const have = (totals[entry.seed] || 0) + (totals['plant ' + entry.plant] || 0)
        if (have === 0 || data.isCompleted(entry.task) || !data.canStartQuest(entry.quest)) return
        const missing = Math.min(have, entry.count) - Number(data.getTaskProgress(entry.task))
        if (missing > 0) data.addProgress(entry.task, missing)
      })
    })
  })
})()
