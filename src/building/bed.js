import ROOMS_LIST from "./rooms.js";

export default class Bed extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, stats) {
        super(scene, x, y, texture);
        this.stats = stats;

        this.scene.add.existing(this); 
        this.scene.physics.add.existing(this, true);
    }

    /*
    Método al que se llama si se presiona F, busca el baño y su nivel para aumentar el sueño en función de éste último
    */
    interact(){
        const room = ROOMS_LIST.find(r => r.object === 'bedroom');
        this.stats.resetSleepyness(room.activeLevel);
    }
}