// Secret Society - things a void world has no source for (v4.0)
// Breeze rods and sculk are needed for the Breeze and Sculk crops, and neither turns up in a skyblock.
ServerEvents.recipes(event => {
  event.shaped('4x minecraft:breeze_rod', ['AFA', 'FBF', 'AFA'], {
    A: 'mysticalagriculture:air_essence', F: 'minecraft:feather', B: 'minecraft:blaze_rod'
  }).id('secretsociety:breeze_rod')

  event.shaped('4x minecraft:sculk', ['ISI', 'SDS', 'ISI'], {
    I: 'minecraft:ink_sac', S: 'minecraft:soul_sand', D: 'mysticalagriculture:soulium_dust'
  }).id('secretsociety:sculk')
})
