// Secret Society - more saplings and apples from crooking leaves (v4.10)
// These chances are ADDED to what a crook already gave, on every leaf block broken with a wooden or bone crook.
// Leaves broken by hand, with shears or by decay are not changed.
//
//                    before    added    now
//   most saplings     10%       20%     30%
//   jungle saplings    5%       10%     15%
//   apples             1%        4%      5%   (oak and dark oak only, as before)
//
// To tune, change a number (0.2 is 20%) and run /reload.
const CROOK_EXTRA_SAPLING = 0.2
const CROOK_EXTRA_JUNGLE_SAPLING = 0.1
const CROOK_EXTRA_APPLE = 0.04

ServerEvents.recipes(event => {
  // Each row is: leaf block, drop, added chance.
  const DROPS = [
    ['minecraft:oak_leaves', 'minecraft:apple', CROOK_EXTRA_APPLE],
    ['minecraft:dark_oak_leaves', 'minecraft:apple', CROOK_EXTRA_APPLE],

    ['minecraft:oak_leaves', 'minecraft:oak_sapling', CROOK_EXTRA_SAPLING],
    ['minecraft:spruce_leaves', 'minecraft:spruce_sapling', CROOK_EXTRA_SAPLING],
    ['minecraft:birch_leaves', 'minecraft:birch_sapling', CROOK_EXTRA_SAPLING],
    ['minecraft:jungle_leaves', 'minecraft:jungle_sapling', CROOK_EXTRA_JUNGLE_SAPLING],
    ['minecraft:acacia_leaves', 'minecraft:acacia_sapling', CROOK_EXTRA_SAPLING],
    ['minecraft:dark_oak_leaves', 'minecraft:dark_oak_sapling', CROOK_EXTRA_SAPLING],
    ['minecraft:cherry_leaves', 'minecraft:cherry_sapling', CROOK_EXTRA_SAPLING],
    ['minecraft:azalea_leaves', 'minecraft:azalea', CROOK_EXTRA_SAPLING],
    ['minecraft:flowering_azalea_leaves', 'minecraft:flowering_azalea', CROOK_EXTRA_SAPLING],

    ['ars_nouveau:blue_archwood_leaves', 'ars_nouveau:blue_archwood_sapling', CROOK_EXTRA_SAPLING],
    ['ars_nouveau:green_archwood_leaves', 'ars_nouveau:green_archwood_sapling', CROOK_EXTRA_SAPLING],
    ['ars_nouveau:purple_archwood_leaves', 'ars_nouveau:purple_archwood_sapling', CROOK_EXTRA_SAPLING],
    ['ars_nouveau:red_archwood_leaves', 'ars_nouveau:red_archwood_sapling', CROOK_EXTRA_SAPLING],

    ['deeperdarker:echo_leaves', 'deeperdarker:echo_sapling', CROOK_EXTRA_SAPLING],
    ['occultism:otherworld_leaves', 'occultism:otherworld_sapling', CROOK_EXTRA_SAPLING],

    ['eternal_starlight:lunar_leaves', 'eternal_starlight:lunar_sapling', CROOK_EXTRA_SAPLING],
    ['eternal_starlight:cyan_lunar_leaves', 'eternal_starlight:lunar_sapling', CROOK_EXTRA_SAPLING],
    ['eternal_starlight:purple_lunar_leaves', 'eternal_starlight:lunar_sapling', CROOK_EXTRA_SAPLING],
    ['eternal_starlight:northland_leaves', 'eternal_starlight:northland_sapling', CROOK_EXTRA_SAPLING],
    ['eternal_starlight:banyin_leaves', 'eternal_starlight:banyin_sapling', CROOK_EXTRA_SAPLING],
    ['eternal_starlight:scarlet_leaves', 'eternal_starlight:scarlet_sapling', CROOK_EXTRA_SAPLING],
    ['eternal_starlight:torreya_leaves', 'eternal_starlight:torreya_sapling', CROOK_EXTRA_SAPLING],
    ['eternal_starlight:cradlewood_leaves', 'eternal_starlight:cradlewood_sapling', CROOK_EXTRA_SAPLING]
  ]

  DROPS.forEach(row => {
    const leaf = row[0].split(':')
    event.custom({
      type: 'exdeorum:crook',
      block_predicate: { block: row[0] },
      chance: row[2],
      result: { count: 1, id: row[1] }
    }).id(`secretsociety:crook/${leaf[0]}/${leaf[1]}/${row[1].split(':')[1]}`)
  })
})
