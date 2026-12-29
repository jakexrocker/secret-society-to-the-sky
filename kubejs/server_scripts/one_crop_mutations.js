// AgriCraft: one grown crop spreads onto crossed sticks beside it and upgrades as it goes.
// With one parent the plant stays the same species, and its stats can only stay or go up.
// With two parents AgriCraft's own breeding decides, so new species still need two crops.
// Needs "clone_mutations": true in config/agricraft.jsonc.
(() => {
  // Extra spread attempts per growth tick when exactly one grown crop is next to crossed sticks.
  // Raise it to spread faster, lower it to spread slower (0 = AgriCraft's own speed), then /reload.
  const EXTRA_TRIES = 2

  const AgriApi = Java.loadClass('com.agricraft.agricraft.api.AgriApi')
  const MutationHandler = Java.loadClass('com.agricraft.agricraft.api.genetic.AgriMutationHandler')
  const DefaultPlantMutator = Java.loadClass('com.agricraft.agricraft.api.genetic.AgriMutationHandler$DefaultPlantMutator')
  const DefaultStatMutator = Java.loadClass('com.agricraft.agricraft.api.genetic.AgriMutationHandler$DefaultStatMutator')
  const GenePair = Java.loadClass('com.agricraft.agricraft.api.genetic.AgriGenePair')

  const handler = MutationHandler.getInstance()
  const plants = new DefaultPlantMutator()
  const stats = new DefaultStatMutator()

  const better = (a, b) => (a.trait() >= b.trait() ? a : b)

  // With one parent, AgriCraft passes the same genome object twice.
  handler.setActivePlantMutator((crop, gene, first, second, parent1, parent2, random) => {
    if (parent1 !== parent2) return plants.pickOrMutate(crop, gene, first, second, parent1, parent2, random)
    return new GenePair(gene, first, second)
  })

  handler.setActiveStatMutator((crop, gene, first, second, parent1, parent2, random) => {
    const rolled = stats.pickOrMutate(crop, gene, first, second, parent1, parent2, random)
    if (parent1 !== parent2) return rolled
    return new GenePair(gene, better(rolled.getDominant(), first), better(rolled.getRecessive(), second))
  })

  BlockEvents.randomTick('agricraft:crop', event => {
    const found = AgriApi.getCrop(event.level, event.block.pos)
    if (!found.isPresent()) return
    const sticks = found.get()
    if (!sticks.isCrossCropSticks()) return
    if (sticks.streamNeighbours().filter(crop => crop.canBeHarvested()).count() != 1) return
    for (let i = 0; i < EXTRA_TRIES && sticks.isCrossCropSticks(); i++) sticks.applyGrowthTick()
  })
})()
