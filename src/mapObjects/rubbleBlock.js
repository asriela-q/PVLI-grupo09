import resourceObject from "./resourceObject.js";

export default class rubbleBlock extends resourceObject {
    constructor(scene, x, y, texture, itemGroup, hitSound = null) {
        super(scene, x, y, texture, itemGroup, "pick", "brick", 3);
        this.murosLayer = murosLayer;
        this.zona = zona;
    }
    
}