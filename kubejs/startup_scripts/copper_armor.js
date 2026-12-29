// Secret Society: copper armor, the second step of the armor ladder
StartupEvents.registry('armor_material', event => {
  event.create('kubejs:copper')
    .defense({ helmet: 2, chestplate: 4, leggings: 3, boots: 1, body: 4 })
    .enchantmentValue(10)
    .repairIngredient(() => Ingredient.of('minecraft:copper_ingot'))
})

StartupEvents.registry('item', event => {
  event.create('kubejs:copper_helmet', 'helmet').material('kubejs:copper').maxDamage(121).displayName('Copper Helmet')
  event.create('kubejs:copper_chestplate', 'chestplate').material('kubejs:copper').maxDamage(176).displayName('Copper Chestplate')
  event.create('kubejs:copper_leggings', 'leggings').material('kubejs:copper').maxDamage(165).displayName('Copper Leggings')
  event.create('kubejs:copper_boots', 'boots').material('kubejs:copper').maxDamage(143).displayName('Copper Boots')
})
