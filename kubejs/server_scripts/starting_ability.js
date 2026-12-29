// Secret Society - starting ability
// Every new player gets one Ability Bottle with a helpful ability. No bad ones.
// Change the odds or lists below, save, then run /reload in game.

(function () {
  const KEY = 'secretsociety_gift_'

  // chance is in percent and should add up to 100
  const TIERS = [
    { chance: 65, name: 'common', color: 'white', xp: 30, abilities: {
      'effect/speed': 'Speed', 'effect/haste': 'Haste', 'effect/jump_boost': 'Jump Boost',
      'special/step_assist': 'Step Assist', 'attribute_modifier/block_range': 'Reach',
      'effect/night_vision': 'Night Vision', 'effect/water_breathing': 'Water Breathing' } },
    { chance: 27, name: 'uncommon', color: 'aqua', xp: 50, abilities: {
      'effect/fire_resistance': 'Fire Resistance', 'special/magnetize': 'Magnetize', 'effect/strength': 'Strength',
      'effect/luck': 'Luck', 'attribute_modifier/heart_gainer': 'Extra Heart' } },
    { chance: 7, name: 'rare', color: 'light_purple', xp: 60, abilities: {
      'effect/regeneration': 'Regeneration', 'effect/resistance': 'Resistance', 'effect/saturation': 'Saturation' } },
    { chance: 1, name: 'LEGENDARY', color: 'gold', xp: 160, abilities: { 'special/flight': 'Flight' } }
  ]

  function pickTier() {
    let roll = Math.random() * 100
    for (let i = 0; i < TIERS.length; i++) {
      roll -= TIERS[i].chance
      if (roll < 0) return TIERS[i]
    }
    return TIERS[0]
  }

  PlayerEvents.loggedIn(event => {
    if (!Platform.isLoaded('everlastingabilities')) return
    const player = event.player
    const server = player.server
    const key = KEY + String(player.getStringUuid())
    if (server.persistentData.contains(key)) return
    server.persistentData.putInt(key, 1)

    const tier = pickTier()
    const ids = Object.keys(tier.abilities)
    const id = ids[Math.floor(Math.random() * ids.length)]
    const who = String(player.username)
    server.runCommandSilent('give ' + who + ' everlastingabilities:ability_bottle[everlastingabilities:ability_store={"everlastingabilities:' + id + '":1}]')
    server.runCommandSilent('experience add ' + who + ' ' + tier.xp + ' points')
    server.runCommandSilent('tellraw ' + who + ' ' + JSON.stringify([
      { text: 'The Society grants you a gift: ', color: 'gray' },
      { text: tier.abilities[id], color: tier.color, bold: true },
      { text: ' (' + tier.name + '). Right-click the bottle to learn it.', color: 'gray' }
    ]))
  })
})()
