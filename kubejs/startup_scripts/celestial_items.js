// Celestial Technology - custom progression items
StartupEvents.registry('item', event => {
  event.create('stellar_alloy').rarity('rare')
  event.create('celestial_core').rarity('epic').maxStackSize(16)
})
