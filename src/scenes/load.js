export default class Load extends Phaser.Scene {
    constructor() {
        super({key: "loadingScene"});
    }

    preload() {
        this.load.font("pixelFont", "./assets/fonts/pixelFont-7-8x14-sproutLands.ttf"); // cargamos la font 1o para q se cambie en los textos

        var progressBar = this.add.graphics();
        var progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(240, 270, 320, 50);
            
        var width = this.cameras.main.width;
        var height = this.cameras.main.height;
        var loadingText = this.make.text({
            x: width / 2,
            y: height / 2 - 50,
            text: 'Loading...',
            style: {
                font: '18px pixelFont',
                fill: '#ffffff'
            }
        });
        loadingText.setOrigin(0.5, 0.5);
        loadingText.setVisible(false);
            
         var percentText = this.make.text({
            x: width / 2,
            y: height / 2 - 5,
            text: '0%',
            style: {
                font: '18px pixelFont',
                fill: '#ffffff'
            }
        });
        percentText.setOrigin(0.5, 0.5);
        percentText.setVisible(false);

        var assetText = this.make.text({
            x: width / 2,
            y: height / 2 + 50,
            text: '',
            style: {
                font: '18px pixelFont',
                fill: '#ffffff'
            }
        });
        assetText.setOrigin(0.5, 0.5);
        assetText.setVisible(false);
    
        // esto hace q cuando termine de cargarse la font, haga un update al estilo de los textos para q se ponga bien (pq x alguna razon el texto de loading no se cambia bien la font aunque la cargue primero)
        this.load.once('filecomplete-font-pixelFont', () => {
            [loadingText, percentText, assetText].forEach(t => t.style.update(true));
            // volvemos a hacer los textos visibles cargados con la nueva font
            loadingText.setVisible(true);
            percentText.setVisible(true);
            assetText.setVisible(true);

        });

        this.load.on('progress', function (value) {
            percentText.setText(parseInt(value * 100) + '%');
            progressBar.clear();
            progressBar.fillStyle(0xffffff, 1);
            progressBar.fillRect(250, 280, 300 * value, 30);
        });
            
        this.load.on('fileprogress', function (file) {
            assetText.setText('Loading asset: ' + file.key);
        });
        

        // TODAS LAS IMAGENES A CARGAR
        // backgrounds
        this.load.image("bg", "./assets/images/sprites/UI/backgrounds/meimei.jpg");
        this.load.image("creditsbg", "./assets/images/sprites/UI/backgrounds/creditsBg.jpg");
        this.load.image("craftbg", "./assets/images/sprites/UI/backgrounds/meowl.jpg");
        this.load.image("roombg", "./assets/images/sprites/UI/backgrounds/neko.jpg");
        this.load.image("cookingbg", "./assets/images/sprites/UI/backgrounds/kawaii_cooking.png");
        this.load.image("lvlupbg", "./assets/images/sprites/UI/backgrounds/mefr.jpg");
        this.load.image("storageRoomBg", "./assets/images/sprites/UI/backgrounds/owo.jpg");
        this.load.image("armoryCraftBg", "./assets/images/sprites/UI/backgrounds/helplmao.jpg");

        // interfaz
        this.load.image("button", "./assets/images/placeholders/button.png");
        this.load.image("resumeButton", "./assets/images/placeholders/resumeButton.jpg");
        this.load.image("exitButton", "./assets/images/placeholders/buttonExit.jpg");
        this.load.image("controlsButton", "./assets/images/placeholders/controlsButton.jpg");
        this.load.image("dayWheel", "./assets/images/sprites/UI/wheel.png");
        this.load.image("arrow", "./assets/images/sprites/UI/arrow.png");
        this.load.image("deathStone", "./assets/images/sprites/map_objects/deathStone.png");
        this.load.image("bgPause", "./assets/images/placeholders/bg.jpg");
        this.load.image("bgStat", "./assets/images/sprites/UI/bg.png");
        this.load.image("buttonPause", "./assets/images/placeholders/button.jpg");

        // elementos del juego
        this.load.image("craft", "./assets/images/sprites/map_objects/craft.png");
        this.load.image("room_template", "./assets/images/sprites/UI/craft.png");
        this.load.spritesheet("chests", "./assets/images/sprites/map_objects/chests.png" , { frameWidth: 32, frameHeight: 32 });
        this.load.image("mercadona", "./assets/images/sprites/map_objects/mercadona.png")
        this.load.image("storageChest", "./assets/images/sprites/map_objects/storage_chest.png");
        this.load.image("bath", "./assets/images/sprites/map_objects/bath.png");
        this.load.image("bath_full", "./assets/images/sprites/map_objects/bath_full.png");
        this.load.image("bed", "./assets/images/sprites/map_objects/bed.png");
        this.load.image("anvil", "./assets/images/sprites/materials/anvil.png");
        this.load.spritesheet("cofre",  "assets/images/sprites/map_objects/cofreSprite.png" , { frameWidth: 64, frameHeight: 64 });
        this.load.image("grill", "./assets/images/sprites/map_objects/grill.png");
        this.load.image("box", "./assets/images/sprites/map_objects/box.png");
        this.load.image("pan", "./assets/images/sprites/map_objects/pan.png");

        // interfaz de crafting (tanto objetos como salas) 
        this.load.image("square", "./assets/images/sprites/UI/craftUI/square.png");
        this.load.image("green", "./assets/images/sprites/UI/craftUI/green.png");
        this.load.image("kitchencraft", "./assets/images/sprites/map_objects/kitchencraft.png");
        this.load.image("bedroomcraft", "./assets/images/sprites/map_objects/bedroomcraft.png");
        this.load.image("workshopcraft", "./assets/images/sprites/map_objects/workshopcraft.png");
        this.load.image("bathroomcraft", "./assets/images/sprites/map_objects/bathroomcraft.png");
        this.load.image("storage_roomcraft", "./assets/images/sprites/map_objects/storage_roomcraft.png");
        this.load.image("armorycraft", "./assets/images/sprites/map_objects/armorycraft.png");

        // objetos
        this.load.image("coal", "./assets/images/sprites/materials/coal.png");
        this.load.image("wood", "./assets/images/sprites/materials/wood.png");
        this.load.image("metal", "./assets/images/sprites/materials/metal.png");
        this.load.image("iron", "./assets/images/sprites/materials/iron.png");
        this.load.image("stone", "./assets/images/sprites/materials/stone.png");
        this.load.image("seeds", "./assets/images/sprites/materials/seeds.png");
        this.load.image("straw", "./assets/images/sprites/materials/hay.png");
        this.load.image("ice", "./assets/images/sprites/materials/ice.png");
        this.load.image("animal_skin", "./assets/images/sprites/materials/skin.png");
        this.load.image("fang", "./assets/images/sprites/materials/fang.png");
        this.load.image("meat", "./assets/images/sprites/food/meat.png");
        this.load.image("brick", "./assets/images/sprites/materials/brick.png");
        this.load.image("clay", "./assets/images/sprites/materials/clay.png");
        this.load.image("cotton", "./assets/images/sprites/materials/cotton.png");
        this.load.image("fabric", "./assets/images/sprites/materials/cloth.png");
        this.load.image("tree", "./assets/images/placeholders/tree.png");
        this.load.image("tick", "./assets/images/sprites/tick.png");
        this.load.image("auraOrb", "./assets/images/sprites/auraOrb.gif");
        this.load.image("ceramic", "./assets/images/sprites/materials/ceramic.png");
        this.load.image("pillow", "./assets/images/sprites/materials/pillow.png");

        // herramientas
        this.load.image("stone_sword", "./assets/images/sprites/tools/stone_sword.png");
        this.load.image("metal_sword", "./assets/images/sprites/tools/metal_sword.png");
        this.load.image("iron_sword", "./assets/images/sprites/tools/iron_sword.png");
        this.load.image("ghost_sword", "./assets/images/sprites/tools/ghost_sword.png");
        this.load.image("torch", "./assets/images/sprites/tools/torch.png");
        this.load.image("stone_pick", "./assets/images/sprites/tools/stone_pickaxe.png");
        this.load.image("iron_pick", "./assets/images/sprites/tools/iron_pickaxe.png");
        this.load.image("stone_axe", "./assets/images/sprites/tools/stone_axe.png");
        this.load.image("iron_axe", "./assets/images/sprites/tools/iron_axe.png");
        this.load.image("stone_shovel", "./assets/images/sprites/tools/stone_shovel.png");
        this.load.image("iron_shovel", "./assets/images/sprites/tools/iron_shovel.png");
        this.load.image("iron_armor", "./assets/images/sprites/tools/iron_armor.png");
        this.load.image("bucket", "./assets/images/sprites/tools/bucket.png");
        this.load.image("water_bucket", "./assets/images/sprites/tools/waterBucket.png");
        this.load.image("ice_armor", "./assets/images/sprites/tools/ice_armor.png");
        this.load.image("metal_armor", "./assets/images/sprites/tools/metal_armor.png");
        this.load.image("iron_armor", "./assets/images/sprites/tools/iron_armor.png");
        this.load.image("cockroach_armor", "./assets/images/sprites/tools/cockroach_armor.png");


        // ingredientes (comida)
        this.load.image("apple", "./assets/images/sprites/food/apple.png");
        this.load.image("cereal", "./assets/images/sprites/food/cereal.png");
        this.load.image("pineapple", "./assets/images/sprites/food/pineapple.png");
        this.load.image("candy", "./assets/images/sprites/food/candy.png");
        this.load.image("pepper", "./assets/images/sprites/food/pepper.png");
        this.load.image("bread", "./assets/images/sprites/food/bread.png");

        // platos (comida)
        this.load.image("caramelized_apple", "./assets/images/sprites/food/caramelized_apple.png");
        this.load.image("bistec", "./assets/images/sprites/food/bistec.png");
        this.load.image("bread", "./assets/images/sprites/food/bread.png");
        this.load.image("energy_bar", "./assets/images/sprites/food/energy_bar.png");
        this.load.image("escalope", "./assets/images/sprites/food/escalope.png");
        this.load.image("macedonia", "./assets/images/sprites/food/macedonia.png");
        this.load.image("pineapple_juice", "./assets/images/sprites/food/pineappleJuice.png");
        this.load.image("sandwich", "./assets/images/sprites/food/sandwich.png");
        this.load.image("vegan_sandwich", "./assets/images/sprites/food/vegan_sandwich.png");
        this.load.image("whole_wheat_bread", "./assets/images/sprites/food/whole_wheat_bread.png");


        // habitaciones
        this.load.image("kitchen", "./assets/images/sprites/map_objects/kitchen.png");
        this.load.image("kitchenlvl2", "./assets/images/sprites/map_objects/kitchenlvl2.png");
        this.load.image("kitchenlvl3", "./assets/images/sprites/map_objects/kitchenlvl3.png");
        this.load.image("bedroom", "./assets/images/sprites/map_objects/bedroom.png");
        this.load.image("bedroomlvl2", "./assets/images/sprites/map_objects/bedroomlvl2.png");
        this.load.image("bedroomlvl3", "./assets/images/sprites/map_objects/bedroomlvl3.png");
        this.load.image("workshop", "./assets/images/sprites/map_objects/workshop.png");
        this.load.image("workshoplvl2", "./assets/images/sprites/map_objects/workshoplvl2.png");
        this.load.image("workshoplvl3", "./assets/images/sprites/map_objects/workshoplvl3.png");
        this.load.image("bathroom", "./assets/images/sprites/map_objects/bathroom.png");
        this.load.image("bathroomlvl2", "./assets/images/sprites/map_objects/bathroomlvl2.png");
        this.load.image("bathroomlvl3", "./assets/images/sprites/map_objects/bathroomlvl3.png");
        this.load.image("storage_room", "./assets/images/sprites/map_objects/storage_room.png");
        this.load.image("storage_roomlvl2", "./assets/images/sprites/map_objects/storage_roomlvl2.png");
        this.load.image("storage_roomlvl3", "./assets/images/sprites/map_objects/storage_roomlvl3.png");
        this.load.image("armory", "./assets/images/sprites/map_objects/armory.png");
        this.load.image("armorylvl2", "./assets/images/sprites/map_objects/armorylvl2.png");
        this.load.image("armorylvl3", "./assets/images/sprites/map_objects/armorylvl3.png");

        //UI
        this.load.image("life", "./assets/images/sprites/UI/life.png");
        this.load.image("stamina", "./assets/images/sprites/UI/stamina.png");
        this.load.image("hunger", "./assets/images/sprites/UI/hunger.png");
        this.load.image("hygiene", "./assets/images/sprites/UI/hygiene.png");
        this.load.image("sleep", "./assets/images/sprites/UI/sleep.png");
        this.load.image("fullscreen", "./assets/images/sprites/UI/fullScreen.png");
        this.load.image("sliderBt", "./assets/images/sprites/UI/sliderButton.png");

        // elementos de UI
        this.load.spritesheet("mSquare", "./assets/images/sprites/UI/mercadonaSquares.png", {
            frameWidth: 48,
            frameHeight: 48
        });


        this.load.spritesheet("menuButton", "./assets/images/sprites/UI/playButton.png", { 
            frameWidth: 96, 
            frameHeight: 32 
        });


        this.load.spritesheet("menuBg", "./assets/images/sprites/UI/menuUIbg.png", { 
            frameWidth: 128, 
            frameHeight: 144 
        });

        this.load.spritesheet("menuSlider", "./assets/images/sprites/UI/sliderBoxes.png", { 
            frameWidth: 48, 
            frameHeight: 16 
        });

        // personajes y enemigos
        this.load.image("enemy", "./assets/images/placeholders/enemigo.png");


        this.load.spritesheet("dogAttack","./assets/images/sprites/characters/dogAttack.png",{
            frameWidth:288,
            frameHeight:288
        });

        this.load.spritesheet("dog","./assets/images/sprites/characters/perro.png",{
            frameWidth:192,
            frameHeight:192
        });

        this.load.spritesheet("ghost","./assets/images/sprites/characters/fantasma.png",{
            frameWidth:224,
            frameHeight:224
        });


        this.load.spritesheet("ghostAttack","./assets/images/sprites/characters/ghostAttack.png",{
            frameWidth:336,
            frameHeight:336
        });

        this.load.spritesheet("psyS","./assets/images/sprites/characters/catSprite.png",{ 
            frameWidth:192,
            frameHeight:192
        });

        this.load.spritesheet("cockroach","./assets/images/sprites/characters/cockcroach.png",{ 
            frameWidth:216,
            frameHeight:216
        });

        // cargar fonts
        //this.load.font("pixelFont", "./assets/fonts/pixelFont-7-8x14-sproutLands.ttf");

        //Cargar json
        this.load.json("infoItems", "./src/objectsAndInventory/infoItems.json");
        this.load.json("infoChest", "./src/mapObjects/infoChest.json");
        this.load.json("infoProducts", "./src/mapObjects/infoProducts.json");
        this.load.json("enemyDrops", "./src/enemy/enemyDrops.json");

        //Cargar música
        this.load.audio("bgMusic", "./assets/sounds/music/animalCrossingBgMusic.mp3");
        this.load.audio("menuMusic", "./assets/sounds/music/menuMusic.mp3");
        this.load.audio("sleepSound", "./assets/sounds/soundEffects/sleepUp.mp3");
        this.load.audio("eatSound", "./assets/sounds/soundEffects/eat.mp3");
        this.load.audio("hygieneSound", "./assets/sounds/soundEffects/hygieneUp.mp3");
        this.load.audio("pickItem", "./assets/sounds/soundEffects/minecraft_item_pickup.mp3");
        this.load.audio("playerAttackSound", "./assets/sounds/soundEffects/playerAttack.mp3");
        this.load.audio("playerWalkSound", "./assets/sounds/soundEffects/walk.mp3");
        this.load.audio("toolBreak", "./assets/sounds/soundEffects/toolBreak.mp3");
        this.load.audio("equipTool", "./assets/sounds/soundEffects/equipItem.mp3");
        this.load.audio("hurtPsy", "./assets/sounds/soundEffects/hurtPsy.mp3");
        this.load.audio("enemyDeath", "./assets/sounds/soundEffects/enemyDeath.mp3");
        this.load.audio("buildingRoom", "./assets/sounds/soundEffects/buildingRoom.mp3");
        this.load.audio("enemyChase", "./assets/sounds/soundEffects/enemy.mp3");
        this.load.audio("openChest", "./assets/sounds/soundEffects/openChest.mp3");
        this.load.audio("closeChest", "./assets/sounds/soundEffects/closeChest.mp3");
        this.load.audio("levelUp", "./assets/sounds/soundEffects/levelUp.mp3");
        this.load.audio("axeHit", "./assets/sounds/soundEffects/axeHit.mp3");
        this.load.audio("shovelHit", "./assets/sounds/soundEffects/shovelHit.mp3");
        this.load.audio("pickHit", "./assets/sounds/soundEffects/pickHit.mp3");

        this.load.on('complete', () => {
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
            percentText.destroy();
            assetText.destroy();

            this.scene.start("start");
        }); 


       // Ciudad mapa
        this.load.image("bgYellow", "assets/mapa/tilesets/Background_Bleak-Yellow_TileSet.png");
        this.load.image("bgGreen", "assets/mapa/tilesets/Background_Green_TileSet.png");
        this.load.image("bgDark", "assets/mapa/tilesets/Background_Dark-Green_TileSet.png");
        this.load.image("brick", "./assets/images/sprites/materials/brick.png");
        this.load.image("brickWall", "assets/mapa/tilesets/Brick-Wall_TileSet.png");      
        this.load.image("garbage",  "assets/mapa/tilesets/Garbage_TileSet.png");
        this.load.image("grassTop", "assets/mapa/tilesets/Grass_On-Top_TileSet.png");
        this.load.image("gutter", "assets/mapa/tilesets/Gutter-And-Downspout.png");
        this.load.image("fence", "assets/mapa/tilesets/Iron-Fence_TileSet.png");
        this.load.image("roof","assets/mapa/tilesets/Roof_TileSet.png");
        this.load.image("bgSnow", "assets/mapa/tilesets/Background_Snow_TileSet.png");
        this.load.image("snowTop",  "assets/mapa/tilesets/Snow_On-Top_TileSet.png");
        this.load.image("fence", "assets/mapa/tilesets/Iron-Fence_TileSet.png");
        this.load.image("agua", "assets/mapa/tilesets/Water_TileSet.png");
        this.load.spritesheet('cascada', 'assets/mapa/tilesets/Cascada.png', { frameWidth: 256, frameHeight: 160 });        
        this.load.image("montana", "assets/mapa/tilesets/Montana.png");
        this.load.image("VenomTile", "assets/mapa/tilesets/Veneno_TileSet.png");
        this.load.image("MutedTile", "assets/mapa/tilesets/Background_Muted_TileSet.png");
        this.load.spritesheet('burbuja', 'assets/mapa/tilesets/burbuja.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet("objetos", "assets/mapa/tilesets/Objetos_Ciudad.png" , { frameWidth: 192, frameHeight: 116 });
        this.load.spritesheet('Venom', 'assets/mapa/tilesets/Objetos_Veneno.png', { frameWidth: 64, frameHeight: 64 });
        this.load.tilemapTiledJSON('ciudad', 'assets/mapa/ciudad_destruida.json');    
        this.load.image("stoneBlock", "./assets/mapa/tilesets/stoneBlock.png");
        this.load.image("clayBlock", "./assets/mapa/tilesets/clayBlock.png");  
        this.load.image("cottonFlower", "./assets/mapa/tilesets/cottonFlower.png");
        this.load.image("hayBlock", "./assets/mapa/tilesets/hayBlock.png");  
        this.load.image("ironBlock", "./assets/mapa/tilesets/ironBlock.png");
        this.load.image("iceBlock", "./assets/mapa/tilesets/iceBlock.png");
    }

    create() {
        //anim cucaracha
        this.anims.create({
            key:'roachRight', 
            frames:this.anims.generateFrameNumbers('cockroach',{start:0, end:3}),
            frameRate:10, 
            repeat:-1 
        });
        this.anims.create({
            key:'roachDown',
            frames:this.anims.generateFrameNumbers('cockroach',{start:8, end:11}),
            frameRate:10,
            repeat:-1 
        });
        this.anims.create({
            key:'roachLeft',
            frames:this.anims.generateFrameNumbers('cockroach',{start:16,end:19}), 
            frameRate:10,
            repeat:-1
        });
        this.anims.create({
            key:'roachUp',    frames:this.anims.generateFrameNumbers('cockroach',{start:24,end:27}), 
            frameRate:10,
            repeat:-1 
        });


        //cucaracha ataque
        this.anims.create({
            key:'roachARight',
            frames:this.anims.generateFrameNumbers('cockroach',{start:4, end:7}),
            frameRate:10,
            repeat:0 
        });
        this.anims.create({
            key:'roachADown',
            frames:this.anims.generateFrameNumbers('cockroach',{start:12,end:15}), 
            frameRate:10,
            repeat:0 
        });
        this.anims.create({
            key:'roachALeft',
            frames:this.anims.generateFrameNumbers('cockroach',{start:20,end:23}),
            frameRate:10,
            repeat:0 
        });
        this.anims.create({
            key:'roachAUp',
            frames:this.anims.generateFrameNumbers('cockroach',{start:28,end:31}),
            frameRate:10,
            repeat:0 
        });


        //anim perro
        this.anims.create({
            key:'dogLeft',
            frames:this.anims.generateFrameNumbers('dog',{start:0,end:4}),
            frameRate:7,
            repeat:-1
        })
        this.anims.create({
            key: 'dogRight',
            frames: this.anims.generateFrameNumbers('dog', { start: 5, end: 9 }),
            frameRate: 7,
            repeat: -1
        });
        this.anims.create({
            key:'dogDown',
            frames:this.anims.generateFrameNumbers('dog',{start:10,end:13}),
            frameRate:6,
            repeat:-1
        })

        this.anims.create({
            key:'dogUp',
            frames:this.anims.generateFrameNumbers('dog',{start:15,end:18}),
            frameRate:6,
            repeat:-1
        })

        //anim ataque perro
        this.anims.create({
            key:'dogALeft',
            frames:this.anims.generateFrameNumbers('dogAttack',{start:0, end:5}),
            frameRate:10,
            repeat:0 
        });
        this.anims.create({
            key:'dogARight',
            frames:this.anims.generateFrameNumbers('dogAttack',{start:6, end:11}),
            frameRate:10,
            repeat:0 
        });
        this.anims.create({
            key:'dogADown',
            frames:this.anims.generateFrameNumbers('dogAttack',{start:12, end:17}),
            frameRate:10,
            repeat:0 
        });
        this.anims.create({
            key:'dogAUp',
            frames:this.anims.generateFrameNumbers('dogAttack',{start:18, end:23}),
            frameRate:10,
            repeat:0 
        });

        //anim fantasma
        this.anims.create({
            key:'ghostDown',
            frames:this.anims.generateFrameNumbers('ghost',{start:0,end:2}),
            frameRate:6,
            repeat:-1
        })
        this.anims.create({
            key:'ghostUp',
            frames:this.anims.generateFrameNumbers('ghost',{start:3,end:5}),
            frameRate:6,
            repeat:-1
        })
        this.anims.create({
            key: 'ghostRight',
            frames: this.anims.generateFrameNumbers('ghost', { start:6, end: 8 }),
            frameRate: 7,
            repeat: -1
        });

        this.anims.create({
            key:'ghostLeft',
            frames:this.anims.generateFrameNumbers('ghost',{start:9,end:11}),
            frameRate:7,
            repeat:-1
        })

        //anim fantasma ataque
        this.anims.create({
            key:'ghostADown',
            frames:this.anims.generateFrameNumbers('ghostAttack',{start:0, end:5}),
            frameRate:10,
            repeat:0 
        });
        this.anims.create({
            key:'ghostAUp',
            frames:this.anims.generateFrameNumbers('ghostAttack',{start:6, end:11}),
            frameRate:10,
            repeat:0 
        });
        this.anims.create({
            key:'ghostARight',
            frames:this.anims.generateFrameNumbers('ghostAttack',{start:12, end:17}),
            frameRate:10,
            repeat:0 
        });
        this.anims.create({
            key:'ghostALeft',
            frames:this.anims.generateFrameNumbers('ghostAttack',{start:17, end:23}),
            frameRate:10,
            repeat:0 
        });


        //anim psy
        this.anims.create({
            key:'psyIdleF',
            frames:this.anims.generateFrameNumbers('psyS',{start:0,end:2}),
            frameRate:3,
            repeat:-1
        })
        this.anims.create({
            key:'psyIdleB',
            frames:this.anims.generateFrameNumbers('psyS',{start:3,end:5}),
            frameRate:3,
            repeat:-1
        })
        this.anims.create({
            key:'psyDown',
            frames:this.anims.generateFrameNumbers('psyS',{start:6,end:8}),
            frameRate:3,
            repeat:-1
        })
            this.anims.create({
            key:'psyUp',
            frames:this.anims.generateFrameNumbers('psyS',{start:9,end:11}),
            frameRate:3,
            repeat:-1
        })
            this.anims.create({
            key:'psyRight',
            frames:this.anims.generateFrameNumbers('psyS',{start:12,end:14}),
            frameRate:3,
            repeat:-1
        })
            this.anims.create({
            key:'psyLeft',
            frames:this.anims.generateFrameNumbers('psyS',{start:15,end:17}),
            frameRate:3,
            repeat:-1
        })
        this.anims.create({
            key:'psyIdleR',
            frames:this.anims.generateFrameNumbers('psyS',{start:18,end:20}),
            frameRate:3,
            repeat:-1
        })
        this.anims.create({
            key:'psyIdleL',
            frames:this.anims.generateFrameNumbers('psyS',{start:21,end:23}),
            frameRate:3,
            repeat:-1
        })
    }
}