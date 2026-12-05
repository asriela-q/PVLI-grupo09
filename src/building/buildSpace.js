export default class buildSpace extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, inventory) {
        super(scene, x, y, texture);
        this.inventory = inventory;
        this.texture = texture;

        this.scene.add.existing(this); 
        this.scene.physics.add.existing(this, true);
    }

    // se llama al pulsar la tecla F en la mesa de crafteo
    interact(){
        this.activateCrafting();
    }

    activateCrafting() {
        this.scene.scene.pause("main");
        this.scene.scene.launch("CraftUI", { inventory: this.inventory, craft: 1, buildSpace: this });
    }

    changeTexture(texture) {
        this.setTexture(texture);
    }

    //Método que borra la el buildingSpace para sustituirlo por una sala
    delete(roomToCreate) {
        this.scene.createRoom(roomToCreate, this.x, this.y);
        console.log("se creo " + roomToCreate);
        this.destroy();
    }
}