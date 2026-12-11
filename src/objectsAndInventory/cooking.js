/*
Recetas de que se pueden hacer en el crafteo de comida (solo disponible si se construye la cocina)
*/

var COOKING_LIST = [
    {  
        object: 'caramelized_apple',  // nombre del plato
        number: 0,  // número de receta en la lista de recetas (solo sirve para la lógica del juego)
        unlocked: true,  // si se ha desbloqueado la receta
        craftable: false,  // si se puede craftear actualmente con los items del inventario
        numIngredients: 2,  // el número de items que requiere su crafteo
        ing1: 'apple',  // item 1
        quant1: 1,  // cantidad del item 1 rquerida
        ing2: 'candy',  // item 2   
        quant2: 2  // cantidad del item 2 rquerida
    },
    {  
        object: 'bistec',
        number: 1,
        unlocked: true,
        craftable: false,
        numIngredients: 2,
        ing1: 'meat',
        quant1: 2,
        ing2: 'pepper',
        quant2: 2
    },
    {  
        object: 'pineapple_juice',
        number: 2,
        unlocked: true,
        craftable: false,
        numIngredients: 2,
        ing1: 'pineapple',
        quant1: 2,
        ing2: 'ice',
        quant2: 1
    },
    {  
        object: 'whole_wheat_bread',
        number: 3,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'seeds',
        quant1: 2,
        ing2: 'bread',
        quant2: 1
    },
    {  
        object: 'escalope',
        number: 4,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'seeds',
        quant1: 2,
        ing2: 'meat',
        quant2: 1
    },
    {  
        object: 'sandwich',
        number: 5,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'bread',
        quant1: 1,
        ing2: 'meat',
        quant2: 2
    },
    {  
        object: 'macedonia',
        number: 6,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'pineapple',
        quant1: 2,
        ing2: 'apple',
        quant2: 3
    },
    {  
        object: 'energy_bar',
        number: 7,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'candy',
        quant1: 2,
        ing2: 'cereal',
        quant2: 4
    },
    {  
        object: 'vegan_sandwich',
        number: 8,
        unlocked: false,
        craftable: false,
        numIngredients: 2,
        ing1: 'pepper',
        quant1: 2,
        ing2: 'bread',
        quant2: 1
    }
];

export default COOKING_LIST;