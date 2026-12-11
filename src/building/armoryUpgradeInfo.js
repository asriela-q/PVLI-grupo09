/*
    script con toda la informacion acerca de todas las mejoras q pde elegir el jugador (id interno, texto q se mostrará en el juego, stats de mejora, coste de orbes, etc)
*/

export const ARMORY_MAX_LEVEL = 3;

const ARMORY_COLUMNS = [
    {
        title: 'ATTACK CARDS',
        upgrades: [
            { id: 'attack', label: '+ATK', statName: 'Base dmg', suffix: '', values: [5, 20, 35], costs: [15, 30, 50] },
            { id: 'attackSpeed', label: '+ATK SPD', statName: 'Atk speed', suffix: '%', values: [5, 10, 15], costs: [5, 20, 35] }
        ]
    },
    {
        title: 'VITALITY CARDS',
        upgrades: [
            { id: 'defense', label: '+DEF', statName: 'Base defense', suffix: '', values: [2, 8, 15], costs: [15, 25, 50] },
            { id: 'hp', label: '+HP',  statName: 'Max HP',  suffix: '', values: [20, 45, 65], costs: [5, 20, 45] }
        ]
    },
    {
        title: 'STAMINA CARDS',
        upgrades: [
            { id: 'stamina', label: '+STAMINA', statName: 'Max stamina', suffix: '',  values: [3, 8, 15], costs: [10, 30, 55] },
            { id: 'staminaRecovery', label: '+REC',  statName: 'Recovery rate', suffix: '%', values: [15, 30, 50], costs: [5, 25, 40] }
        ]
    }
];

export default ARMORY_COLUMNS;
