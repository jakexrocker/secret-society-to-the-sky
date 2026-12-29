// Secret Society - watering can speed on AgriCraft crops
// Watering cans skip some of their growth ticks on crop sticks, so crops don't shoot up instantly.
// Natural growth is not slowed unless someone is watering right next to the crop.
// Change SKIP_CHANCE, save, then run /reload in game. 0 = full speed, higher = slower.

(function () {
  const SKIP_CHANCE = 33   // percent of growth ticks skipped while watering
  const RANGE = 8          // blocks between the player and the crop

  BlockEvents.randomTick('agricraft:crop', event => {
    if (Math.random() * 100 >= SKIP_CHANCE) return
    const block = event.block
    const player = event.level.getNearestPlayer(block.x + 0.5, block.y + 0.5, block.z + 0.5, RANGE, false)
    if (!player || !player.isUsingItem()) return
    if (!/^exdeorum:\w+_watering_can$/.test(String(player.getUseItem().id))) return
    event.cancel()
  })
})()
