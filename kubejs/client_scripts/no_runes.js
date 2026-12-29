// Secret Society - hides the ArmorPlus rune items from JEI, since runes are turned off.
const HIDDEN_RUNE_ITEMS = [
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

RecipeViewerEvents.removeEntries('item', event => {
  HIDDEN_RUNE_ITEMS.forEach(id => event.remove(id))
})
