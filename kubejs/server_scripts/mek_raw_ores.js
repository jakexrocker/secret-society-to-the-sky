// Mekanism processes raw ore at the full ore-block rates: 2x, 3x, 4x, 5x.
// (Mekanism's own raw ore rates are 1.33x, 2x, 2.67x, 3.33x.) Raw ore blocks count as nine raw ores.
// Delete this file (and /reload) to go back to Mekanism's rates.
ServerEvents.recipes(event => {
  const METALS = ['iron', 'copper', 'gold', 'osmium', 'tin', 'lead', 'uranium']

  METALS.forEach(metal => {
    // name, input tag, chemical per tick, how many raw ores the input is worth
    const INPUTS = [
      ['raw_ore', `c:raw_materials/${metal}`, 1, 1],
      ['raw_block', `c:storage_blocks/raw_${metal}`, 2, 9]
    ]
    INPUTS.forEach(entry => {
      const name = entry[0]
      const input = { count: 1, tag: entry[1] }
      const gas = entry[2]
      const worth = entry[3]
      const replace = (path, json) => {
        event.remove({ id: `mekanism:processing/${metal}/${path}/from_${name}` })
        event.custom(json).id(`secretsociety:mek/${metal}/${path}/from_${name}`)
      }

      replace('dust', {
        type: 'mekanism:enriching',
        input: input,
        output: { count: 2 * worth, id: `mekanism:dust_${metal}` }
      })
      replace('clump', {
        type: 'mekanism:purifying',
        chemical_input: { amount: gas, chemical: 'mekanism:oxygen' },
        item_input: input,
        output: { count: 3 * worth, id: `mekanism:clump_${metal}` },
        per_tick_usage: true
      })
      replace('shard', {
        type: 'mekanism:injecting',
        chemical_input: { amount: gas, chemical: 'mekanism:hydrogen_chloride' },
        item_input: input,
        output: { count: 4 * worth, id: `mekanism:shard_${metal}` },
        per_tick_usage: true
      })
      replace('slurry/dirty', {
        type: 'mekanism:dissolution',
        chemical_input: { amount: gas, chemical: 'mekanism:sulfuric_acid' },
        item_input: input,
        output: { amount: 1000 * worth, id: `mekanism:dirty_${metal}` },
        per_tick_usage: true
      })
    })
  })
})
