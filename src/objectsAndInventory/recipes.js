/*
Script que contiene todos los objetos que se pueden construir en el taller
*/

var RECIPES_LIST = [
    //Recetas nivel 1:
    {  
        //->Espada de piedra: 2 madera, 6 piedra.
        name: 'stone sword',
        object: 'stone_sword',  // nombre del objeto
        number: 0,  // número de receta en la lista de recetas (solo sirve para la lógica del juego)
        unlocked: true,  // si se ha desbloqueado la receta
        craftable: false,  // si se puede craftear actualmente con los items del inventario
        numIngredients: 2,  // el número de items que requiere su crafteo
        ing1: 'stone',  // item 1
        quant1: 6,  // cantidad del item 1 rquerida
        ing2: 'wood',  // item 2
        quant2: 2  // cantidad del item 2 rquerida
        // items: [{id: 'stone', quantity: 6}, {id: 'wood', quantity: 2}]
    },
    {
        //->Pico de piedra: 4 madera, 3 piedra.
        name: 'stone pickaxe',
        object: 'stone_pick',
        number: 1,
        unlocked: true,
        craftable: false,
        numIngredients: 2,
        ing1: 'stone',
        quant1: 3,
        ing2: 'wood',
        quant2: 4
    },
    {
        //->Hacha de piedra: 4 madera, 6 piedra
        name: 'stone axe',
        object: 'stone_axe',
        number: 2,
        unlocked: true,
        craftable: false,
        numIngredients: 2,
        ing1: 'wood',
        quant1: 4,
        ing2: 'stone',
        quant2: 6
    },
    {
        //->Pala de piedra: 4 madera, 4 piedra.
        name: 'stone shovel',
        object: 'stone_shovel',
        number: 3,
        unlocked: true,
        craftable: false,
        numIngredients: 2,
        ing1: 'stone',
        quant1: 4,
        ing2: 'wood',
        quant2: 4
    },
    {
        //->Metal : 1 carbón, 2 hierro.
        name: 'metal',
        object: 'metal',
        number: 4,
        unlocked: true,
        craftable: false,
        numIngredients: 2,
        ing1: 'coal',
        quant1: 1,
        ing2: 'iron',
        quant2: 2
        // items: [{id: 'coal', quantity: 1}, {id: 'iron', quantity: 2}]
    },
    {
        //->Antorcha: 1 madera, 1 carbón.
        name: 'torch',
        object: 'torch',
        number: 5,
        unlocked: true,
        craftable: false,
        numIngredients: 2,
        ing1: 'coal',
        quant1: 1,
        ing2: 'wood',
        quant2: 1
        // items: [{id: 'coal', quantity: 1}, {id: 'wood', quantity: 1}]
    },
    {
        //->Cubo: 2 de hierro.
        name: 'bucket',
        object: 'bucket',
        number: 6,
        unlocked: true,
        craftable: false,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 2
    },
    //Recetas nivel 2:
    {
        //->Armadura de hierro: 10 de hierro.
        name: 'iron armor',
        object: 'iron_armor',
        number: 7,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 10,
        ing2: 'animal_skin',
        quant2: 3,
    },
    {
        //->Espada de hierro: 2 madera, 6 hierro.
        name: 'iron sword',
        object: 'iron_sword',
        number: 8,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 6,
        ing2: 'wood',
        quant2: 2
    },
    {  
        //->Espada de metal: 2 de madera, 6 de metal
        name: 'metal sword',
        object: 'metal_sword',
        number: 9,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'metal',
        quant1: 6,
        ing2: 'wood',
        quant2: 2
        // items: [{id: 'metal', quantity: 6}, {id: 'wood', quantity: 2}]
    },
    {
        //->Armadura de metal: 10 de metal
        name: 'metal armor',
        object: 'metal_armor',
        number: 10,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'metal',
        quant1: 10,
        ing2: 'animal_skin',
        quant2: 3,

    },
    {
        //->Armadura de hierro: 10 de hierro
        name: 'iron armor',
        object: 'iron_armor',
        number: 11,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 10,
        ing2: 'animal_skin',
        quant2: 3
    },
    {
        //->Armadura de hielo: 10 de hielo
        name: 'ice armor',
        object: 'ice_armor',
        number: 12,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'ice',
        quant1: 10,
        ing2: 'animal_skin',
        quant2: 3
    },
    {
        //->Pico de hierro: 4 madera, 3 hierro.
        name: 'iron pickaxe',
        object: 'iron_pick',
        number: 13,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 3,
        ing2: 'wood',
        quant2: 4
    },
    {
        //->Hacha de hierro: 4 madera, 6 hierro.
        name: 'iron axe',
        object: 'iron_axe',
        number: 14,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 6,
        ing2: 'wood',
        quant2: 4
    },
    {
        //->Pala de hierro: 4 madera, 4 hierro.
        name: 'iron shovel',
        object: 'iron_shovel',
        number: 15,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 4,
        ing2: 'wood',
        quant2: 4
    },
    {
        //->Cerámica: 5 de arcilla.
        name: 'ceramic',
        object: 'ceramic',
        number: 16,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'clay',
        quant1: 5,
        ing2: 'brick',
        quant2: 3
    },
    {
        //->Tela: 4 algodón, 6 de paja.
        name: 'fabric',
        object: 'fabric',
        number: 17,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'cotton',
        quant1: 4,
        ing2: 'straw',
        quant2: 6
    },
    //Recetas nivel 3:
    {
        //->Almohada: 10 de tela, 15 algodón.
        name: 'pillow',
        object: 'pillow',
        number: 18,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'fabric',
        quant1: 10,
        ing2: 'cotton',
        quant2: 15
    },
    {
        //->Sartén: 5 piedra, 5 hierro.
        name: 'pan',
        object: 'pan',
        number: 19,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'stone',
        quant1: 5,
        ing2: 'iron',
        quant2: 5
    },
    {
        //->Bañera: 15 cerámica.
        name: 'bathtub',
        object: 'bathtub',
        number: 20,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'ceramic',
        quant1: 15,
        ing2: 'clay',
        quant2: 10
    },
    {
        //->Yunque: 15 metal.
        name: 'anvil',
        object: 'anvil',
        number: 21,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'metal',
        quant1: 15,
        ing2: 'coal',
        quant2: 3
    },
];

export default RECIPES_LIST;