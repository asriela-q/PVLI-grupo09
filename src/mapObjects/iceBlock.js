import resourceObject from "./resourceObject.js";

export default class iceBlock extends resourceObject {
    constructor(scene, x, y, texture, itemGroup, hitSound = null) {
        super(scene, x, y, texture, itemGroup, "pick", "ice", 3);
    }
}