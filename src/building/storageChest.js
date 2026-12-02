import ROOMS_LIST  from "./rooms.js";

export default class storageChest extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, inventory, storageChest) {
        super(scene, x, y, texture);
        this.inventory = inventory;
        this.storageChest = storageChest;

        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);
    }

    interact() {
        this.scene.scene.pause("main");
        this.scene.sound.play('openChest', { volume: 0.5 });

        const room = ROOMS_LIST.find(r => r.room === 'storage_room');
        if (room && room.activeLevel > this.storageChest.level) {
            this.storageChest.upgradeChest();
        }

        this.scene.scene.launch("openChest", { 
            inventory: this.inventory, 
            chest: this.storageChest,
        });
        
    }
}