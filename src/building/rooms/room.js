/*
Clase genérica para, una vez que se constuye una sala (cualquiera) pueda subirse de nivel
*/

export default class Room extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, inventory, roomId) {
        super(scene, x, y, texture);
        this.inventory = inventory;
        this.roomId = roomId;

        this.scene.add.existing(this); 
        this.scene.physics.add.existing(this, true);
        scene[roomId] = this;
    }

    interact(){
        this.activateLevelingUp();
    }

    activateLevelingUp() {
        this.scene.scene.pause("main");
        this.scene.scene.launch("CraftUI", { inventory: this.inventory, craft: 3, roomId: this.roomId, room: this });
    }

    changeTexture(texture) {
        this.setTexture(texture);
    } 
}