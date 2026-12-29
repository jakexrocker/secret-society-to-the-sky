// Secret Society - ArmorPlus runes are turned off (config/armorplus/runes.toml).
// This removes the recipes for the rune items, so nobody wastes materials on them.
const RUNE_RECIPE_ITEMS = [
  'armorplus:rune_altar',
  'armorplus:empowering_pedestal',
  'armorplus:blank_rune',
  'armorplus:armor_rune',
  'armorplus:weapon_rune',
  'armorplus:tool_rune',
  'armorplus:ranged_rune',
  'armorplus:socket_punch',
  'armorplus:ember_sigil',
  'armorplus:rime_sigil',
  'armorplus:equinox_sigil',
  'armorplus:astral_sigil',
  'armorplus:armor_sigil',
  'armorplus:weapon_sigil',
  'armorplus:tool_sigil',
  'armorplus:bow_sigil',
  'armorplus:effect_sigil',
  'armorplus:instant_sigil',
  'armorplus:modded_sigil'
]

ServerEvents.recipes(event => {
  RUNE_RECIPE_ITEMS.forEach(id => event.remove({ output: id }))
})
