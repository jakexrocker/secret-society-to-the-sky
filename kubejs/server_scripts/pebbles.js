// Secret Society - pebbles by hand
// Sneak and hold right-click on dirt or grass with an empty hand,
// or while holding pebbles, to shake stone pebbles loose.
// Four pebbles make cobblestone.
//
// In game (cheats on):  /pebblechance      shows the current chance
//                       /pebblechance 50   sets it to 50% for this world

(function () {
  const DEFAULT_CHANCE = 100   // percent, used until you change it with the command
  const MAX_PEBBLES = 2       // each success drops 1 to this many
  const KEY = 'secretsociety_pebble_chance'

  function getChance(server) {
    const data = server.persistentData
    return data.contains(KEY) ? data.getInt(KEY) : DEFAULT_CHANCE
  }

  ServerEvents.commandRegistry(event => {
    const Commands = event.commands
    const Arguments = event.arguments
    event.register(
      Commands.literal('pebblechance')
        .requires(source => source.hasPermission(2))
        .executes(ctx => {
          ctx.source.sendSystemMessage(Text.of('Pebble chance is ' + getChance(ctx.source.server) + '%'))
          return 1
        })
        .then(Commands.argument('percent', Arguments.INTEGER.create(event))
          .executes(ctx => {
            const typed = Arguments.INTEGER.getResult(ctx, 'percent')
            const percent = Math.max(0, Math.min(100, typed))
            ctx.source.server.persistentData.putInt(KEY, percent)
            ctx.source.sendSystemMessage(Text.of('Pebble chance set to ' + percent + '%'))
            return 1
          })
        )
    )
  })

  BlockEvents.rightClicked(event => {
    const player = event.player
    if (event.hand != 'MAIN_HAND' || !player.isShiftKeyDown()) return
    if (!event.item.isEmpty() && !/^exdeorum:\w+_pebble$/.test(String(event.item.id))) return
    if (!event.block.hasTag('minecraft:dirt')) return

    player.swing()
    if (Math.random() * 100 < getChance(player.server)) {
      event.block.popItemFromFace(Item.of('exdeorum:stone_pebble', 1 + Math.floor(Math.random() * MAX_PEBBLES)), event.facing)
    }
  })
})()
