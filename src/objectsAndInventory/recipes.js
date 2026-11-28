var RECIPES_LIST = [
    {  
        //->Espada de piedra: 2 madera, 6 piedra.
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
        //->Espada de metal: 2 de madera, 6 de metal
        object: 'metal_sword',
        number: 1,
        unlocked: true,
        craftable: false,
        numIngredients: 2,
        ing1: 'metal',
        quant1: 6,
        ing2: 'wood',
        quant2: 2
        // items: [{id: 'metal', quantity: 6}, {id: 'wood', quantity: 2}]
    },
    {
        //->Metal : 1 carbón, 2 hierro.
        object: 'metal',
        number: 2,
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
        object: 'torch',
        number: 3,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'coal',
        quant1: 1,
        ing2: 'wood',
        quant2: 1
        // items: [{id: 'coal', quantity: 1}, {id: 'wood', quantity: 1}]
    },
    {
        //->Espada de hierro: 2 madera, 6 hierro.
        object: 'iron_sword',
        number: 4,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 6,
        ing2: 'wood',
        quant2: 2
    },
    {
        //->Pico de piedra: 4 madera, 3 piedra.
        object: 'stone_pick',
        number: 5,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'stone',
        quant1: 3,
        ing2: 'wood',
        quant2: 4
    },
    {
        //->Armadura de hierro: 10 de hierro.
        object: 'iron_armor',
        number: 6,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 10
    },
    {
        //->Armadura de metal: 10 de metal
        object: 'metal_armor',
        number: 7,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'metal',
        quant1: 10
    },
    {
        //->Hacha de piedra: 4 madera, 6 piedra
        object: 'stone_axe',
        number: 8,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'wood',
        quant1: 4,
        ing2: 'stone',
        quant2: 6
    },
    {
        //->Pala de piedra: 4 madera, 4 piedra.
        object: 'stone_shovel',
        number: 9,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'stone',
        quant1: 4,
        ing2: 'wood',
        quant2: 4
    },
    {
        //->Pico de hierro: 4 madera, 3 hierro.
        object: 'iron_pick',
        number: 10,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 3,
        ing2: 'wood',
        quant2: 4
    },
    {
        //->Hacha de hierro: 4 madera, 6 hierro.
        object: 'iron_axe',
        number: 11,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 6,
        ing2: 'wood',
        quant2: 4
    },
    {
        //->Pala de hierro: 4 madera, 4 hierro.
        object: 'iron_shovel',
        number: 12,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 4,
        ing2: 'wood',
        quant2: 4
    },
    {
        //->Cerámica: 5 de arcilla.
        object: 'ceramic',
        number: 13,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'clay',
        quant1: 5
    },
    {
        //->Cubo: 2 de hierro.
        object: 'bucket',
        number: 14,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'iron',
        quant1: 2
    },
    {
        //->Tela: 4 algodón, 6 de paja.
        object: 'fabric',
        number: 15,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'cotton',
        quant1: 4,
        ing2: 'straw',
        quant2: 6
    },
    {
        //->Almohada: 10 de tela, 15 algodón.
        object: 'pillow',
        number: 16,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'fabric',
        quant1: 10,
        ing2: 'cotton',
        quant2: 15
    },
    {
        //->Sartén: 5 piedra, 5 hierro.
        object: 'pan',
        number: 17,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'stone',
        quant1: 5,
        ing2: 'iron',
        quant2: 5
    },
    {
        //->Bañera: 15 cerámica.
        object: 'iron_shovel',
        number: 18,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'ceramic',
        quant1: 15
    },
    {
        //->Yunque: 15 metal.
        object: 'anvil',
        number: 19,
        unlocked: true,
        craftable: true,
        numIngredients: 2,
        ing1: 'metal',
        quant1: 15
    },
];

export default RECIPES_LIST;