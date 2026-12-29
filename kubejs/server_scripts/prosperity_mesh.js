// Prosperity shards only come from diamond and netherite meshes.
// Delete this file (and /reload) to let flint, iron and golden meshes drop them again.
ServerEvents.recipes(event => {
  ['flint', 'iron', 'golden'].forEach(mesh => {
    event.remove({ id: `secretozone:sieve/gravel/${mesh}/prosperity_shard` })
  })
})
