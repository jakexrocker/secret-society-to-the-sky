// Four Ex Deorum ore chunks (2x2) craft into the raw ore instead of the ore block.
// Delete this file (and /reload) to go back to ore blocks.
ServerEvents.recipes(event => {
  const RAW = {
    iron: 'minecraft:raw_iron',
    copper: 'minecraft:raw_copper',
    gold: 'minecraft:raw_gold',
    aluminum: 'immersiveengineering:raw_aluminum',
    lead: 'immersiveengineering:raw_lead',
    nickel: 'immersiveengineering:raw_nickel',
    silver: 'immersiveengineering:raw_silver',
    uranium: 'immersiveengineering:raw_uranium',
    osmium: 'mekanism:raw_osmium',
    tin: 'mekanism:raw_tin',
    boron: 'nuclearcraft:raw_boron',
    cobalt: 'nuclearcraft:raw_cobalt',
    lithium: 'nuclearcraft:raw_lithium',
    magnesium: 'nuclearcraft:raw_magnesium',
    platinum: 'nuclearcraft:raw_platinum',
    thorium: 'nuclearcraft:raw_thorium',
    zinc: 'nuclearcraft:raw_zinc'
  }
  const VANILLA = ['iron', 'copper', 'gold']

  Object.keys(RAW).forEach(ore => {
    event.remove({ id: VANILLA.includes(ore) ? `exdeorum:${ore}_ore` : `exdeorum:ores/${ore}_from_chunks` })
    event.shaped(RAW[ore], ['##', '##'], { '#': `exdeorum:${ore}_ore_chunk` }).id(`secretsociety:raw_${ore}_from_chunks`)
  })
})
