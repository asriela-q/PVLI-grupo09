/* 
Clase padre que sirve como base para todos los objetos de los cuales conseguir materias primas
*/

import Item from "../objectsAndInventory/items.js"

export default class resourceObject extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, itemGroup, requiredTool, itemDropId, hits = 3){
        super(scene, x, y, texture);
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);

        this.group = itemGroup;
        this.itemDropId = itemDropId;
        this.requiredTool = requiredTool;
        this.maxHits = hits;
        this.hits = hits;
    }

    /*
    Método que comprueba si han golpeado el objeto y, si tiene la herramienta adecuada y le da las veces suficientes te da la
    materia prima que tiene ese objeto (árboles-madera, escombros-ladrillos, ...) 
    */
    hit(toolType) {
        if (toolType !== this.requiredTool || this.hits <= 0 || !this.active) return;
        const toolSounds = {
            pick: 'pickHit', 
            axe: 'axeHit',
            shovel: 'shovelHit'
        };
        const soundKey = toolSounds[toolType];
        if (soundKey) {
            this.scene.sound.play(soundKey, { volume: 0.7 });
        }

        this.hits--;
        if (this.body) {
            this.body.enable = false;
        }

        //Esto es para que no puedas dar más de un golpe en cada frame, por un momento mínimo se desactiva el cuerpo físico
        if (this.hits > 0) {
            this.hitAnim();
            this.scene.time.delayedCall(200, () => {
                if (this.body) this.body.enable = true;
            });
        }
        else {
            this.dropItem(); //Cuando ya no quedan más golpes suelta los objetos
        }

        return true;
    }

    /*
    Método que suelta los objetos en cantidades y posiciones aleatorias
    */
    dropItem() {
        let ITEM_ENCYCLOPEDIA = this.scene.cache.json.get("infoItems");

        let cantidadDrops = Phaser.Math.Between(1, 3);
        if (this.scene.doubleDropChance > 0 && Math.random() < this.scene.doubleDropChance) { //Si es por la mañana hay una probabilidad de que el objeto te dé el doble
            cantidadDrops *= 2;
        }

        for (let i = 0; i < cantidadDrops; i++) {
            //Esto es para que las piedras no aparezcan todas juntas cuando se dropean
            let offsetX = Phaser.Math.Between(-100, 100);
            let offsetY = Phaser.Math.Between(-100, 100);

            let droppedItem = new Item(this.scene, this.x + offsetX, this.y + offsetY, this.itemDropId, this.itemDropId, ITEM_ENCYCLOPEDIA).setScale(0.05);

            this.group.add(droppedItem);
        }

        this.setActive(false).setVisible(false);
        if (this.body) {
            this.body.enable = false;
        }
    }

    //Método para que vuelvan a aparecer los objetos en el mapa
    respawn(){
        this.hits = this.maxHits;
        this.setActive(true).setVisible(true);
        if (this.body) {
            this.body.enable = true;
        }
    }

    hitAnim() {
        this.scene.tweens.killTweensOf(this);
        const baseX = this.x;
        // utilizamos lo del yoyo para q cuando termina se repita d manera inversa
        this.scene.tweens.add({ targets: this, x: baseX + 3, duration: 30, yoyo: true, repeat: 2, onComplete: () => { this.x = baseX; } });
    }
}