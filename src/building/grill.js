import ROOMS_LIST from "./rooms.js";
import COOKING_LIST from "../objectsAndInventory/cooking.js";

export default class Grill extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, inventory) {
        super(scene, x, y, texture);
        this.inventory = inventory;
        this.currentLvl = 1;

        this.scene.add.existing(this); 
        this.scene.physics.add.existing(this, true);
    }

    interact(){
        this.activateCooking();
    }

    /*
    Se activa el menú de cocinar
    */
    activateCooking() {
        this.unlockRecipes();
        this.scene.scene.pause("main");
        this.scene.scene.launch("CraftUI", { inventory: this.inventory, craft: 2 });
    }

    /*
    Método que, según el nivel de la cocina, desbloquea una serie de recetas. Cada receta tiene asociado un número, de ahí los 
    números de los bucles for
    */
    unlockRecipes() {
        const room = ROOMS_LIST.find(r => r.object === 'kitchen');
        if (room.activeLevel > this.currentLvl) {
            if (room.activeLevel === 2) {
                for (let i = 3; i < 6; i++) {
                    const recipe = COOKING_LIST.find(r => r.number === i);
                    recipe.unlocked = true;
                }
                this.currentLvl = 2;
            }
            else if (room.activeLevel === 3) {
                for (let i = 6; i < 9; i++) {
                    const recipe = COOKING_LIST.find(r => r.number === i);
                    recipe.unlocked = true;
                }
                this.currentLvl = 3;
            }
        }
    }
}