// Secret Society - recipe locks (v4.1)
// No recipe needs a Muramasa any more. The swords are only sold in The Black Market.
ServerEvents.recipes(event => {
  // Refined obsidian and refined glowstone need Mekanism's machines, not the Productive Metalworks foundry.
  event.remove({ id: 'productivemetalworks:alloying/molten_refined_obsidian' })
  event.remove({ id: 'productivemetalworks:alloying/molten_refined_glowstone' })
})
