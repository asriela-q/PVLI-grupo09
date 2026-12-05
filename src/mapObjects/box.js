export default class Box extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, stats) {
        super(scene, x, y, texture);
        this.stats = stats;

        this.scene.add.existing(this); 
        this.scene.physics.add.existing(this, true);
    }

    interact(){
        if (this.scene.usosCajaHoy < this.scene.maxUsosCaja) {
            this.scene.usosCajaHoy++;
            this.stats.increaseSleep(30); 
            console.log("Has descansado en la caja");
        } else {
            console.log("Ya no puedes usar más la caja hoy");
        }
    }
}