// Celestial Technology - hard mode
//  * Modern Foundry (Tinkers' Construct port) is the tool path: no iron+ tools from vanilla or other mods.
//  * The smeltery gates Mekanism and Mystical Agriculture (cast plates, seared parts).
//  * Mekanism infusion costs doubled.

const REMOVED_TOOLS = [
  /^minecraft:(iron|golden|diamond|netherite)_(sword|shovel|pickaxe|axe|hoe)$/,
  /^mekanismtools:.+_(pickaxe|axe|shovel|hoe|sword|paxel)$/,
  /^mysticalagriculture:.+_(sword|pickaxe|shovel|axe|hoe)$/,
  /^mysticalagradditions:.+_paxel$/,
  /^ae2:(certus_quartz|nether_quartz|fluix)_(axe|hoe|shovel|pickaxe|sword)$/
]

ServerEvents.tags('item', event => {
  // JEI hides anything in this tag
  REMOVED_TOOLS.forEach(rx => event.add('c:hidden_from_recipe_viewers', rx))
})

ServerEvents.recipes(event => {
  const id = name => `celestial:hardmode/${name}`

  // ---------- Tools: Modern Foundry only ----------
  REMOVED_TOOLS.forEach(rx => event.remove({ output: rx }))

  // ---------- Cast plates instead of ingots ----------
  const plate = (output, from, to) => event.replaceInput({ output: output }, from, to)
  ;['minecraft:hopper', 'minecraft:piston', 'minecraft:minecart', 'minecraft:cauldron', 'minecraft:shield',
    'mekanismgenerators:heat_generator', 'ad_astra:compressor'].forEach(o => plate(o, '#c:ingots/iron', '#c:plates/iron'))
  event.replaceInput({ output: 'minecraft:bucket', type: 'minecraft:crafting_shaped' }, '#c:ingots/iron', '#c:plates/iron')
  plate('mekanism:steel_casing', '#c:ingots/steel', '#c:plates/steel')
  // Bootstrap: casts are normally made around an existing plate, so allow pressing the first one by hand
  event.shapeless('modernfoundry:plate_sand_cast', ['modernfoundry:blank_sand_cast', '#c:ingots/iron', '#c:ingots/iron'])
    .id(id('first_plate_sand_cast'))

  // ---------- The smeltery gates Mekanism and Mystical ----------
  event.replaceInput({ output: 'mekanism:metallurgic_infuser' }, '#c:ingots/iron', '#c:plates/iron')
  event.replaceInput({ output: 'mekanism:metallurgic_infuser' }, 'minecraft:furnace', 'modernfoundry:seared_melter')
  ;['mysticalagriculture:infusion_altar', 'mysticalagriculture:infusion_pedestal']
    .forEach(o => event.replaceInput({ output: o }, 'minecraft:stone', 'modernfoundry:seared_bricks'))

  // ---------- Mekanism: infusion costs doubled ----------
  const infuse = (name, input, chem, amount, output) => {
    event.remove({ type: 'mekanism:metallurgic_infusing', output: output })
    event.custom({
      type: 'mekanism:metallurgic_infusing',
      chemical_input: { amount: amount, tag: chem },
      item_input: input,
      output: { count: 1, id: output },
      per_tick_usage: false
    }).id(id(name))
  }
  infuse('infused_alloy', { count: 1, tag: 'c:ingots/copper' }, 'mekanism:redstone', 20, 'mekanism:alloy_infused')
  infuse('reinforced_alloy', { count: 1, item: 'mekanism:alloy_infused' }, 'mekanism:diamond', 40, 'mekanism:alloy_reinforced')
  infuse('atomic_alloy', { count: 1, item: 'mekanism:alloy_reinforced' }, 'mekanism:refined_obsidian', 80, 'mekanism:alloy_atomic')
  infuse('basic_control_circuit', { count: 1, tag: 'c:ingots/osmium' }, 'mekanism:redstone', 40, 'mekanism:basic_control_circuit')
})
