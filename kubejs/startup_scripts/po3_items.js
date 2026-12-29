// Secret Society: items used by the quest book
StartupEvents.registry('item', event => {
  event.create('rak_coin').displayName('Obol').rarity('rare').glow(true)

  const numerals = ['Dormant', 'Stirring', 'Hungering', 'Cursed', 'Awakened']
  numerals.forEach((num, i) => {
    event.create('epeolatry_' + (i + 1), 'sword').tier('netherite').attackDamageBaseline(4 + i * 5).displayName(num + ' Muramasa').component('minecraft:enchantment_glint_override', false)
  })
})

// Trophies: Muramasa katanas on a mount, one per chapter. They can be placed and broken like any block.
// The ids are the same as the old trophy items, so trophies people already own turn into these.
StartupEvents.registry('block', event => {
  const trophies = [
    ['trophy_alpha', 'First Step Up'],
    ['trophy_beta', 'Vault'],
    ['trophy_gamma', 'Hanging Gardens'],
    ['trophy_delta', 'Secret Garden'],
    ['trophy_epsilon', 'Hidden Current'],
    ['trophy_zeta', 'Foundry'],
    ['trophy_eta', 'Alchemists'],
    ['trophy_theta', 'Front Company'],
    ['trophy_iota', 'Rites of Passage'],
    ['trophy_kappa', 'Forbidden Fire'],
    ['trophy_lambda', 'Beyond the Veil'],
    ['trophy_mu', 'Arcane Order'],
    ['trophy_nu', 'Inner Circle'],
    ['trophy_pi', 'Under Pressure'],
    ['trophy_rho', 'Archive'],
    ['trophy_sigma', 'Tools of the Trade'],
    ['trophy_tau', 'Machine'],
    ['trophy_upsilon', 'Ascension'],
    ['trophy_phi', 'Dragon Pact'],
    ['trophy_chi', 'Illuminated'],
    ['trophy_psi', 'Grand Design'],
    ['trophy_omega', 'Final Secret'],
  ]
  trophies.forEach(t => {
    event.create(t[0], 'cardinal')
      .displayName(t[1] + ' Trophy')
      .parentModel('kubejs:block/trophy/' + t[0])
      .texture('minecraft:block/dark_oak_planks')
      .woodSoundType()
      .hardness(1)
      .resistance(1200)
      .tagBlock('minecraft:mineable/axe')
      .notSolid()
      .box(1, 0, 4, 15, 2.5, 12)
      .box(0, 2.5, 5.5, 16, 13, 9.25)
      .item(i => i.maxStackSize(1).rarity('epic'))
  })
})
