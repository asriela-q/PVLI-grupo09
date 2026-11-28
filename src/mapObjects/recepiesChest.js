/*
Cofres especiales que dentro tendrán objetos que permiten desbloquear las recetas especiales para mejorar las salas al nivel 3 
u otros objetos/recetas especiales
*/

import Item from "../objectsAndInventory/items.js";

export default class recipiesChest extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, texture, itemKey, itemGroup) {
        super(scene, x, y, texture);
        this.scene.add.existing(this);

        //Item especial que al pisarlo desbloquea una receta, luego veo como se hace cuando sepa desbloquear recetas en la mesa de crafteo
        this.ITEM_ENCYCLOPEDIA = scene.cache.json.get("infoItems");
        this.group = itemGroup;
    }

    interact() {
        this.spawnItem();
    }

    spawnItem() {
        const itemInfo = this.ITEM_ENCYCLOPEDIA[this.itemKey];

        if (!itemInfo) {
            return;
        }

        this.group.add(new Item(this.scene, this.x, this.y, itemInfo.texture, this.itemKey, this.ITEM_ENCYCLOPEDIA).setScale(0.15));

        this.destroy();
    }
}