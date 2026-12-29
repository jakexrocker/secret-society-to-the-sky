// Secret Society - set placed Compacting Upgrades to "Compact Only Uncraftable" (v4.8.1)
// Runs once per world, for 30 seconds after loading or /reload, on chests, barrels and shulker boxes near players.
// It also puts an empty filter back on Block, because an empty filter on Allow compacts nothing.
// After that it never runs again in that world, so you can still change the button yourself.
// Goes with compacting_one_step.js.

(function () {
  const KEY = 'secretsociety_compacting_mode_set'
  const RADIUS = 8        // chunks around each player
  const PASSES = 30       // one pass per second

  const Storage = Java.loadClass('net.p3pp3rf1y.sophisticatedstorage.block.StorageBlockEntity')
  const Compacting = Java.loadClass('net.p3pp3rf1y.sophisticatedcore.upgrades.compacting.CompactingUpgradeWrapper')
  let ticks = 0
  let passes = 0
  let changed = 0
  let finished = false

  function fix(be) {
    be.getStorageWrapper().getUpgradeHandler().getSlotWrappers().values().forEach(upgrade => {
      if (!(upgrade instanceof Compacting)) return
      if (upgrade.shouldCompactNonUncraftable()) {
        upgrade.setCompactNonUncraftable(false)
        changed++
        let pos = be.getBlockPos()
        console.info('Compacting Upgrade set to Compact Only Uncraftable at ' + pos.getX() + ' ' + pos.getY() + ' ' + pos.getZ())
      }
      let filter = upgrade.getFilterLogic()
      if (filter.isAllowList() && filter.getFilterHandler().hasOnlyEmptyFilters()) filter.setAllowList(false)
    })
  }

  ServerEvents.tick(event => {
    if (finished || ++ticks % 20 !== 0) return
    const server = event.server
    if (server.persistentData.contains(KEY)) {
      finished = true
      return
    }
    const players = server.getPlayerList().getPlayers()
    if (players.size() === 0) return
    try {
      for (let p = 0; p < players.size(); p++) {
        let center = players.get(p).chunkPosition()
        let chunks = players.get(p).serverLevel().getChunkSource()
        for (let dx = -RADIUS; dx <= RADIUS; dx++) {
          for (let dz = -RADIUS; dz <= RADIUS; dz++) {
            let chunk = chunks.getChunkNow(center.x + dx, center.z + dz)
            if (chunk === null) continue
            chunk.getBlockEntities().values().forEach(be => { if (be instanceof Storage) fix(be) })
          }
        }
      }
    } catch (error) {
      finished = true
      console.error('Could not set the Compacting Upgrades: ' + error)
      return
    }
    if (++passes >= PASSES) {
      finished = true
      server.persistentData.putInt(KEY, 1)
      console.info('Compacting Upgrade setup finished, ' + changed + ' switched')
    }
  })
})()
