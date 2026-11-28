import RECIPES_LIST from "../objectsAndInventory/recipes.js";
import ROOMS_LIST from "../building/rooms.js";
import COOKING_LIST from "../objectsAndInventory/cooking.js";

export default class Animation extends Phaser.Scene {

    constructor() {
        super ({key: "CraftUI"}); // nombre de la escena
    }

    // create - método de las escenas que se llama una vez la escena está instanciada
    create (data) {
        this.input.mouse.disableContextMenu();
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
            this.upgradeRoom(data.roomId);
        }
    }

    update() {
        if (Phaser.Input.Keyboard.JustDown(this.close)) this.closeUI();
    }

    renderCraftableRecipes() {
        this.checkAvaibleCrafts();

        let bg = this.add.image(0, 0, "craftbg").setOrigin(0,0);
        bg.setScale(1);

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
                    green.setScale(0.4);
                    green.on("pointerdown", ()=>this.craftRecipe(recipe, false));
                    this.recipesContainer.add(green);
                }
                else {
                    var square = this.add.image(20, cont, "square").setOrigin(0, 0);
                    square.setScale(0.4);
                    this.recipesContainer.add(square);
                }


                // se renderiza la imagen del objeto de la receta
                let object = this.add.image(25, cont + 5, recipe.object).setOrigin(0, 0);
                object.setScale(0.1);

                // se renderizan los objetos necesarios para la receta
                // nota: esto esta floperisimo pero genuinamente no se como hacerlo de otra manera pq con un array no me lee el dato no se por que
                console.log(recipe.numIngredients);
                console.log(recipe.ing1);
                let ingredient1 = this.add.image(125, cont + 5, recipe.ing1).setOrigin(0, 0);
                ingredient1.setScale(0.1);
                console.log(recipe.ing2);
                let ingredient2 = this.add.image(225, cont + 5, recipe.ing2).setOrigin(0, 0);
                ingredient2.setScale(0.1);
                // if(recipe.numIngredients > 2) {
                //     let ingredient3 = this.add.image(325, cont + 5, recipe.ing3).setOrigin(0, 0);
                //     ingredient3.setScale(0.1);
                // }

                this.recipesContainer.add([object, ingredient1, ingredient2]);
                cont = cont + 170;
            }
        }
        if (this.invContainer) this.invContainer.destroy();
        this.invContainer = this.inventory.renderCraft(this, 325, 25);
        
        const visibleHeight = 570;
        this.maxScroll = Math.max(0, cont - visibleHeight);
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
        bg.setScale(1.2);

        let cont = 20;
        console.log(Object.keys(ROOMS_LIST).length);
        for(let i = 0; i < Object.keys(ROOMS_LIST).length; i++) {
            const room = ROOMS_LIST.find(r => r.number === i);
            console.log(room);
            if(room.unlocked) {
                // se renderiza el cuadrado de la receta
                if (room.craftable) {
                    var green = this.add.image(20, cont, "green").setOrigin(0, 0).setInteractive();
                    green.setScale(0.4);
                    green.on("pointerdown", ()=>this.craftRecipe(room, true, buildSpace));
                    this.recipesContainer.add(green);
                }
                else {
                    var square = this.add.image(20, cont, "square").setOrigin(0, 0);
                    square.setScale(0.4);
                    this.recipesContainer.add(square);
                }


                // se renderiza la imagen del objeto de la receta
                let object = this.add.image(25, cont + 5, room.room).setOrigin(0, 0);
                object.setScale(0.1);

                // se renderizan los objetos necesarios para la receta
                // nota: esto esta floperisimo pero genuinamente no se como hacerlo de otra manera pq con un array no me lee el dato no se por que
                console.log(room.numIngredients);
                console.log(room.ing1);
                let ingredient1 = this.add.image(125, cont + 5, room.ing1).setOrigin(0, 0);
                ingredient1.setScale(0.1);
                console.log(room.ing2);
                let ingredient2 = this.add.image(225, cont + 5, room.ing2).setOrigin(0, 0);
                ingredient2.setScale(0.1);
                // if(room.numIngredients > 2) {
                //     let ingredient3 = this.add.image(325, cont + 5, room.ing3).setOrigin(0, 0);
                //     ingredient3.setScale(0.1);
                // }

                this.recipesContainer.add([object, ingredient1, ingredient2]);
                cont = cont + 170;
            }
        }
        if (this.invContainer) this.invContainer.destroy();
        this.invContainer = this.inventory.renderCraft(this, 325, 25);

        const visibleHeight = 570;
        this.maxScroll = Math.max(0, cont - visibleHeight);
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
        bg.setScale(1.2);

        let cont = 20;  // ESTO ESTA SIN CAMBIAR
        console.log(Object.keys(COOKING_LIST).length);
        for(let i = 0; i < Object.keys(COOKING_LIST).length; i++) {
            const recipe = COOKING_LIST.find(r => r.number === i);
            console.log(recipe);
            if(recipe.unlocked) {
                // se renderiza el cuadrado de la receta
                if (recipe.craftable) {
                    var green = this.add.image(20, cont, "green").setOrigin(0, 0).setInteractive();
                    green.setScale(0.4);
                    green.on("pointerdown", ()=>this.craftRecipe(recipe, false));
                    this.recipesContainer.add(green);
                }
                else {
                    var square = this.add.image(20, cont, "square").setOrigin(0, 0);
                    square.setScale(0.4);
                    this.recipesContainer.add(square);
                }

                // se renderiza la imagen del objeto de la receta
                let object = this.add.image(25, cont + 5, recipe.object).setOrigin(0, 0);
                object.setScale(0.1);

                // se renderizan los objetos necesarios para la receta
                // nota: esto esta floperisimo pero genuinamente no se como hacerlo de otra manera pq con un array no me lee el dato no se por que
                console.log(recipe.numIngredients);
                console.log(recipe.ing1);
                let ingredient1 = this.add.image(125, cont + 5, recipe.ing1).setOrigin(0, 0);
                ingredient1.setScale(0.1);
                console.log(recipe.ing2);
                let ingredient2 = this.add.image(225, cont + 5, recipe.ing2).setOrigin(0, 0);
                ingredient2.setScale(0.1);
                // if(recipe.numIngredients > 2) {
                //     let ingredient3 = this.add.image(325, cont + 5, recipe.ing3).setOrigin(0, 0);
                //     ingredient3.setScale(0.1);
                // }

                this.recipesContainer.add([object, ingredient1, ingredient2]);
                cont = cont + 170;
            }
        }
        if (this.invContainer) this.invContainer.destroy();
        this.invContainer = this.inventory.renderCraft(this, 325, 25);

        const visibleHeight = 570;
        this.maxScroll = Math.max(0, cont - visibleHeight);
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

    upgradeRoom(roomId) {
        let bg = this.add.image(0, 0, "lvlupbg").setOrigin(0,0);
        bg.setScale(1.2);
        console.log(roomId);
        const room = ROOMS_LIST.find(r => r.room === roomId);
        if (room.activeLevel === 1) {
            if(this.inventory.checkInventory(room.ing1) >= room.quant1lvl2 &&
               this.inventory.checkInventory(room.ing2) >= room.quant2lvl2) {
                var green = this.add.image(20, 20, "green").setOrigin(0, 0).setInteractive();
                green.setScale(0.4);
                green.on("pointerdown", ()=>this.lvlUpRoom(room));
                this.recipesContainer.add(green);
            }
            else {
                var square = this.add.image(20, 20, "square").setOrigin(0, 0);
                square.setScale(0.4);
                this.recipesContainer.add(square);
            }   
        }
        else if (room.activeLevel === 2) {
            if(this.inventory.checkInventory(room.ing1) >= room.quant1lvl3 &&
               this.inventory.checkInventory(room.ing2) >= room.quant2lvl3) {
                var green = this.add.image(20, 20, "green").setOrigin(0, 0).setInteractive();
                green.setScale(0.4);
                green.on("pointerdown", ()=>this.lvlUpRoom(room));
                this.recipesContainer.add(green);
            }
            else {
                var square = this.add.image(20, 20, "square").setOrigin(0, 0);
                square.setScale(0.4);
                this.recipesContainer.add(square);
            }   
        }

        let object = this.add.image(25, 25, room.room).setOrigin(0, 0);
        object.setScale(0.1);
        let ingredient1 = this.add.image(125, 25, room.ing1).setOrigin(0, 0);
        ingredient1.setScale(0.1);
        let ingredient2 = this.add.image(225, 25, room.ing2).setOrigin(0, 0);
        ingredient2.setScale(0.1);

        this.recipesContainer.add([object, ingredient1, ingredient2]);

        if (this.invContainer) this.invContainer.destroy();
        this.invContainer = this.inventory.renderCraft(this, 325, 25);

        const visibleHeight = 570;
        this.maxScroll = Math.max(0, 20 - visibleHeight);
    }

    craftRecipe(recipe, isRoom, buildSpace) {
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
                buildSpace.delete(recipe.room);
                this.closeUI();
            }
            else {
                this.inventory.addItemToInventory(recipe.object)
                this.renderCraftableRecipes();
            }
        }    
    }

    lvlUpRoom(room) {
        let cost1 = 0;
        let cost2 = 0;

        // Determinamos cuánto cuesta la mejora según el nivel actual de la sala
        if (room.activeLevel === 1) {
            cost1 = room.quant1lvl2;
            cost2 = room.quant2lvl2;
        } else if (room.activeLevel === 2) {
            cost1 = room.quant1lvl3;
            cost2 = room.quant2lvl3;
        }

        // Restamos los materiales del inventario
        for (let i = 0; i < cost1; i++) {
            this.inventory.removeItem(room.ing1);
        }
        for (let i = 0; i < cost2; i++) {
            this.inventory.removeItem(room.ing2);
        }
        room.activeLevel++;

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
}