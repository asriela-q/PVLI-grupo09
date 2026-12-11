/*
Script que contiene toda la información de las salas (nombre, si está o no desbloqueada, su estado de construcción, y los materiales para 
subirlas de nivel)
*/

var ROOMS_LIST = [
    {  
        object: 'workshop',  // nombre de la sala
        number: 0,  // número de sala en la lista de salas (solo sirve para la lógica del juego)
        unlocked: true,  // si se ha desbloqueado la receta
        activeLevel: 0,  // nivel actual de la sala (0 = sin construir, 1 = nivel 1, 2 = nivel 2)
        craftable: false,  // si se puede craftear actualmente con los items del inventario
        numIngredients: 2,  // el número de items que requiere su crafteo
        ing1: 'stone',  // item 1
        quant1: 6,  // cantidad del item 1 rquerida
        ing2: 'wood',  // item 2
        quant2: 15,  // cantidad del item 2 rquerida
        ing1lvl2: 'metal',
        quant1lvl2: 5,
        ing2lvl2: 'iron',
        quant2lvl2: 5,
        ing1lvl3: 'fang',
        quant1lvl3: 10,
        ing2lvl3: 'stone_pick',
        quant2lvl3 : 1
    },
    {  
        object: 'kitchen',
        number: 1,
        unlocked: true,
        activeLevel: 0,
        craftable: false,
        numIngredients: 2,  // el número de items que requiere su crafteo
        ing1: 'metal',  // item 1
        quant1: 10,  // cantidad del item 1 rquerida
        ing2: 'iron',  // item 2
        quant2: 1,  // cantidad del item 2 rquerida
        ing1lvl2: 'iron',
        quant1lvl2: 5,
        ing2lvl2: 'water_bucket',
        quant2lvl2: 2,
        ing1lvl3: 'iron',
        quant1lvl3: 10,
        ing2lvl3: 'pan',
        quant2lvl3 : 1
    },
    {  
        object: 'bedroom',
        number: 2,  
        unlocked: true,
        activeLevel: 0,
        craftable: false,
        numIngredients: 2,  // el número de items que requiere su crafteo
        ing1: 'wood',  // item 1
        quant1: 10,  // cantidad del item 1 rquerida
        ing2: 'fabric',  // item 2
        quant2: 5,  // cantidad del item 2 rquerida
        ing1lvl2: 'fabric',
        quant1lvl2: 10,
        ing2lvl2: 'straw',
        quant2lvl2: 5,
        ing1lvl3: 'straw',
        quant1lvl3: 15,
        ing2lvl3: 'pillow',
        quant2lvl3 : 1
    },
    {  
        object: 'bathroom',
        number: 3,
        unlocked: true,
        activeLevel: 0,
        craftable: false,
        numIngredients: 2,
        ing1: 'stone',
        quant1: 8,
        ing2: 'clay',
        quant2: 12,
        ing1lvl2: 'stone',
        quant1lvl2: 15,
        ing2lvl2: 'ceramic',
        quant2lvl2: 5,
        ing1lvl3: 'ceramic',
        quant1lvl3: 15,
        ing2lvl3: 'bathtub',
        quant2lvl3 : 1
    },
    {  
        object: 'storage_room',
        number: 4, 
        unlocked: true,
        activeLevel: 0, 
        craftable: false,
        numIngredients: 2,
        ing1: 'wood',
        quant1: 15,
        ing2: 'stone',
        quant2: 10,
        ing1lvl2: 'wood',
        quant1lvl2: 20,
        ing2lvl2: 'metal',
        quant2lvl2: 5,
        ing1lvl3: 'wood',
        quant1lvl3: 25,
        ing2lvl3: 'metal',
        quant2lvl3 : 10
    },
    {  
        object: 'armory',
        number: 5,
        unlocked: true,
        activeLevel: 0, 
        craftable: false,
        numIngredients: 2,
        ing1: 'brick',
        quant1: 5,
        ing2: 'stone',
        quant2: 5,
        ing1lvl2: 'brick',
        quant1lvl2: 10,
        ing2lvl2: 'metal',
        quant2lvl2: 5,
        ing1lvl3: 'brick',
        quant1lvl3: 15,
        ing2lvl3: 'anvil',
        quant2lvl3 : 1
    }
]

export default ROOMS_LIST;