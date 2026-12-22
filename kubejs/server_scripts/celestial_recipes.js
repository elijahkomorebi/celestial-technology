// Celestial Technology - progression recipes
// Spine: Mekanism -> AE2 (needs Mekanism steel/circuits) -> Ad Astra (needs Mekanism elite circuits)
//        -> space metals gate the Mekanism / AE2 / Mystical Agriculture endgame.

ServerEvents.tags('fluid', event => {
  // Mekanism bioethanol can be refined into rocket fuel
  event.add('celestial:rocket_fuel_feedstock', '#c:bioethanol')
})

ServerEvents.recipes(event => {
  const id = name => `celestial:${name}`

  // ---------- Applied Energistics 2: requires Mekanism ----------
  event.remove({ id: 'ae2:network/blocks/inscribers' })
  event.shaped('ae2:inscriber', [
    'SPS',
    'C  ',
    'SPS'
  ], {
    S: '#c:ingots/steel',
    P: 'minecraft:piston',
    C: 'mekanism:basic_control_circuit'
  }).id(id('ae2/inscriber'))

  event.remove({ id: 'ae2:network/blocks/controller' })
  event.shaped('ae2:controller', [
    'SFS',
    'FEF',
    'SCS'
  ], {
    S: 'ae2:smooth_sky_stone_block',
    F: 'ae2:fluix_crystal',
    E: 'ae2:engineering_processor',
    C: 'mekanism:advanced_control_circuit'
  }).id(id('ae2/controller'))

  // ---------- Ad Astra: requires Mekanism ----------
  event.remove({ id: 'ad_astra:nasa_workbench' })
  event.shaped('ad_astra:nasa_workbench', [
    'R#R',
    'ECE',
    '#B#'
  ], {
    R: '#ad_astra:iron_rods',
    '#': '#ad_astra:steel_plates',
    E: 'mekanism:elite_control_circuit',
    C: 'minecraft:crafting_table',
    B: '#c:storage_blocks/steel'
  }).id(id('ad_astra/nasa_workbench'))

  // Renewable rocket fuel: Mekanism bioethanol in the Ad Astra Fuel Refinery
  event.custom({
    type: 'ad_astra:refining',
    cookingtime: 1,
    energy: 40,
    input: { type: 'common_storage_lib_resources:base', amount: 10, values: { tag: 'celestial:rocket_fuel_feedstock' } },
    result: { amount: 5, id: 'ad_astra:fuel' }
  }).id(id('ad_astra/fuel_from_bioethanol'))

  // ---------- Space metals gate the endgame ----------
  // Ultimate circuits need Desh (Moon)
  event.remove({ id: 'mekanism:control_circuit/ultimate' })
  event.remove({ id: 'mekanism:control_circuit/infused_ultimate' })
  event.shaped('mekanism:ultimate_control_circuit', [
    'ACA',
    'DDD'
  ], {
    A: '#mekanism:alloys/atomic',
    C: '#c:circuits/elite',
    D: 'ad_astra:desh_plate'
  }).id(id('mekanism/ultimate_control_circuit'))

  // Fusion needs Ostrum (Mars)
  event.remove({ id: 'mekanismgenerators:reactor/controller' })
  event.shaped('mekanismgenerators:fusion_reactor_controller', [
    'CGC',
    'FTF',
    'OFO'
  ], {
    C: '#c:circuits/ultimate',
    G: '#c:glass_panes',
    F: 'mekanismgenerators:fusion_reactor_frame',
    T: 'mekanism:basic_chemical_tank',
    O: 'ad_astra:ostrum_plate'
  }).id(id('mekanism/fusion_reactor_controller'))

  // Antimatter (SPS) needs Calorite (Venus)
  event.remove({ id: 'mekanism:sps_casing' })
  event.shaped('mekanism:sps_casing', [
    'PAP',
    'A#A',
    'PAP'
  ], {
    '#': '#c:pellets/plutonium',
    A: '#c:pellets/polonium',
    P: 'ad_astra:calorite_plate'
  }).id(id('mekanism/sps_casing'))

  // MEGA cells: 1M Desh, 16M Ostrum, 256M Calorite
  const mega = (tier, prev, plate, rid) => {
    event.remove({ id: `megacells:cells/cell_component_${tier}` })
    event.shaped(`megacells:cell_component_${tier}`, [
      'aba',
      'cdc',
      'aca'
    ], {
      a: plate,
      b: 'megacells:accumulation_processor',
      c: prev,
      d: 'ae2:quartz_vibrant_glass'
    }).id(id(`megacells/cell_component_${tier}`))
  }
  mega('1m', 'ae2:cell_component_256k', 'ad_astra:desh_plate')
  mega('16m', 'megacells:cell_component_4m', 'ad_astra:ostrum_plate')
  mega('256m', 'megacells:cell_component_64m', 'ad_astra:calorite_plate')

  // Mystical Agriculture: Supremium is infused in Mekanism, Insanium needs Ostrum
  event.remove({ id: 'mysticalagriculture:supremium_essence' })
  event.custom({
    type: 'mekanism:metallurgic_infusing',
    chemical_input: { amount: 40, tag: 'mekanism:refined_obsidian' },
    item_input: { count: 4, item: 'mysticalagriculture:imperium_essence' },
    output: { count: 1, id: 'mysticalagriculture:supremium_essence' },
    per_tick_usage: false
  }).id(id('mystical/supremium_essence_infusing'))

  event.remove({ id: 'mysticalagradditions:insanium_essence' })
  event.shaped('mysticalagradditions:insanium_essence', [
    'NEN',
    'ECE',
    'NEN'
  ], {
    E: 'mysticalagriculture:supremium_essence',
    C: '#mysticalagriculture:infusion_crystals',
    N: 'ad_astra:ostrum_nugget'
  }).id(id('mystical/insanium_essence'))

  // ---------- Capstone ----------
  event.custom({
    type: 'mekanism:combining',
    main_input: { count: 1, item: 'mekanism:alloy_atomic' },
    extra_input: { count: 2, item: 'ad_astra:calorite_ingot' },
    output: { count: 1, id: 'kubejs:stellar_alloy' }
  }).id(id('stellar_alloy'))

  event.shaped('kubejs:celestial_core', [
    'SAS',
    'MIM',
    'SRS'
  ], {
    S: 'kubejs:stellar_alloy',
    A: 'mekanism:pellet_antimatter',
    M: 'megacells:cell_component_256m',
    I: 'mysticalagradditions:insanium_block',
    R: 'ad_astra:tier_4_rocket'
  }).id(id('celestial_core'))
})
