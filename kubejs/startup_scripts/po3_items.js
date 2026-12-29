// Secret Society: items used by the quest book
StartupEvents.registry('item', event => {
  event.create('rak_coin').displayName('Obol').rarity('rare').glow(true)

  const numerals = ['Dormant', 'Stirring', 'Hungering', 'Cursed', 'Awakened']
  numerals.forEach((num, i) => {
    event.create('epeolatry_' + (i + 1), 'sword').tier('netherite').attackDamageBaseline(4 + i * 5).displayName(num + ' Muramasa').component('minecraft:enchantment_glint_override', false)
  })

  const trophies = [
  [
    "trophy_alpha",
    "Initiation"
  ],
  [
    "trophy_beta",
    "Vault"
  ],
  [
    "trophy_gamma",
    "Banquet"
  ],
  [
    "trophy_delta",
    "Secret Garden"
  ],
  [
    "trophy_epsilon",
    "Hidden Current"
  ],
  [
    "trophy_zeta",
    "Foundry"
  ],
  [
    "trophy_eta",
    "Alchemists"
  ],
  [
    "trophy_theta",
    "Front Company"
  ],
  [
    "trophy_iota",
    "Rites of Passage"
  ],
  [
    "trophy_kappa",
    "Forbidden Fire"
  ],
  [
    "trophy_lambda",
    "Beyond the Veil"
  ],
  [
    "trophy_mu",
    "Arcane Order"
  ],
  [
    "trophy_nu",
    "Inner Circle"
  ],
  [
    "trophy_pi",
    "Under Pressure"
  ],
  [
    "trophy_rho",
    "Archive"
  ],
  [
    "trophy_sigma",
    "Tools of the Trade"
  ],
  [
    "trophy_tau",
    "Machine"
  ],
  [
    "trophy_upsilon",
    "Ascension"
  ],
  [
    "trophy_phi",
    "Dragon Pact"
  ],
  [
    "trophy_chi",
    "Illuminated"
  ],
  [
    "trophy_psi",
    "Grand Design"
  ],
  [
    "trophy_omega",
    "Final Secret"
  ]
]
  trophies.forEach(t => {
    event.create(t[0]).displayName(t[1] + ' Trophy').maxStackSize(1).rarity('epic').glow(true)
  })
})
