// Secret Society - near-instant Absorption Hopper (Mob Grinding Utils)
// On its own the hopper picks up one dropped stack every 3 ticks and pushes out 1 item per slot every 8 ticks.
// This makes every hopper pick up drops, and empty into the blocks on its item output sides, every tick.
// Range, offsets, redstone and the upgrade slot work as before.
// Change the numbers, save, then run /reload in game. Delete the file to go back to normal speed.

(function () {
  const STACKS_PER_ROUND = 64   // most dropped stacks one hopper takes before it empties itself
  const ROUNDS = 4              // times one hopper can fill and empty itself per tick
  const BLOCKED_WAIT = 10       // ticks to wait before trying a full chest again
  const RADIUS = 10             // how many chunks around each player to look for hoppers

  const Hopper = Java.loadClass('mob_grinding_utils.tile.TileEntityAbsorptionHopper')
  const CapHelper = Java.loadClass('mob_grinding_utils.util.CapHelper')
  const ItemHandlerHelper = Java.loadClass('net.neoforged.neoforge.items.ItemHandlerHelper')
  const SIDES = Java.loadClass('net.minecraft.core.Direction').values()
  const OUTPUT_ITEMS = 1        // the hopper's "output items" side setting
  const worlds = {}             // dimension id -> { ticks, column, hoppers }
  let pickupBroken = false
  let outputBroken = false
  let announced = false

  // Look for hoppers near players, one column of chunks per tick, so there is never a spike.
  function findHoppers(level, world) {
    if (world.column > RADIUS) world.column = -RADIUS
    const dx = world.column++
    const chunks = level.getChunkSource()
    const players = level.getMcPlayers()
    for (let p = 0; p < players.size(); p++) {
      let center = players.get(p).chunkPosition()
      for (let dz = -RADIUS; dz <= RADIUS; dz++) {
        let chunk = chunks.getChunkNow(center.x + dx, center.z + dz)
        if (chunk === null) continue
        chunk.getBlockEntities().values().forEach(be => {
          if (!(be instanceof Hopper)) return
          let pos = be.getBlockPos()
          let key = pos.getX() + ' ' + pos.getY() + ' ' + pos.getZ()
          let known = world.hoppers[key]
          if (!known || known.be !== be) world.hoppers[key] = { be: be, retryAt: 0 }
        })
      }
    }
  }

  function hasRoom(hopper) {
    for (let slot = 1; slot < hopper.getContainerSize(); slot++) {   // slot 0 is the upgrade
      let stack = hopper.getItem(slot)
      if (stack.isEmpty() || stack.getCount() < stack.getMaxStackSize()) return true
    }
    return false
  }

  // Uses the hopper's own pickup code: moves what fits and leaves the rest on the ground.
  // Returns true if there may be more to pick up.
  function pickUp(level, hopper) {
    if (level.hasNeighborSignal(hopper.getBlockPos()) || !hasRoom(hopper)) return false
    const drops = hopper.getCaptureItems()
    const total = drops.size()
    if (total === 0) return false
    let taken = 0
    let misses = 0
    for (let i = 0; i < total && taken < STACKS_PER_ROUND && misses < 4; i++) {
      if (Hopper.putDropInInventoryAllSlots(hopper, drops.get(i))) taken++
      else misses++
    }
    hopper.setChanged()
    if (!announced && taken > 0) {
      announced = true
      console.info('Absorption Hopper speed-up is working: picked up ' + taken + ' of ' + total + ' drops at once')
    }
    return taken < total
  }

  // Pushes whole stacks into the blocks on the item output sides. Whatever doesn't fit stays in its slot.
  function pushOut(level, hopper) {
    let moved = false
    let blocked = false
    for (let s = 0; s < SIDES.length; s++) {
      let side = SIDES[s]
      if (hopper.getSideStatus(side).ordinal() !== OUTPUT_ITEMS) continue
      let target = CapHelper.getItemHandler(level, hopper.getBlockPos().relative(side), side.getOpposite())
      if (!target.isPresent()) continue
      let handler = target.get()
      for (let slot = 1; slot < hopper.getContainerSize(); slot++) {
        let stack = hopper.getItem(slot)
        if (stack.isEmpty()) continue
        let left = ItemHandlerHelper.insertItem(handler, stack.copy(), false)
        if (left.getCount() < stack.getCount()) {
          hopper.setItem(slot, left)
          moved = true
        }
        if (!left.isEmpty()) blocked = true
      }
    }
    return moved ? 'moved' : blocked ? 'blocked' : 'idle'
  }

  function safePushOut(level, hopper) {
    if (outputBroken) return 'idle'
    try {
      return pushOut(level, hopper)
    } catch (error) {
      outputBroken = true   // the hopper still empties at its normal speed
      console.error('Absorption Hopper fast output turned itself off: ' + error)
      return 'idle'
    }
  }

  function runHopper(level, entry, now) {
    const hopper = entry.be
    for (let round = 0; round < ROUNDS; round++) {
      let more = pickUp(level, hopper)
      if (now < entry.retryAt) return
      let result = safePushOut(level, hopper)
      if (result === 'blocked') entry.retryAt = now + BLOCKED_WAIT
      if (!more || result !== 'moved') return
    }
  }

  function tickLevel(level) {
    const id = String(level.getDimension())
    const world = worlds[id] || (worlds[id] = { ticks: 0, column: 999, hoppers: {} })
    world.ticks++
    findHoppers(level, world)
    for (let key of Object.keys(world.hoppers)) {
      let entry = world.hoppers[key]
      if (entry.be.isRemoved()) delete world.hoppers[key]
      else runHopper(level, entry, world.ticks)
    }
  }

  LevelEvents.tick(event => {
    if (pickupBroken) return
    try {
      tickLevel(event.level)
    } catch (error) {
      pickupBroken = true   // fall back to the hopper's normal speed instead of filling the log
      console.error('Absorption Hopper speed-up turned itself off: ' + error)
    }
  })
})()
