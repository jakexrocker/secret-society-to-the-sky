// Secret Society - the Muramasa Path (v3.0)
// The first machine of each stage needs your Muramasa in the crafting grid. The sword is not used up.
// A later sword always works for an earlier stage.
// Delete this file (and /reload) to go back to the old recipes.
ServerEvents.recipes(event => {
  // stage blade: 1 = Dormant, 2 = Stirring, 3 = Hungering, 4 = Cursed
  const gate = (blade, oldIds, name, result, pattern, key) => {
    oldIds.forEach(id => event.remove({ id: id }))
    const sword = '#secretsociety:blade_' + blade
    key.K = sword
    event.shaped(result, pattern, key).keepIngredient(sword).id('secretsociety:path/' + name)
  }

  // ---- Stage II, needs the Dormant Muramasa
  gate(1, ['immersiveengineering:crafting/hammer'], 'engineers_hammer', 'immersiveengineering:hammer',
    ['KIF', ' SI', 'S  '], { I: '#c:ingots/iron', F: '#c:strings', S: '#c:rods/wooden' })
  gate(1, ['mysticalagriculture:infusion_altar'], 'infusion_altar', 'mysticalagriculture:infusion_altar',
    ['GCG', 'KS ', 'SSS'], { G: '#c:ingots/gold', C: 'minecraft:red_wool', S: 'minecraft:stone' })

  // ---- Stage III, needs the Stirring Muramasa
  gate(2, ['mekanism:metallurgic_infuser'], 'metallurgic_infuser', 'mekanism:metallurgic_infuser',
    ['KFI', 'ROR', 'IFI'], { I: '#c:ingots/steel', F: 'ironfurnaces:iron_furnace', R: '#c:dusts/redstone', O: '#c:ingots/osmium' })
  gate(2, ['ars_nouveau:imbuement_chamber'], 'imbuement_chamber', 'ars_nouveau:imbuement_chamber',
    ['PGP', 'PKP', 'PGP'], { P: 'ars_nouveau:archwood_planks', G: '#c:ingots/gold' })
  gate(2, ['occultism:crafting/golden_sacrificial_bowl'], 'golden_sacrificial_bowl', 'occultism:golden_sacrificial_bowl',
    ['GKG', 'GBG', 'GGG'], { G: '#c:ingots/gold', B: 'occultism:sacrificial_bowl' })

  // ---- Stage IV, needs the Hungering Muramasa
  gate(3, ['nuclearcraft:manufactory'], 'manufactory', 'nuclearcraft:manufactory',
    ['KRT', 'CPC', 'TST'], { T: '#c:ingots/steel', R: '#c:dusts/redstone', C: 'immersiveengineering:component_iron', P: 'minecraft:piston', S: 'nuclearcraft:coil_copper' })
  gate(3, ['nuclearcraft:alloy_smelter'], 'alloy_smelter', 'nuclearcraft:alloy_smelter',
    ['KFL', 'XPX', 'LSL'], { L: 'nuclearcraft:plate_basic', F: '#c:dusts/redstone', X: '#c:ingots/steel', P: 'minecraft:blast_furnace', S: 'nuclearcraft:coil_copper' })
  ;['uranium', 'yellorium'].forEach(fuel => {
    gate(3, ['bigreactors:reactor/basic/controller_ingots_' + fuel], 'reactor_controller_' + fuel, 'bigreactors:basic_reactorcontroller',
      ['KXC', 'YDY', 'CRC'], { C: 'bigreactors:basic_reactorcasing', X: 'minecraft:comparator', Y: '#c:ingots/' + fuel, D: 'nuclearcraft:chassis', R: '#c:dusts/redstone' })
  })
  gate(3, ['exdeorum:end_cake'], 'end_cake', 'exdeorum:end_cake',
    ['PKP', 'SES', 'CCC'], { P: 'minecraft:ender_eye', S: 'minecraft:sugar', E: '#c:eggs', C: 'exdeorum:crushed_end_stone' })
  gate(3, ['draconicevolution:components/draconium_core'], 'draconium_core', 'draconicevolution:draconium_core',
    ['KBA', 'RCR', 'ABA'], { A: '#c:ingots/draconium', B: '#c:ingots/gold', R: '#c:ingots/refined_obsidian', C: '#c:gems/diamond' })

  // ---- Stage V, needs the Cursed Muramasa
  gate(4, ['ad_astra:nasa_workbench'], 'nasa_workbench', 'ad_astra:nasa_workbench',
    ['RKR', 'TCT', 'PBP'], { R: '#ad_astra:iron_rods', T: '#c:circuits/advanced', C: 'minecraft:crafting_table', P: '#ad_astra:steel_plates', B: '#ad_astra:steel_blocks' })
  gate(4, ['draconicevolution:machines/crafting_core'], 'fusion_crafting_core', 'draconicevolution:crafting_core',
    ['KBA', 'NCN', 'ABA'], { A: '#c:storage_blocks/lapis', B: '#c:gems/diamond', N: 'powah:crystal_niotic', C: 'draconicevolution:draconium_core' })
  gate(4, ['projecte:philosophers_stone', 'projecte:philosophers_stone_alt'], 'philosophers_stone', 'projecte:philosophers_stone',
    ['RKR', 'GDG', 'RGR'], { R: '#c:dusts/redstone', G: '#c:dusts/glowstone', D: '#c:gems/diamond' })
  gate(4, ['mysticalagriculture:awakening_altar'], 'awakening_altar', 'mysticalagriculture:awakening_altar',
    ['GCG', 'KS ', 'SSS'], { G: '#c:ingots/gold', C: 'minecraft:orange_wool', S: 'mysticalagriculture:soulstone' })
  gate(4, ['mekanismgenerators:reactor/controller'], 'fusion_reactor_controller', 'mekanismgenerators:fusion_reactor_controller',
    ['CKC', 'FTF', 'FFF'], { C: '#c:circuits/ultimate', F: 'mekanismgenerators:fusion_reactor_frame', T: 'mekanism:basic_chemical_tank' })
  gate(4, ['minecraft:double_compressed_crafting_table'], 'double_compressed_crafting_table', 'avaritia:double_compressed_crafting_table',
    ['###', '#K#', '###'], { '#': 'avaritia:compressed_crafting_table' })
  gate(4, ['extendedcrafting:ultimate_table'], 'ultimate_table', 'extendedcrafting:ultimate_table',
    ['KAB', 'CIC', 'BSB'], { A: 'extendedcrafting:ultimate_catalyst', B: 'extendedcrafting:ultimate_component', C: ['extendedcrafting:elite_table', 'extendedcrafting:elite_auto_table'], I: '#c:storage_blocks/draconium', S: 'extendedcrafting:black_iron_slate' })

  // ---- Productive Metalworks shortcuts
  // The foundry controller costs steel, so the first steel comes from the Blast Furnace.
  event.remove({ id: 'productivemetalworks:crafting/black_foundry_controller' })
  event.shaped('productivemetalworks:black_foundry_controller', ['XXX', 'XOX', 'SSS'],
    { X: 'productivemetalworks:fire_brick', O: 'minecraft:blast_furnace', S: '#c:ingots/steel' }).id('secretsociety:path/foundry_controller')
  // Refined obsidian and refined glowstone need Mekanism's machines.
  event.remove({ id: 'productivemetalworks:alloying/molten_refined_obsidian' })
  event.remove({ id: 'productivemetalworks:alloying/molten_refined_glowstone' })
})
