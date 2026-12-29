// Secret Society - Compacting Upgrades stop after one step (v4.8)
// In "Compact Only Uncraftable" mode a Compacting Upgrade only makes things that can be crafted back into the same items.
// These recipes let raw ore turn back into its 4 ore chunks, and stone into its 4 pebbles, so the upgrade
// compacts chunks and pebbles in that mode, but never goes on to bricks, sandstone or polished blocks.
// Needs the button on the upgrade set to "Compact Only Uncraftable".
//
// Delete this file and run /reload to undo it.
ServerEvents.recipes(event => {
  // chunk or pebble -> what 4 of them make. The ores must match raw_ore_chunks.js.
  const PIECES = {
    'exdeorum:iron_ore_chunk': 'minecraft:raw_iron',
    'exdeorum:copper_ore_chunk': 'minecraft:raw_copper',
    'exdeorum:gold_ore_chunk': 'minecraft:raw_gold',
    'exdeorum:aluminum_ore_chunk': 'immersiveengineering:raw_aluminum',
    'exdeorum:lead_ore_chunk': 'immersiveengineering:raw_lead',
    'exdeorum:nickel_ore_chunk': 'immersiveengineering:raw_nickel',
    'exdeorum:silver_ore_chunk': 'immersiveengineering:raw_silver',
    'exdeorum:uranium_ore_chunk': 'immersiveengineering:raw_uranium',
    'exdeorum:osmium_ore_chunk': 'mekanism:raw_osmium',
    'exdeorum:tin_ore_chunk': 'mekanism:raw_tin',
    'exdeorum:boron_ore_chunk': 'nuclearcraft:raw_boron',
    'exdeorum:cobalt_ore_chunk': 'nuclearcraft:raw_cobalt',
    'exdeorum:lithium_ore_chunk': 'nuclearcraft:raw_lithium',
    'exdeorum:magnesium_ore_chunk': 'nuclearcraft:raw_magnesium',
    'exdeorum:platinum_ore_chunk': 'nuclearcraft:raw_platinum',
    'exdeorum:thorium_ore_chunk': 'nuclearcraft:raw_thorium',
    'exdeorum:zinc_ore_chunk': 'nuclearcraft:raw_zinc',
    'exdeorum:stone_pebble': 'minecraft:cobblestone',
    'exdeorum:deepslate_pebble': 'minecraft:cobbled_deepslate',
    'exdeorum:andesite_pebble': 'minecraft:andesite',
    'exdeorum:diorite_pebble': 'minecraft:diorite',
    'exdeorum:granite_pebble': 'minecraft:granite',
    'exdeorum:tuff_pebble': 'minecraft:tuff',
    'exdeorum:calcite_pebble': 'minecraft:calcite',
    'exdeorum:basalt_pebble': 'minecraft:basalt',
    'exdeorum:blackstone_pebble': 'minecraft:blackstone'
  }

  Object.keys(PIECES).forEach(piece => {
    event.shapeless(`4x ${piece}`, [PIECES[piece]]).id(`secretsociety:${piece.split(':')[1]}s_from_block`)
  })
})
