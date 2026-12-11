import resourceObject from "./resourceObject.js";

export default class clayBlock extends resourceObject {
    constructor(scene, x, y, texture, itemGroup, hitSound = null) {
        super(scene, x, y, texture, itemGroup, "shovel", "clay", 3);
    }
}