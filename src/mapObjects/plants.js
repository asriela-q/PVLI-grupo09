import resourceObject from "./resourceObject.js";

export default class plants extends resourceObject {
    constructor(scene, x, y, texture, itemGroup, hitSound = null) {
        super(scene, x, y, texture, itemGroup, "shovel", "seeds", 3);
        this.traversable = true;
    }
}