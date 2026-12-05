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
            if (this.text) {
                this.text.destroy();
            }

            this.text = this.scene.add.text(this.scene.cameras.main.centerX, 80, "Wait until tomorrow to sleep again", 
            {
                fontFamily: "pixelFont",
                fontSize: "24px",
                color: "#ffffff",
                stroke: "#000000",
                strokeThickness: 4
            }
            ).setOrigin(0.5).setScrollFactor(0).setDepth(100000);

            this.scene.tweens.add({
                targets: this.text,
                y: 80,          
                alpha: 0, // Se vuelve transparente
                delay: 1000, 
                duration: 800, 
                onComplete: () => {
                    if (this.text) {
                        this.text.destroy();
                        this.text = null;
                    }
                }
            });
        }
        
    }
}