// Give the quest book once per player
PlayerEvents.loggedIn(event => {
  const player = event.player
  if (!player.stages.has('celestial_started')) {
    player.stages.add('celestial_started')
    player.give('ftbquests:book')
    player.tell(Text.aqua('Welcome to Celestial Technology! Open the quest book to begin.'))
  }
})

// Hard mode: always Hard difficulty (re-applied on load and on every login)
ServerEvents.loaded(event => {
  event.server.runCommandSilent('difficulty hard')
})
PlayerEvents.loggedIn(event => {
  event.server.runCommandSilent('difficulty hard')
})
