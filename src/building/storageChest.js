import ROOMS_LIST  from "./rooms.js";

export default class storageChest extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, inventory, storageChest) {
        super(scene, x, y, texture);
        this.inventory = inventory;
        this.storageChest = storageChest;

        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);
    }

    /*
    Método al que se llama cuando se interactúa con el cofre, busca el cofre, su nivel y el inventario
    */
    interact() {
        this.scene.scene.pause("main");
        this.scene.sound.play('openChest', { volume: 0.5 });

        const room = ROOMS_LIST.find(r => r.object === 'storage_room');
        if (room && room.activeLevel > this.storageChest.level) {
            this.storageChest.upgradeChest();
        }

        this.scene.scene.launch("openChest", { 
            inventory: this.inventory, //Saca la escena del cofre con el inventario actual y como se dejó el cofre cuando se abrió por última vez
            chest: this.storageChest,
        });
    }
}