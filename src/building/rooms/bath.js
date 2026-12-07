import ROOMS_LIST from "../rooms.js";

export default class Bath extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, stats, player) {
        super(scene, x, y, texture);
        this.stats = stats;
        this.player = player;
        this.level = 1;  

        this.scene.add.existing(this); 
        this.scene.physics.add.existing(this, true);
    }

    /*
    Método al que se llama si se presiona F, busca el baño y su nivel para aumentar la higiene en función de éste último
    */
    interact(){
        const room = ROOMS_LIST.find(r => r.object === 'bathroom');
        this.bathing();
        this.stats.increaseHygiene(room.activeLevel);
    }

    // cuando psy se baña se cambia la textura de la bañera a una llena de agua y al pasar 4 secs se cambia de vuelta
    bathing() {
        if (this.player.isBathing) return;
        this.player.isBathing = true;
        this.setTexture("bath_full");
        var playerX = this.player.x;
        var playerY = this.player.y;
        this.player.movePsy(this.x, this.y);
        this.scene.time.delayedCall(4000, () => {
            console.log("Pasaron 4 segundos");
            this.player.movePsy(playerX, playerY);
            this.setTexture("bath");
            this.player.isBathing = false;
        }
    );
    }
}