// Secret Society: an AgriCraft seed with no plant stored on it is a wheat seed (v3.25)
// JEI shows recipes with a plain agricraft:seed, which had no plant and appeared as "Unknown Seeds" with no texture.
// Seeds from crops store their own plant and stats, so this doesn't change them.
// The stats are the lowest values, the same as a fresh wheat seed.
if (Platform.isLoaded('agricraft')) {
  ItemEvents.modification(event => {
    event.modify('agricraft:seed', item => {
      item.setCustomData('{genes:{species:{dom:"minecraft:wheat",rec:"minecraft:wheat"},gain:{dom:1,rec:1},growth:{dom:1,rec:1},strength:{dom:1,rec:1},resistance:{dom:1,rec:1},fertility:{dom:1,rec:1},mutativity:{dom:1,rec:1}}}')
    })
  })
}
