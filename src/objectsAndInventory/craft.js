import ROOMS_LIST from "../building/rooms.js";
import OBJECT_LIST from "../objectsAndInventory/recipes.js";

export default class Craft extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, inventory) {
        super(scene, x, y, texture);
        this.inventory = inventory;
        this.currentLvl = 1;

        this.scene.add.existing(this); 
        this.scene.physics.add.existing(this, true);
    }

    // se llama al pulsar la tecla F en la mesa de crafteo
    interact(){
        this.activateCrafting();
    }

    activateCrafting() {
        this.unlockRecipes();
        this.scene.scene.pause("main");
        this.scene.scene.launch("CraftUI", { inventory: this.inventory, craft: 0 });
    }

    /*
    Método que, según el nivel del taller, desbloquea una serie de recetas. Cada receta tiene asociado un número, de ahí los 
    números de los bucles for
    */
    unlockRecipes() {
        const room = ROOMS_LIST.find(r => r.object === 'workshop');
        if (room.activeLevel > this.currentLvl) {
            if (room.activeLevel === 2) {
                for (let i = 7; i < 16; i++) {
                    const recipe = OBJECT_LIST.find(r => r.number === i);
                    recipe.unlocked = true;
                }
                this.currentLvl = 2;
            }
            else if (room.activeLevel === 3) {
                for (let i = 16; i < 20; i++) {
                    const recipe = OBJECT_LIST.find(r => r.number === i);
                    recipe.unlocked = true;
                }
                this.currentLvl = 3;
            }
        }
    }
}