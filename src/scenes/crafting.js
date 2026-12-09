import RECIPES_LIST from "../objectsAndInventory/recipes.js";
import ROOMS_LIST from "../building/rooms.js";
import COOKING_LIST from "../objectsAndInventory/cooking.js";

const FONT = "pixelFont"; // letra

const SQUARE_SCALE = 2.3;
const SQUARE_DISTANCE = 110;
const VISIBLE_HEIGHT = 570;

export default class Animation extends Phaser.Scene {

    constructor() {
        super ({key: "CraftUI"}); // nombre de la escena
    }

    // create - método de las escenas que se llama una vez la escena está instanciada
    create (data) {
        this.input.mouse.disableContextMenu();
        this.sound.stopByKey('playerWalkSound');
        const fullscreenButton = this.add.image(730, 500, 'fullscreen', 0).setOrigin(0, 0).setInteractive().setScale(0.1).setDepth(9999);

        fullscreenButton.on('pointerdown', () => {
            if (this.scale.isFullscreen) {
                this.scale.stopFullscreen();
            } else {
                this.scale.startFullscreen();
            }
        });

        this.inventory = data.inventory;
        this.close = this.input.keyboard.addKey("Q");

        this.craftMode = data.craft; 
        this.buildSpace = data.buildSpace;

        const maskShape = this.make.graphics();
        maskShape.fillStyle(0xffffff);
        maskShape.fillRect(0, 15, 320, 570); //x, y, ancho, alto de la zona de scroll
        this.recipesMask = maskShape.createGeometryMask();
        this.recipesContainer = this.add.container(0, 0).setDepth(100);
        this.recipesContainer.setMask(this.recipesMask);

        this.maxScroll = 0; //Sirve para marcar el tope inferior del scroll
        this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY) => {
        //Scroll si el ratón está en la zona de recetas
        if (pointer.x < 320 && this.recipesContainer) {
            this.recipesContainer.y -= deltaY * 0.5;
            //Límites scroll: 0 (arriba) y -this.maxScroll (abajo)
            this.recipesContainer.y = Phaser.Math.Clamp(this.recipesContainer.y, -this.maxScroll, 0);
        }
        });

        if(data.craft === 0) {
            this.renderCraftableRecipes();
        }
        else if (data.craft === 1) {
            this.renderCraftableRooms(data.buildSpace);
        }
        else if (data.craft === 2 ) {
            this.renderCraftableCookingRecipes();
        }
        else {
            this.upgradeRoom(data.roomId, data.room);
        }
    }

    update() {
        if (Phaser.Input.Keyboard.JustDown(this.close)) this.closeUI();
    }

    renderCraftableRecipes() {
        this.checkAvaibleCrafts();

        let bg = this.add.image(0, 0, "craftbg").setOrigin(0,0);
        bg.setDisplaySize(800, 600);

        this.recipesContainer = this.add.container(0, 0);
        this.recipesContainer.setMask(this.recipesMask);

        let cont = 20;
        console.log(Object.keys(RECIPES_LIST).length);
        for(let i = 0; i < Object.keys(RECIPES_LIST).length; i++) {
            const recipe = RECIPES_LIST.find(r => r.number === i);
            console.log(recipe);
            if(recipe.unlocked) {
                // se renderiza el cuadrado de la receta
                if (recipe.craftable) {
                    var green = this.add.image(20, cont, "green").setOrigin(0, 0).setInteractive();
                    green.setScale(SQUARE_SCALE);
                    green.on("pointerdown", ()=>this.craftRecipe(recipe, false));
                    this.recipesContainer.add(green);
                }
                else {
                    var square = this.add.image(20, cont, "square").setOrigin(0, 0);
                    square.setScale(SQUARE_SCALE);
                    this.recipesContainer.add(square);
                }
                this.renderRecipe(recipe, cont);
                cont = cont + SQUARE_DISTANCE;
            }
        }
        this.renderInventory(cont);
    }

    renderRecipe(recipe, cont) {
        // se renderiza la imagen del objeto de la receta
        let object = this.add.image(25, cont + 5, recipe.object).setOrigin(0, 0);
        object.setScale(0.1);
        // se renderizan los objetos necesarios para la receta
        // nota: esto esta floperisimo pero genuinamente no se como hacerlo de otra manera pq con un array no me lee el dato no se por que
        let ingredient1 = this.add.image(125, cont + 5, recipe.ing1).setOrigin(0, 0);
        ingredient1.setScale(0.1);
        let num1 = this.add.text(195, cont + 75, recipe.quant1, { fontFamily: FONT, fontSize: "15px", color: "#ffffff" }).setOrigin(0.5, 0);
        let ingredient2 = this.add.image(225, cont + 5, recipe.ing2).setOrigin(0, 0);
        ingredient2.setScale(0.1);
        let num2 = this.add.text(295, cont + 75, recipe.quant2, { fontFamily: FONT, fontSize: "15px", color: "#ffffff" }).setOrigin(0.5, 0);
        this.recipesContainer.add([object, ingredient1, ingredient2, num1, num2]);
    }

    renderInventory(cont) {
        if (this.invContainer) this.invContainer.destroy();
        this.invContainer = this.inventory.renderCraft(this, 325, 25);
        this.maxScroll = Math.max(0, cont - VISIBLE_HEIGHT);
    }

    checkAvaibleCrafts() {
        console.log(Object.keys(RECIPES_LIST).length);
        for(let i = 0; i < Object.keys(RECIPES_LIST).length; i++) {
            const recipe = RECIPES_LIST.find(r => r.number === i);
            console.log(recipe);
            if(this.inventory.checkInventory(recipe.ing1) >= recipe.quant1 &&
               this.inventory.checkInventory(recipe.ing2) >= recipe.quant2) {
                recipe.craftable = true;
            }
            else {
                recipe.craftable = false;
            }
        }
    }

    renderCraftableRooms(buildSpace) {
        this.checkAvaibleRooms();

        let bg = this.add.image(0, 0, "roombg").setOrigin(0,0);
        bg.setDisplaySize(800, 600);

        let cont = 20;
        console.log(Object.keys(ROOMS_LIST).length);
        for(let i = 0; i < Object.keys(ROOMS_LIST).length; i++) {
            const room = ROOMS_LIST.find(r => r.number === i);
            console.log(room);
            if(room.unlocked  && room.activeLevel === 0) {
                // se renderiza el cuadrado de la receta
                if (room.craftable) {
                    var green = this.add.image(20, cont, "green").setOrigin(0, 0).setInteractive();
                    green.setScale(SQUARE_SCALE);
                    green.on("pointerdown", ()=>this.craftRecipe(room, true, buildSpace));
                    this.recipesContainer.add(green);
                }
                else {
                    var square = this.add.image(20, cont, "square").setOrigin(0, 0);
                    square.setScale(SQUARE_SCALE);
                    this.recipesContainer.add(square);
                }
                this.renderRecipe(room, cont);
                cont = cont + SQUARE_DISTANCE;
            }
        }
        this.renderInventory(cont);
    }

    checkAvaibleRooms() {
        for(let i = 0; i < Object.keys(ROOMS_LIST).length; i++) {
            const room = ROOMS_LIST.find(r => r.number === i);
            if(this.inventory.checkInventory(room.ing1) >= room.quant1 &&
               this.inventory.checkInventory(room.ing2) >= room.quant2) {
                room.craftable = true;
            }
            else {
                room.craftable = false;
            }
        }
    }

    renderCraftableCookingRecipes() {
        this.checkAvaibleCookingRecipes();

        let bg = this.add.image(0, 0, "cookingbg").setOrigin(0,0);
        bg.setDisplaySize(800, 600);

        let cont = 20;  // ESTO ESTA SIN CAMBIAR
        console.log(Object.keys(COOKING_LIST).length);
        for (let i = 0; i < Object.keys(COOKING_LIST).length; i++) {
            const recipe = COOKING_LIST.find(r => r.number === i);
            console.log(recipe);
            if(recipe.unlocked) {
                // se renderiza el cuadrado de la receta
                if (recipe.craftable) {
                    var green = this.add.image(20, cont, "green").setOrigin(0, 0).setInteractive();
                    green.setScale(SQUARE_SCALE);
                    green.on("pointerdown", ()=>this.craftRecipe(recipe, false));
                    this.recipesContainer.add(green);
                }
                else {
                    var square = this.add.image(20, cont, "square").setOrigin(0, 0);
                    square.setScale(SQUARE_SCALE);
                    this.recipesContainer.add(square);
                }

                this.renderRecipe(recipe, cont);
                cont = cont + SQUARE_DISTANCE;
            }
        }
        this.renderInventory(cont);
    }

    checkAvaibleCookingRecipes() {
        for(let i = 0; i < Object.keys(COOKING_LIST).length; i++) {
            const recipe = COOKING_LIST.find(r => r.number === i);
            if(this.inventory.checkInventory(recipe.ing1) >= recipe.quant1 &&
               this.inventory.checkInventory(recipe.ing2) >= recipe.quant2) {
                recipe.craftable = true;
            }
            else {
                recipe.craftable = false;
            }
        }
    }

    upgradeRoom(roomId, currentRoom) {
        let bg = this.add.image(0, 0, "lvlupbg").setOrigin(0,0);
        bg.setDisplaySize(800, 600);
        console.log(roomId);
        var ing1; var ing2; var quant1; var quant2;
        const room = ROOMS_LIST.find(r => r.object === roomId);
        if (!room || room.activeLevel >= 3) {
            this.closeUI();
            return;
        }
        if (room.activeLevel === 1) {
            ing1 = room.ing1lvl2;
            ing2 = room.ing2lvl2;
            quant1 = room.quant1lvl2;
            quant2 = room.quant2lvl2; 
        }
        else if (room.activeLevel === 2) {
            ing1 = room.ing1lvl3;
            ing2 = room.ing2lvl3;
            quant1 = room.quant1lvl3;
            quant2 = room.quant2lvl3;  
        }

        if (this.inventory.checkInventory(ing1) >= quant1 &&
               this.inventory.checkInventory(ing2) >= quant2) {
                var green = this.add.image(20, 20, "green").setOrigin(0, 0).setInteractive();
                green.setScale(SQUARE_SCALE);
                green.on("pointerdown", ()=>this.lvlUpRoom(room, currentRoom));
                this.recipesContainer.add(green);
            }
            else {
                var square = this.add.image(20, 20, "square").setOrigin(0, 0);
                square.setScale(SQUARE_SCALE);
                this.recipesContainer.add(square);
            } 

        let object = this.add.image(25, 25, room.object).setOrigin(0, 0);
        object.setScale(0.1);
        let ingredient1 = this.add.image(125, 25, ing1).setOrigin(0, 0);
        ingredient1.setScale(0.1);
        let ingredient2 = this.add.image(225, 25, ing2).setOrigin(0, 0);
        ingredient2.setScale(0.1);

        this.recipesContainer.add([object, ingredient1, ingredient2]);

        if (this.invContainer) this.invContainer.destroy();
        this.invContainer = this.inventory.renderCraft(this, 325, 25);

        this.maxScroll = Math.max(0, 20 - VISIBLE_HEIGHT);
    }

    craftRecipe(recipe, isRoom, buildSpace) {
        if (!isRoom) {
            //Se calcula si se liberará algún slot al gastar los ingredientes
            const freeSlot1 = this.inventory.checkInventory(recipe.ing1) === recipe.quant1;
            const freeSlot2 = this.inventory.checkInventory(recipe.ing2) === recipe.quant2;
            const hasSpace = this.inventory.hasSpaceFor(recipe.object) || freeSlot1 || freeSlot2;
            if (!hasSpace) {
                this.showFullInventoryMessage();
                console.log("Inventario lleno, no se puede craftear");
                return; //Salimos sin gastar materiales 
            }
        }

        if (recipe.craftable) {
            for(let i = 0; i < recipe.quant1; i++) {
                this.inventory.removeItem(recipe.ing1);
                console.log(recipe.ing1 + "removed");
            }
            for(let i = 0; i < recipe.quant2; i++) {
                this.inventory.removeItem(recipe.ing2);
                console.log(recipe.ing2 + "removed");
            }
            if (isRoom) {
                this.sound.play('buildingRoom', { volume: 0.5 });
                buildSpace.delete(recipe.object);
                this.closeUI();
            }
            else {
                this.inventory.addItemToInventory(recipe.object)
                this.renderCraftableRecipes();
            }
        }    
    }

    lvlUpRoom(room, currentRoom) {
        room.activeLevel++;
        let quant1, quant2;
        if (room.activeLevel === 2) {
            quant1 = room.quant1lvl2;
            quant2 = room.quant2lvl2;
        }
        else if (room.activeLevel === 3) {
            quant1 = room.quant1lvl3;
            quant2 = room.quant2lvl3;
        }
        
        for(let i = 0; i < quant1; i++) {
            this.inventory.removeItem(room["ing1lvl" + room.activeLevel]);
        }
        for(let i = 0; i < quant2; i++) {
            this.inventory.removeItem(room["ing2lvl" + room.activeLevel]);
        }
        currentRoom.changeTexture(room.object + "lvl" + room.activeLevel);
        
        this.sound.play('buildingRoom', { volume: 0.5 });
        this.closeUI();
        if (ROOMS_LIST.every(r => r.activeLevel >= 3)) {
            console.log("Todas las salas han alcanzado el nivel máximo");
            this.scene.pause();
            this.scene.launch('end');
        }

    }

    closeUI() {
        this.scene.resume("main");
        this.scene.stop();
    }

    showFullInventoryMessage() {
        if (this.fullInvText) {
            this.fullInvText.destroy();
        }

        this.fullInvText = this.add.text(this.cameras.main.centerX, 80, "Inventory is full", {
            fontFamily: FONT,
            fontSize: "24px",
            color: "#ffffff",
            stroke: "#000000",
            strokeThickness: 4
        }).setOrigin(0.5).setDepth(100000);

        this.tweens.add({
            targets: this.fullInvText,
            y: 60,
            alpha: 0,
            delay: 1000,
            duration: 800,
            onComplete: () => {
                if (this.fullInvText) {
                    this.fullInvText.destroy();
                    this.fullInvText = null;
                }
            }
        });
    }
}