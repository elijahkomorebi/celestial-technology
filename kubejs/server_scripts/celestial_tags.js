// Item tags used by the Celestial Technology quest book
ServerEvents.tags('item', event => {
  event.add('celestial:mek_factories', /^mekanism:(basic|advanced|elite|ultimate)_.+_factory$/)
  event.add('celestial:ultimate_factories', /^mekanism:ultimate_.+_factory$/)
  event.add('celestial:mekmm_machines', [
    'mekmm:recycler', 'mekmm:planting_station', 'mekmm:cnc_stamper', 'mekmm:cnc_lathe',
    'mekmm:cnc_rolling_mill', 'mekmm:presser', 'mekmm:replicator', 'mekmm:fluid_replicator',
    'mekmm:chemical_replicator', 'mekmm:ambient_gas_collector', 'mekmm:wireless_charging_station'
  ])
  event.add('celestial:powah_generators', /^powah:(furnator|magmator|thermo_generator|solar_panel)_.+$/)
  event.add('celestial:powah_cells', /^powah:energy_cell_(?!creative).+$/)
  event.add('celestial:powah_reactors', /^powah:reactor_.+$/)
  event.add('celestial:mystical_automation', /^mysticalautomation:.+$/)
  event.add('celestial:magnets', ['simplemagnets:basicmagnet', 'simplemagnets:advancedmagnet'])
  event.add('celestial:powah_crystal_seeds', ['mysticalagriculture:blazing_crystal_seeds', 'mysticalagriculture:niotic_crystal_seeds', 'mysticalagriculture:spirited_crystal_seeds'])
  event.add('celestial:hopper_botany_pots', /^botanypots:.*hopper_botany_pot$/)
  event.add('celestial:foundry_pickaxes', 'modernfoundry:pickaxe')
  event.add('celestial:foundry_tools', ['modernfoundry:pickaxe', 'modernfoundry:sledge_hammer', 'modernfoundry:vein_hammer', 'modernfoundry:mattock', 'modernfoundry:excavator', 'modernfoundry:hand_axe', 'modernfoundry:broad_axe', 'modernfoundry:kama', 'modernfoundry:scythe', 'modernfoundry:dagger', 'modernfoundry:sword', 'modernfoundry:cleaver'])
  event.add('celestial:plate_casts', ['modernfoundry:plate_cast', 'modernfoundry:plate_sand_cast', 'modernfoundry:plate_red_sand_cast'])
  event.add('celestial:canteens', 'mekanism:canteen')
  event.add('celestial:xtones', /^xtonesreworked:.+$/)
  event.add('celestial:antiblocks', /^antiblocksrechiseled:.+$/)
  event.add('celestial:chipped_workbenches', ['chipped:botanist_workbench', 'chipped:carpenters_table', 'chipped:loom_table', 'chipped:mason_table', 'chipped:alchemy_bench', 'chipped:tinkering_table'])
  event.add('celestial:meka_weapons', ['mekaweapons:meka_tana', 'mekaweapons:meka_bow', 'mekaweapons:meka_gun'])
})
