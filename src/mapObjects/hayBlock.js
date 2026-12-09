import resourceObject from "./resourceObject.js";

export default class hayBlock extends resourceObject {
    constructor(scene, x, y, texture, itemGroup, hitSound = null) {
        super(scene, x, y, texture, itemGroup, "shovel", "straw", 3);
    }
}