import Psy from "../player/playerManager.js";
import Inventory from "../objectsAndInventory/inventory.js";
import Item from "../objectsAndInventory/items.js";
import Camera from "../player/camera.js";
import Craft from "../objectsAndInventory/craft.js";
import Dog from "../enemy/dog.js";
import Ghost from "../enemy/ghost.js";
import Chest from "../mapObjects/chest.js";
import DeathStone from "../player/deathStone.js";
import buildSpace from "../building/buildSpace.js";
import Mercadona from "../mapObjects/mercadona.js";
import statHandler from "../player/statHandler.js";
import stoneBlock from "../mapObjects/stoneBlock.js";
import clayBlock from "../mapObjects/clayBlock.js";
import Tree from "../mapObjects/tree.js";
import ROOMS_LIST from "../building/rooms.js";
import Bath from "../building/rooms/bath.js";
import Room from "../building/rooms/room.js";
import StorageRoom from "../building/rooms/storageRoom.js";
import StorageChest from "../building/storageChest.js";
import { saveProgress, loadProgress, deleteProgress } from '../saves/saveGame.js';
import Anvil from "../building/anvil.js";
import Bed from "../building/bed.js";
import Grill from "../building/grill.js";
import Cockroach from "../enemy/cockroach.js";
import Box from "../mapObjects/box.js";
import ironBlock    from "../mapObjects/ironBlock.js";
import iceBlock     from "../mapObjects/iceBlock.js";
import hayBlock     from "../mapObjects/hayBlock.js";
import cottonFlower from "../mapObjects/cottonFlower.js";
import plants       from "../mapObjects/plants.js";
import rubbleBlock  from "../mapObjects/rubbleBlock.js";


const ROOM_DEPTH = 10;
const OBJ_DEPTH = 10.1;
const ROOM_SCALE = 1.5;

const OFF_Y = 1536;

const VENOM_DAMAGE = 3;
const DURATION = 2500;
const RYTHM = 700;
const OBJECT_SCALE = 1.5;

export default class Animation extends Phaser.Scene {

    constructor() {
        super ({key: "main"}); // nombre de la escena
        this.psyInventory = new Inventory();
        this.dayCounter = 1;
        this.mercadona;
        this.freezeScene = false;
        this.doubleDropChance = 0;

    }

    init(data) {
        if (data.saved) this.savedGame = true;
        else this.savedGame = false;
    }

    // create - método de las escenas que se llama una vez la escena está instanciada
    create () {
        this.createCiudad();
        this.nextVenomHit = 0;
        this.timePoisoned = 0;
        this.input.mouse.disableContextMenu(); //Para quitar lo que sale por defecto al hacer click derecho

        //Música
        if (!this.sound.get('bgMusic')) {
        this.musicaFondo = this.sound.add('bgMusic', {
            volume: 0.5, 
            loop: true //Se repite infinitamente
        });
            this.musicaFondo.play();
        }

        const fullscreenButton = this.add.image(800, 700, 'fullscreen', 0).setOrigin(0, 0).setInteractive().setScale(0.15).setDepth(9999).setScrollFactor(0);
        fullscreenButton.on('pointerdown', () => {
            if (this.scale.isFullscreen) {
                this.scale.stopFullscreen();
            } else {
                this.scale.startFullscreen();
            }
        });

        this.pauseKey = this.input.keyboard.addKey('SPACE');
        this.pauseKey.on('down', () => {
            this.scene.pause();
            this.scene.launch('pause');
        });

        let ITEM_ENCYCLOPEDIA = this.cache.json.get("infoItems");
        this.psyInventory.ITEM_ENCYCLOPEDIA = ITEM_ENCYCLOPEDIA;

        let hudContenedor = this.add.container(40, 40).setScale(0.4); //contenedor anclado a la esquina superior de la camara
        hudContenedor.setScrollFactor(0);
        hudContenedor.setDepth(100000);

        let rueda = this.add.image(20, 20, "dayWheel").setOrigin(0.5, 0.5).setScale(0.9); // rueda para el ciclo de dia
        hudContenedor.add(rueda);

        this.flecha = this.add.image(0, 0, "arrow").setOrigin(0.5, 1).setScale(0.5); // creacion de la flecha
        
        this.flecha.x = rueda.x;
        this.flecha.y = rueda.y;

        hudContenedor.add(this.flecha);
        this.flecha.setAngle(-60);

        this.spawn = new Phaser.Math.Vector2(this.sys.game.canvas.width + 325, this.sys.game.canvas.height + 400 +OFF_Y); //coordenadas de la base (sitio de spawn)
        // creacion de elementos del juego:
        this.player = new Psy(this, this.sys.game.canvas.width + 325, this.sys.game.canvas.height + 400 + OFF_Y, "psy", this.psyInventory, this.scene.key).setScale(0.3).setDepth(10);
        this.luzAntorcha = this.add.container(this.player.x, this.player.y);
        this.luzAntorcha.setDepth(150);

        const radios = [160, 120, 80, 45];
        radios.forEach(radio => {
            const aro = this.add.circle(0, 0, radio, 0xffcc44, 0.2);
            this.luzAntorcha.add(aro);
        });
        this.luzAntorcha.setVisible(false);

        this.usosLagoHoy = 0;
        this.maxUsosLago = 6;
        this.usosCajaHoy = 0;
        this.maxUsosCaja = 10;

        const interactuarConLago = () => {
        const objetoEquipado = this.player.equippedItem;

        //Si tiene el cubo vacío equipado, recoge agua
        if (objetoEquipado && objetoEquipado.id === "bucket") {
            this.psyInventory.slots[objetoEquipado.slotIndex] = { id: "water_bucket", amount: 1 }; 
            this.player.equippedItem = null;
            this.player.updateEquipedItem();
            return; //para que no se bañe también al recoger agua
        }

        //Si tiene el cubo equipado intenta bañarse
        if (this.usosLagoHoy < this.maxUsosLago) {
            this.usosLagoHoy++;
            this.stats.increaseHygiene(40); 
        } else {
            if (this.text) {
                this.text.destroy();
            }

            this.text = this.add.text(this.cameras.main.centerX, 80, "Wait until tomorrow to have a bath again", 
            {
                fontFamily: "pixelFont",
                fontSize: "24px",
                color: "#ffffff",
                stroke: "#000000",
                strokeThickness: 4
            }
            ).setOrigin(0.5).setScrollFactor(0).setDepth(100000);

            //Animación para que suba ligeramente, se desvanezca y se destruya
            this.tweens.add({
                targets: this.text,
                y: 60,          
                alpha: 0, 
                delay: 1000, 
                duration: 800, 
                onComplete: () => {
                    if (this.text) {
                        this.text.destroy();
                        this.text = null;
                    }
                }
            });
        }
        };

        const puntosOrilla = [
            { x: 2900, y: 1450 + OFF_Y },
            { x: 2900, y: 1470 + OFF_Y },
            { x: 2900, y: 1500 + OFF_Y },
            { x: 2900, y: 1530 + OFF_Y },
            { x: 2900, y: 1550+ OFF_Y  },
            { x: 2900, y: 1580 + OFF_Y },
            { x: 2900, y: 1600 + OFF_Y },
            { x: 2900, y: 1630 + OFF_Y },
            { x: 2900, y: 1650 + OFF_Y },
            { x: 2900, y: 1680 + OFF_Y },
            { x: 2900, y: 1700 + OFF_Y },
            { x: 2900, y: 1730 + OFF_Y },
            { x: 3175, y: 1250 + OFF_Y },
            { x: 3200, y: 1250 + OFF_Y },
            { x: 3150, y: 1250+ OFF_Y  },
            { x: 3175, y: 1850 + OFF_Y },
            { x: 3200, y: 1850 + OFF_Y },
            { x: 3150, y: 1850 + OFF_Y }
        ];

        this.physics.add.collider(this.player, this.murosLayer);
        this.physics.add.collider(this.player, this.vallasLayer);
        this.physics.add.collider(this.player, this.tejadosLayer);
        this.physics.add.collider(this.player, this.basuraLayer);
        this.physics.add.collider(this.player, this.aguaLayer);

        this.physics.add.collider(this.player, this.colisiones);
        
        this.stats = new statHandler(this,this.player);
        this.box = new Box(this, this.sys.game.canvas.width + 325, this.sys.game.canvas.height + 400 + OFF_Y, "box", this.stats).setScale(0.5);

        //Grupo de Phaser para gestionar las físicas de todos los objetos al mismo tiempo
        this.itemsGroup = this.physics.add.group({
            allowGravity: false
        });

        this.surpriseChestsGroup = this.physics.add.group({
            allowGravity: false,
        });
        let chest1 = new Chest(this, 520, 400 + OFF_Y , "chests", 'WOODEN', this.itemsGroup).setScale(1.75).setDepth(OBJ_DEPTH);
        this.surpriseChestsGroup.add(chest1);
        
        //Grupo de Phaser para gestionar las físicas de los enemigos
        this.enemiesGroup = this.physics.add.group({
            allowGravity: false,
        });
        this.physics.add.collider(this.enemiesGroup, this.murosLayer);
        this.physics.add.collider(this.enemiesGroup, this.vallasLayer);
        this.physics.add.collider(this.enemiesGroup, this.tejadosLayer);
        this.physics.add.collider(this.enemiesGroup, this.basuraLayer);
        this.physics.add.collider(this.enemiesGroup, this.aguaLayer);
        this.physics.add.collider(this.enemiesGroup, this.colisiones);
        //let enemy = new Dog(this, this.sys.game.canvas.width * 0.8, this.sys.game.canvas.height * 0.8+ OFF_Y , this.player, this.itemsGroup).setScale(0.3);
        let enemy2 = new Ghost(this, this.sys.game.canvas.width, this.sys.game.canvas.height * 0.8+ OFF_Y , this.player, this.itemsGroup).setScale(0.3);
        let enemy4 = new Cockroach(this, this.sys.game.canvas.width* 0.8, this.sys.game.canvas.height * 0.8+ OFF_Y , this.player, this.itemsGroup).setScale(0.3);

        //this.enemiesGroup.add(enemy);
        this.enemiesGroup.add(enemy2);
        this.enemiesGroup.add(enemy4);


        // grupo con todos los objetos interactuables del juego
        this.interactGroup = this.physics.add.group({
            allowGravity: false,
        });

        this.interactGroup.add(chest1);
        puntosOrilla.forEach(punto => {
            const zona = this.add.zone(punto.x, punto.y, 50, 50);
            zona.interact = interactuarConLago;
            this.interactGroup.add(zona);

        });
        this.interactGroup.add(this.box);

        this.resourcesGroup = this.physics.add.group({
            allowGravity: false,
        });
      

        //Crea arboles que se pueden tallar a partir de los de tiled
        this.arbolesTiled.forEach(sprite => {
            const tree = new Tree(this, sprite.x, sprite.y, sprite.texture.key, this.itemsGroup);
            this.resourcesGroup.add(tree);
            tree.body.setSize(50, 30, false).setOffset(0, 86); // zona del tronco 
            tree.body.setImmovable(true);    
            tree.setFrame(sprite.frame.name).setDepth(sprite.depth); 
            this.physics.add.collider(this.player, tree); 
            sprite.destroy();
        });

        //Bloques de recursos de tiled 
        const recursos = { ironBlock, iceBlock, stoneBlock, clayBlock, hayBlock, cottonFlower };
        this.mapaCiudad.getObjectLayer('Recursos').objects.forEach(object => {
            if (!recursos[object.name]) return;
            const recurso = new recursos[object.name](this, object.x + object.width / 2, object.y - object.height / 2, object.name, this.itemsGroup);
            recurso.setDisplaySize(object.width, object.height);
            this.resourcesGroup.add(recurso);
            recurso.body.setImmovable(true);
            recurso.setDepth(10 + recurso.y / 10000);
            if (object.name !== 'cottonFlower') this.physics.add.collider(this.player, recurso);
        });

        //Flores de tiled
        this.floresTiled.forEach(sprite => {
            const planta = new plants(this, sprite.x, sprite.y, sprite.texture.key, this.itemsGroup);
            this.resourcesGroup.add(planta);
            planta.body.setSize(30, 30, false).setOffset(0, 86); // zona de la flor
            planta.body.setImmovable(true);
            planta.setFrame(sprite.frame.name).setDepth(sprite.depth);
            sprite.destroy();
        });

        //Muros rotos de tiled
        this.mapaCiudad.getObjectLayer('Colisiones').objects.filter(object => object.name === 'muro_roto').forEach(object => {
            const zona = new Phaser.Geom.Rectangle(object.x, object.y, object.width, object.height);
            const escombro = new rubbleBlock(this, zona.centerX, zona.centerY, '__DEFAULT', this.itemsGroup, null, this.murosLayer, zona);
            escombro.setDisplaySize(object.width, object.height);
            this.resourcesGroup.add(escombro);
            escombro.body.setImmovable(true);
            this.physics.add.collider(this.player, escombro);
        });

        //MERCADONA
        this.mercadona = new Mercadona(this, 2080, 2560 , "mercadona").setScale(0.1);
        this.interactGroup.add(this.mercadona);

        //ZONAS PARA CONSTRUIR LAS SALAS
        let contX = 920;
        let contY = 900 + OFF_Y;
        let complete = false;
        for (let i = 0; i < 6; i++) {
            let blankSpace = new buildSpace(this, contX, contY, "room_template", this.psyInventory).setScale(0.4).setDepth(OBJ_DEPTH);
            blankSpace.on("pointerdown", () => blankSpace.activateCrafting());
            if (contX > 1200 && !complete) { 
                contY += 200;
                contX = 920;
                complete = true;
            }
            else {
                contX += 200;
            }
            this.interactGroup.add(blankSpace);
        }
        
        let w = this.mapaCiudad.widthInPixels;
        let h = this.mapaCiudad.heightInPixels;
        //llamada a la función que orgaiza todo de la cámara
        this.cam = new Camera(this, this.player, 1, 1, this.mapaCiudad.widthInPixels, this.mapaCiudad.heightInPixels);        
        this.cam.followPl();
        
        //Creación de objetos
        this.itemsGroup.add(new Item(this, 1000, 1000+ OFF_Y , "iron_axe", "iron_axe", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
                this.itemsGroup.add(new Item(this, 1000, 1000+ OFF_Y , "stone_pick", "stone_pick", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
                 this.itemsGroup.add(new Item(this, 1000, 1000+ OFF_Y , "stone_shovel", "stone_shovel", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        this.itemsGroup.add(new Item(this, 1055, 1055+ OFF_Y , "torch", "torch", ITEM_ENCYCLOPEDIA));
        this.itemsGroup.add(new Item(this, 800, 800+ OFF_Y , "coal", "coal", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));

        // esto es para cratear una sala y probar brochachos
        for (let i = 0; i < 60; i++)  {
            this.itemsGroup.add(new Item(this, 800, 1100+ OFF_Y, "wood", "wood", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        }
        for (let i = 0; i < 30; i++)  {
            this.itemsGroup.add(new Item(this, 900, 1150+ OFF_Y, "fabric", "fabric", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        }
        for (let i = 0; i < 30; i++)  {
            this.itemsGroup.add(new Item(this, 900, 1150+ OFF_Y, "straw", "straw", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        }
        this.itemsGroup.add(new Item(this, 900, 1150+ OFF_Y, "pillow", "pillow", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        for (let i = 0; i < 60; i++)  {
            this.itemsGroup.add(new Item(this, 800, 1150+ OFF_Y, "stone", "stone", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        }
        for (let i = 0; i < 60; i++)  {
            this.itemsGroup.add(new Item(this, 800, 1150+ OFF_Y, "clay", "clay", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        }
        for (let i = 0; i < 100; i++)  {
            this.itemsGroup.add(new Item(this, 800, 1150+ OFF_Y, "brick", "brick", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        }
        for (let i = 0; i < 100; i++)  {
            this.itemsGroup.add(new Item(this, 600, 1100+ OFF_Y, "metal", "metal", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        }
        for (let i = 0; i < 100; i++)  {
            this.itemsGroup.add(new Item(this, 600, 1100+ OFF_Y, "iron", "iron", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        }
        for (let i = 0; i < 2; i++)  {
            this.itemsGroup.add(new Item(this, 600, 1100+ OFF_Y, "water_bucket", "water_bucket", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        }
        this.itemsGroup.add(new Item(this, 600, 1100 + OFF_Y, "pan", "pan", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        this.itemsGroup.add(new Item(this, 50, 1000 + OFF_Y, "stone_pick", "stone_pick", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        this.itemsGroup.add(new Item(this, 130, 1150 + OFF_Y, "stone_sword", "stone_sword", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        this.itemsGroup.add(new Item(this, 800, 1100 + OFF_Y, "bucket", "bucket", ITEM_ENCYCLOPEDIA).setScale(0.2));
        this.itemsGroup.add(new Item(this, this.sys.game.canvas.width + 325, this.sys.game.canvas.height + 400 + OFF_Y, "iron_armor", "iron_armor", ITEM_ENCYCLOPEDIA).setScale(0.10));

        //Mira si el jugador ha colisionado con un objeto
        this.physics.add.overlap(this.player, this.itemsGroup, this.player.collectItem, null, this.player); //Null: callback 

        // aqui se ve si hay partida guardada o no
        if (this.savedGame) {
            const save = loadProgress();
            if (save) {
                this.player.x = save.player.x;
                this.player.y = save.player.y;
                this.player.currentLife = save.player.life;
                this.player.currentStamina = save.player.stamina;
                this.psyInventory.slots = save.inventory.slots;
                this.psyInventory.blockedSlots = save.inventory.blockedSlots;
            } 
        } else this.psyInventory.slots.fill(null);

        this.capaLuz = this.add.rectangle( 0, 0, w * 5, h * 5, 0xffffff).setAlpha(0).setOrigin(0, 0);
        this.capaLuz.setScrollFactor(0);
        this.capaLuz.setDepth(100);
        
        this.cicloDia();
    }

   
    createCiudad(){
    const map = this.make.tilemap({key: 'ciudad'});
    this.mapaCiudad = map;

    const tilesets = [
        map.addTilesetImage('Background_Bleak-Yellow_TileSet', 'bgYellow'),
        map.addTilesetImage('Background_Green_TileSet', 'bgGreen'),
        map.addTilesetImage('Background_Dark-Green_TileSet', 'bgDark'),
        map.addTilesetImage('Brick-Wall_TileSet', 'brickWall'),
        map.addTilesetImage('Garbage_TileSet', 'garbage'),
        map.addTilesetImage('Grass_On-Top_TileSet', 'grassTop'),
        map.addTilesetImage('Gutter-And-Downspout', 'gutter'),
        map.addTilesetImage('Iron-Fence_TileSet', 'fence'),
        map.addTilesetImage('Roof_TileSet', 'roof'),
        map.addTilesetImage('Background_Snow_TileSet', 'bgSnow'),
        map.addTilesetImage('Snow_On-Top_TileSet', 'snowTop'),
        map.addTilesetImage('Water_TileSet', 'agua'),
        map.addTilesetImage('Cascada', 'cascada'),
        map.addTilesetImage('Montana', 'montana'),
        map.addTilesetImage('Objetos_Veneno', 'Venom'),
        map.addTilesetImage('Veneno_TileSet', 'VenomTile'),
        map.addTilesetImage('Background_Muted_TileSet', 'MutedTile'),
        map.addTilesetImage('stoneBlock', 'stoneBlock'),
        map.addTilesetImage('clayBlock', 'clayBlock'),
        map.addTilesetImage('cottonFlower', 'cottonFlower'),
        map.addTilesetImage('hayBlock', 'hayBlock'),
        map.addTilesetImage('ironBlock', 'ironBlock'),
        map.addTilesetImage('iceBlock', 'iceBlock'),
        ];

        this.sueloLayer = map.createLayer('Terreno/Suelo', tilesets);
        this.montanaLayer = map.createLayer('Terreno/Montana', tilesets);
        this.aguaLayer = map.createLayer('Terreno/Agua', tilesets);
        this.venenoLayer = map.createLayer('Terreno/Veneno', tilesets);
        this.cascadaLayer = map.createLayer('Terreno/Cascada', tilesets);
        this.bordesLayer = map.createLayer('Terreno/Suelo_bordes', tilesets);
        this.callesLayer = map.createLayer('Terreno/Calles', tilesets);
        this.interioresLayer = map.createLayer('Terreno/Interiores', tilesets);
        this.escombrosLayer = map.createLayer('Terreno/Escombros', tilesets);
        this.basuraLayer = map.createLayer('Obstaculos/Basura', tilesets);
        this.murosLayer = map.createLayer('Edificios/Muros', tilesets);
        this.tejadosLayer = map.createLayer('Edificios/Tejados', tilesets);
        this.vallasLayer = map.createLayer('Edificios/Vallas', tilesets);
        this.canalonesLayer = map.createLayer('Edificios/Canalones', tilesets);
        this.musgoLayer = map.createLayer('Edificios/Musgo', tilesets);

        this.basuraLayer.setCollisionByProperty({ colision: true });
        this.murosLayer.setCollisionByProperty({ colision: true });
        this.tejadosLayer.setCollisionByProperty({ colision: true });
        this.vallasLayer.setCollisionByProperty({ colision: true });
        this.aguaLayer.setCollisionByProperty({ colision: true });
        this.venenoLayer.setCollisionByProperty({ colision: true });

        map.addTilesetImage('Objetos_Ciudad', 'objetos');

        // objetos de Tiled
        const decor = map.createFromObjects('Decoracion_suelo', {});
        const decorObjs = map.getObjectLayer('Decoracion_suelo').objects;
        this.floresTiled = decor.filter((sprite, i) => /^Flowers?_/.test(decorObjs[i].type));

        map.createFromObjects('Fachadas', {});
        const objetos = map.createFromObjects('Objetos', {});

        objetos.forEach(object => object.setDepth(10 + object.y / 10000));
        //guarda los objetos de la capa arboles
        this.arbolesTiled = objetos.filter(object => object.name === 'arbol');

        // colisiones de Tiled
        this.colisiones = this.physics.add.staticGroup();
        map.getObjectLayer('Colisiones').objects.forEach(collision => {
            if (collision.name === 'arbol') return; // ignorar el collider del arbol
            if (collision.name === 'muro_roto') return; 
            this.colisiones.add(this.add.rectangle(collision.x + collision.width / 2, collision.y + collision.height / 2, collision.width, collision.height));
        });
        this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);


        // animación de la cascada 
        const ts = map.getTileset('Cascada');
        const animados = [];
        this.cascadaLayer.forEachTile(tile => {
        const datos = ts.tileData[tile.index - ts.firstgid];
        if (datos && datos.animation) {
            animados.push({ tile, frames: datos.animation.map(f => f.tileid + ts.firstgid), paso: 0 });
        }
        });
        this.time.addEvent({ delay: 110, loop: true, callback: () => {
            animados.forEach(frame => {
                frame.paso = (frame.paso + 1) % frame.frames.length;
                frame.tile.index = frame.frames[frame.paso];
            });
        }});


        //animacion burbuja
         this.anims.create({ key: 'burbuja', frames: this.anims.generateFrameNumbers('burbuja'), frameRate: 7, repeat: -1, repeatDelay: 1500 });
        const primerVeneno = map.getTileset('Veneno_TileSet').firstgid;
        this.venenoLayer.forEachTile(tile => {
            if (tile.index === primerVeneno + 68 || tile.index === primerVeneno + 69) {
                this.add.sprite(tile.getCenterX(), tile.getCenterY(), 'burbuja').setDepth(1)
                .play({ key: 'burbuja', delay: Phaser.Math.Between(0, 1500) });
            }
        });
    }


    update(t, dt) {
        this.player.setDepth(10 + this.player.y / 10000);

        if(!this.freezeScene && this.flecha) {
            this.flecha.angle += 0.0005 * dt;
        }
        this.stats.preUpdate(t,dt);
        
        this.VenomDamage(t,dt);

        if (this.player.isDead()){
            // si ya existía una death stone, la borramos del mapa
            if (this.player.deathStone != undefined) this.player.deathStone.destroy();
            
            // creamos y llenamos la deathStone del jugador
            this.player.deathStone = new DeathStone(this, this.player.x, this.player.y, "deathStone", this.psyInventory).setScale(0.15).setDepth(OBJ_DEPTH + 100);
            this.interactGroup.add(this.player.deathStone);
            this.player.deathStone.fillDeath();

            this.psyInventory.slots.fill(null); //vaciamos el inventario

            this.player.revive(this.spawn.x, this.spawn.y); // revivimos al jugador
        }

        if (this.player.equippedItem && this.player.equippedItem.type === "torch") {
            this.luzAntorcha.setVisible(true);
            this.luzAntorcha.setPosition(this.player.x, this.player.y);
        } else {
            this.luzAntorcha.setVisible(false);
        }

        // miramos a ver si todas las rooms son nivel 3
        if (ROOMS_LIST.every(r => r.activeLevel >= 3)) {
            this.scene.launch('end');
            this.scene.pause();
        }
    }

    //no va
    VenomDamage(t, dt)
    {
        if (!this.venenoLayer) return;
        const x = this.player.body.center.x;
        const y = this.player.body.bottom -2; 
        const tile= this.venenoLayer.getTileAtWorldXY(x,y);
        const InVenom = !!tile;
        if(tile)
        {
            this.timePoisoned = t + DURATION;
        }

        if( t < (this.timePoisoned ) &&  t >= this.nextVenomHit )
        {
            this.nextVenomHit = t +RYTHM;
            this.player.takeDamage(VENOM_DAMAGE);
            this.player.flashTint(0x44cc44, 300, 400);
        }

        // if (InVenom)
        // {
        //     const spriteUp =this.player - this.player.displayOriginY *this.player.scaleY; // borde arriba sprite
        //     const spriteHeight = (this.player.body.bottom - SINK - spriteUp) / this.player.scaleY;// alto que se ve 
        //     this.player.setCrop(0, 0, this.player.frame.width, spriteHeight);
        // // } else if (this.player.isCropped) {
        // //     this.player.setCrop();
        // // }
        // }
    }   
    

    /*
    Método que cambia la pantalla de color según el tiempo, de momento está en pocos segundos para que sea fácil de ver y probar
    Además, este método se encarga de resetear los recursos, los enemigos y los cofres (estos últimos por añadir) que se encuentran por el mapa
    */
    cicloDia() {
        const colorDia = Phaser.Display.Color.HexStringToColor('#ffffff');      
        const colorTarde = Phaser.Display.Color.HexStringToColor('#e67e22');    
        const colorNoche = Phaser.Display.Color.HexStringToColor('#0a1128');    
        this.metodoCicloDia = this.tweens.chain({
        targets: this.capaLuz,
        tweens: [
                //Dia
                {
                    alpha: 0, 
                    duration: 120000, //Dos minutos
                    onStart: () => { 
                        this.actualizarFantasmas(false); 
                        this.doubleDropChance = 0.5;
                    },
                    onUpdate: (tween) => {
                        let colorInterpolado = Phaser.Display.Color.Interpolate.ColorWithColor(colorNoche, colorDia, 100, tween.progress * 100);
                        this.capaLuz.setFillStyle(Phaser.Display.Color.GetColor(colorInterpolado.r, colorInterpolado.g, colorInterpolado.b));
                    }
                },
                {
                    alpha: 0,
                    duration: 5000, 
                    onStart: () => {
                        this.capaLuz.setFillStyle(Phaser.Display.Color.GetColor(colorDia.r, colorDia.g, colorDia.b));
                    }
                    
                },
                //Tarde
                {
                    alpha: 0.4, 
                    duration: 120000,
                    onStart: () => { this.doubleDropChance = 0},
                    onUpdate: (tween) => {
                        let colorInterpolado = Phaser.Display.Color.Interpolate.ColorWithColor(colorDia, colorTarde, 100, tween.progress * 100);
                        this.capaLuz.setFillStyle(Phaser.Display.Color.GetColor(colorInterpolado.r, colorInterpolado.g, colorInterpolado.b)); 
                    }
                },
                //Transición de colores
                {
                    alpha: 0.4,
                    duration: 5000, 
                    onStart: () => {
                        this.capaLuz.setFillStyle(Phaser.Display.Color.GetColor(colorTarde.r, colorTarde.g, colorTarde.b));
                    }
                },
                //Noche
                {
                    alpha: 0.3, 
                    duration: 120000,
                    onStart: () => { this.actualizarFantasmas(true); },
                    onUpdate: (tween) => {
                        let colorInterpolado = Phaser.Display.Color.Interpolate.ColorWithColor(colorTarde, colorNoche, 100, tween.progress * 100);
                        this.capaLuz.setFillStyle(Phaser.Display.Color.GetColor(colorInterpolado.r, colorInterpolado.g, colorInterpolado.b));
                    }
                },
                {
                    alpha: 0.8,
                    duration: 5000,
                    onStart: () => {
                        this.capaLuz.setFillStyle(Phaser.Display.Color.GetColor(colorNoche.r, colorNoche.g, colorNoche.b));
                    },
                    onComplete: () => {
                        this.dayCounter++;
                        this.usosLagoHoy = 0;
                        this.usosCajaHoy = 0;
                        if (this.dayCounter % 3 === 0) {
                            this.mercadona.refreshProducts();
                            this.actualizarRecursos();
                            this.actualizarCofres();
                        }
                        this.actualizarEnemigos();
                        this.cicloDia();
                    }
                }
            ]
        });
    }

    actualizarFantasmas(visibles) {
    const fantasmas = this.enemiesGroup.getChildren().filter(enemy => enemy.key === "ghost");
    fantasmas.forEach(fantasma => {
        fantasma.setActive(visibles).setVisible(visibles);
        
        if (fantasma.body) {
            fantasma.body.enable = visibles;
        }
        if (fantasma.lifeBar) {
            fantasma.lifeBar.setVisible(visibles);
        }
        });
    }

    actualizarRecursos() {
        this.resourcesGroup.getChildren().forEach(recurso => {
            if (!recurso.active) {
                recurso.respawn();
            }
        });
    }

    actualizarEnemigos() {
        this.enemiesGroup.getChildren().forEach(enemy => {
            if (!enemy.active) {
                enemy.respawn();
            }
        });
    }

    actualizarCofres() {
        this.surpriseChestsGroup.getChildren().forEach(chest => {
            if (!chest.active) {
                chest.respawn();
            }
        });
    }

    saveGame() {
        const estado = {
            player: {
                x: this.player.x,
                y: this.player.y,
                stamina: this.player.currentStamina,
                life: this.player.currentLife
            },
            inventory: {
                slots: this.psyInventory.slots,
                blockedSlots: this.psyInventory.blockedSlots
            }
        };
        saveProgress(estado);

        if (this.saveText) {
            this.saveText.destroy();
        }

        this.saveText = this.add.text(this.cameras.main.centerX, 100, "Saved game", 
            {
                fontFamily: "pixelFont",
                fontSize: "24px",
                color: "#ffffff",
                stroke: "#000000",
                strokeThickness: 4
            }
        ).setOrigin(0.5).setScrollFactor(0).setDepth(100000);

        //Animación para que suba ligeramente, se desvanezca y se destruya
        this.tweens.add({
            targets: this.saveText,
            y: 80,          
            alpha: 0, // Se vuelve transparente
            delay: 1000, // Espera 1.2 segundos totalmente visible
            duration: 800, // Tarda 0.8 segundos en desaparecer
            onComplete: () => {
                if (this.saveText) {
                    this.saveText.destroy();
                    this.saveText = null;
                }
            }
        });
    }

    // crea las habitaciones (se llama desde el buildspace justo antes de que se destruya)
    createRoom(room, posX, posY) {
        const roomToCraft = ROOMS_LIST.find(r => r.object === room);
        roomToCraft.activeLevel = 1;
        if (room === "kitchen") {
            const kitchen = new Room(this, posX, posY, "kitchen", this.psyInventory, "kitchen").setScale(ROOM_SCALE).setDepth(ROOM_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(kitchen);
            let grill = new Grill(this, posX - 5, posY - 10, "grill", this.psyInventory).setScale(ROOM_SCALE).setDepth(OBJ_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(grill);
        }
        else if (room === "bedroom") {
            if (this.box) {
                this.box.destroy(); 
                this.box = null;
            }
            const bedroom = new Room(this, posX, posY, "bedroom", this.psyInventory, "bedroom").setScale(ROOM_SCALE).setDepth(ROOM_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(bedroom);
            const bed = new Bed(this, posX + 60, posY + 30, "bed", this.stats).setScale(ROOM_SCALE).setDepth(OBJ_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(bed);
        }
        else if (room == "storage_room") {
            const storageRoom = new Room(this, posX, posY, "storage_room", this.psyInventory, "storage_room").setScale(ROOM_SCALE).setDepth(ROOM_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(storageRoom);
            this.chestStorage = new StorageRoom(8, this.psyInventory.ITEM_ENCYCLOPEDIA);
            const storagChest = new StorageChest(this, posX + 45, posY - 35, "storageChest", this.psyInventory, this.chestStorage).setScale(ROOM_SCALE).setDepth(OBJ_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(storagChest);
        }
        else if (room == "bathroom") {
            const bathroom = new Room(this, posX, posY, "bathroom", this.psyInventory, "bathroom").setScale(ROOM_SCALE).setDepth(ROOM_DEPTH).setOrigin(0.5, 0.5);
            const bath = new Bath(this, posX + 65, posY + 35, "bath", this.stats, this.player).setScale(ROOM_SCALE).setDepth(OBJ_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(bathroom);
            this.interactGroup.add(bath);
        }
        else if (room === "workshop") {
            const workshop = new Room(this, posX, posY, "workshop", this.psyInventory, "workshop").setScale(ROOM_SCALE).setDepth(ROOM_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(workshop);
            const craftingTable = new Craft(this, posX + 25, posY + 30, "craft", this.psyInventory).setScale(ROOM_SCALE).setDepth(OBJ_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(craftingTable);
        }
        else if (room === "armory") {
            const armory = new Room(this, posX, posY, "armory", this.psyInventory, "armory").setScale(0.15).setDepth(ROOM_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(armory);
            const anvil = new Anvil(this, posX + 30, posY - 20, "anvil", this.player, this.stats).setScale(0.15).setDepth(OBJ_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(anvil);
        }
    }
}