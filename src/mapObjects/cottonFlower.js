import resourceObject from "./resourceObject.js";

export default class cottonFlower extends resourceObject {
    constructor(scene, x, y, texture, itemGroup, hitSound = null) {
        super(scene, x, y, texture, itemGroup, "shovel", "cotton", 2);
        this.traversable = true;
    }
}