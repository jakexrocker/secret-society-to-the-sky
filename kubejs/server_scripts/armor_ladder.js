// Secret Society: upgrading armor keeps the enchantments from the old piece
ServerEvents.modifyRecipeResult('secretozone:keep_enchants', event => {
  const grid = event.grid
  for (let i = 0; i < grid.size(); i++) {
    const old = grid.getItem(i)
    if (old.isEmpty()) continue
    const ench = old.getEnchantments()
    if (ench && !ench.isEmpty()) {
      event.success(event.item.enchant(ench))
      return
    }
  }
  event.success(event.item) // no enchantments to keep
})
