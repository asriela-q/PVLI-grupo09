import resourceObject from "./resourceObject.js";

export default class rubbleBlock extends resourceObject {
    constructor(scene, x, y, texture, itemGroup, hitSound = null) {
        super(scene, x, y, texture, itemGroup, "pick", "brick", 3);
    }

    //dropea y elimina el tile
   dropItem() {
    super.dropItem();  
    const zona = this.getBounds();
    // borra los ladrillos del muro
    const muros = this.scene.murosLayer;
    muros.getTilesWithinWorldXY(zona.x + 1, zona.y + 1, zona.width - 2, zona.height - 2).forEach(tile => muros.removeTileAt(tile.x, tile.y));
    }
}