import resourceObject from "./resourceObject.js";

export default class Tree extends resourceObject {
    constructor(scene, x, y, texture, itemGroup, hitSound = null) {
        super(scene, x, y, texture, itemGroup, "axe", "wood", 3);
    }
}