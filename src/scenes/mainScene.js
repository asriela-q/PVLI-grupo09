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

// variables para el spawn de enemigos (please save me)
const ENEMY_POS = {
    dog: [
        { x: 400, y: 784, patrol: [{ x: 400, y: 784 }, { x: 256, y: 880 }, { x: 320, y: 608 }] },
        { x: 2768, y: 3344, patrol: [{ x: 2768, y: 3344 }, { x: 2624, y: 3440 }, { x: 2784, y: 3200 }] },
        { x: 144, y: 3408, patrol: [{ x: 144, y: 3408 }, { x: 112, y: 3264 }, { x: 304, y: 3392 }] },
        { x: 2320, y: 1360, patrol: [{ x: 2320, y: 1360 }, { x: 2112, y: 1440 }, { x: 2304, y: 1168 }] },
        { x: 1616, y: 144, patrol: [{ x: 1616, y: 144 }, { x: 1408, y: 96 }, { x: 1824, y: 64 }] },
        { x: 1744, y: 2512, patrol: [{ x: 1744, y: 2512 }, { x: 1856, y: 2320 }, { x: 1920, y: 2624 }] },
        { x: 400, y: 2256, patrol: [{ x: 400, y: 2256 }, { x: 400, y: 2464 }, { x: 256, y: 2176 }] },
    ],
    ghost: [
        { x: 1168, y: 720, patrol: [{ x: 1168, y: 720 }, { x: 1264, y: 560 }, { x: 1312, y: 848 }] },
        { x: 1616, y: 5072, patrol: [{ x: 1616, y: 5072 }, { x: 1424, y: 5088 }, { x: 1664, y: 4912 }] },
        { x: 2832, y: 2768, patrol: [{ x: 2832, y: 2768 }, { x: 3008, y: 2720 }, { x: 2752, y: 2896 }] },
        { x: 208, y: 3280, patrol: [{ x: 208, y: 3280 }, { x: 352, y: 3344 }, { x: 128, y: 3440 }, { x: 96, y: 3168 }] },
        { x: 2320, y: 1424, patrol: [{ x: 2320, y: 1424 }, { x: 2128, y: 1488 }, { x: 2304, y: 1248 }] },
        { x: 336, y: 4624, patrol: [{ x: 336, y: 4624 }, { x: 384, y: 4448 }, { x: 480, y: 4640 }] },
        { x: 2256, y: 208, patrol: [{ x: 2256, y: 208 }, { x: 2144, y: 352 }, { x: 2096, y: 80 }, { x: 2352, y: 80 }] },
        { x: 272, y: 1488, patrol: [{ x: 272, y: 1488 }, { x: 256, y: 1312 }, { x: 432, y: 1504 }] },
        { x: 1744, y: 3920, patrol: [{ x: 1744, y: 3920 }, { x: 1584, y: 4064 }, { x: 1600, y: 3744 }] },
        { x: 1744, y: 2448, patrol: [{ x: 1744, y: 2448 }, { x: 1904, y: 2384 }, { x: 1760, y: 2608 }] },
    ],
    cockroach: [
        { x: 336, y: 4432, patrol: [{ x: 336, y: 4432 }, { x: 128, y: 4464 }, { x: 304, y: 4272 }, { x: 480, y: 4384 }] },
        { x: 2320, y: 4816, patrol: [{ x: 2320, y: 4816 }, { x: 2128, y: 4912 }, { x: 2304, y: 4672 }] },
        { x: 1424, y: 4112, patrol: [{ x: 1424, y: 4112 }, { x: 1360, y: 4304 }, { x: 1248, y: 3968 }] },
        { x: 1488, y: 5008, patrol: [{ x: 1488, y: 5008 }, { x: 1472, y: 4816 }, { x: 1632, y: 5024 }] },
        { x: 784, y: 5008, patrol: [{ x: 784, y: 5008 }, { x: 608, y: 5008 }, { x: 752, y: 4864 }] },
    ],
};

const CHEST_SPAWNS = {
    WOODEN: [
        { x: 368,  y: 3472 }, { x: 112,  y: 3184 }, { x: 2368, y: 1486 }, { x: 304,  y: 2416 },
        { x: 1584, y: 2384 }, { x: 1008, y: 3856 }, { x: 1648, y: 3792 }, { x: 1776, y: 2768 },
        { x: 2256, y: 3408 }, { x: 560,  y: 3824 }, // ciudad
        { x: 2736, y: 2960 }, // lago
    ],
    IRON: [
        { x: 1424, y: 304 }, { x: 1264, y: 688 }, { x: 2000, y: 688 }, { x: 560, y: 1296 }, // nieve
        { x: 1776, y: 3312 }, // ciudad
        { x: 1616, y: 5076 }, // veneno
    ],
    AURA: [
        { x: 1200, y: 5104 }, { x: 432, y: 4432 }, { x: 752, y: 5008 }, // veneno
    ],
};

const ENEMY_CLASSES = { dog: Dog, ghost: Ghost, cockroach: Cockroach }; // var con todas las clases de lo enemigos

export default class Animation extends Phaser.Scene {

    constructor() {
        super ({key: "main"}); // nombre de la escena
        this.psyInventory = new Inventory();
        this.dayCounter = 1;
        this.mercadona;
        this.freezeScene = false;
        this.doubleDropChance = 0;
        this.builtRooms = [];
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
        }
        if (!this.musicaFondo.isPlaying) {
            this.musicaFondo.play();
        }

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

        // grupo con todos los objetos interactuables del juego
        this.interactGroup = this.physics.add.group({
            allowGravity: false,
        });

        this.surpriseChestsGroup = this.physics.add.group({
            allowGravity: false,
        });
        /*for (let i = 0; i < 12; i++) {
            let randomX = Phaser.Math.Between(400, this.mapaCiudad.widthInPixels - 400);
            let randomY = Phaser.Math.Between(400 + OFF_Y, this.mapaCiudad.heightInPixels * 0.65);

            let chest = new Chest(this, randomX, randomY, "chests", 'WOODEN', this.itemsGroup).setScale(1.75).setDepth(OBJ_DEPTH);

            this.surpriseChestsGroup.add(chest);
            this.interactGroup.add(chest);
        }
        for (let i = 0; i < 6; i++) {
            let randomX = Phaser.Math.Between(400, this.mapaCiudad.widthInPixels - 400);
            let randomY = Phaser.Math.Between(this.mapaCiudad.heightInPixels * 0.7, this.mapaCiudad.heightInPixels - 300);

            let rareChest = new Chest(this, randomX, randomY, "chests", 'IRON', this.itemsGroup).setScale(1.75).setDepth(OBJ_DEPTH)

            this.surpriseChestsGroup.add(rareChest);
            this.interactGroup.add(rareChest);
        }*/
        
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

        for (let key in ENEMY_POS) {
            ENEMY_POS[key].forEach(spawn => {
                const enemy = new ENEMY_CLASSES[key](this, spawn.x, spawn.y, this.player, this.itemsGroup).setScale(0.3);
                this.setPatrol(enemy, spawn.patrol);
                this.enemiesGroup.add(enemy);
            });
        }

        for (let tier in CHEST_SPAWNS) {
            CHEST_SPAWNS[tier].forEach(pos => {
                const chest = new Chest(this, pos.x, pos.y, "chests", tier, this.itemsGroup).setScale(1.75).setDepth(OBJ_DEPTH);
                this.surpriseChestsGroup.add(chest);
                this.interactGroup.add(chest);
            });
        }

       /*for (let i = 0; i < 7; i++) {
            let randomX = Phaser.Math.Between(this.sys.game.canvas.width * -2.5, this.sys.game.canvas.width * 2.5);
            let randomY = Phaser.Math.Between(this.sys.game.canvas.height * -2.5, this.sys.game.canvas.height * 2.5) + OFF_Y;
    
            let dog = new Dog(this, randomX, randomY, this.player, this.itemsGroup).setScale(0.3);
            this.enemiesGroup.add(dog);
        }
        for (let i = 0; i < 10; i++) {
            let randomX = Phaser.Math.Between(this.sys.game.canvas.width * -1.5, this.sys.game.canvas.width * 5);
            let randomY = Phaser.Math.Between(this.sys.game.canvas.height *-1.5, this.sys.game.canvas.height * 5) + OFF_Y;
    
            let ghost = new Ghost(this, randomX, randomY, this.player, this.itemsGroup).setScale(0.3);
            this.enemiesGroup.add(ghost);
        }
        for (let i = 0; i < 5; i++) {
            let randomX = Phaser.Math.Between(400, this.mapaCiudad.widthInPixels - 400);
            let randomY = Phaser.Math.Between(this.mapaCiudad.heightInPixels * 0.7, this.mapaCiudad.heightInPixels - 300);
    
            let cockroach = new Cockroach(this, randomX, randomY, this.player, this.itemsGroup).setScale(0.3);
            this.enemiesGroup.add(cockroach);
        }*/

        puntosOrilla.forEach(punto => {
            const zona = this.add.zone(punto.x, punto.y, 50, 50);
            zona.interact = interactuarConLago;
            this.interactGroup.add(zona);

        });
        this.interactGroup.add(this.box);

        this.resourcesGroup = this.physics.add.group({
            allowGravity: false,
            immovable: true
        });
      

        const map = this.mapaCiudad;

        // Bloques de recursos
        const resources = { ironBlock, iceBlock, stoneBlock, clayBlock, hayBlock, cottonFlower };
        for (const name in resources) {
            const resource = map.createFromObjects('Recursos', { name: name, classType: resources[name], key: name });
            this.resourcesGroup.addMultiple(resource);
        }

        //cambia los sprites de tiled a objetos del mismo tipo con su funcionalidad
        const convert = (sprites, Clase, ancho, alto) => sprites.forEach(sprite => {
            const r = new Clase(this, sprite.x, sprite.y, sprite.texture.key); 
            r.setFrame(sprite.frame.name).setDepth(sprite.depth);
            this.resourcesGroup.add(r);
            r.body.setSize(ancho, alto, false).setOffset(0, 86) //pq el spritesheet lo hice demasioado separado
            sprite.destroy();
        });
        convert(this.arbolesTiled, Tree, 50, 30);
        convert(this.floresTiled, plants, 30, 30);

        //Muros rotos
        map.filterObjects('Colisiones', object => object.name === 'muro_roto').forEach(object => {
            const muro = new rubbleBlock(this, object.x + object.width / 2, object.y + object.height / 2, '__DEFAULT');
            muro.setDisplaySize(object.width, object.height);
            this.resourcesGroup.add(muro);
        });

        // collider para todos los recursos
        this.physics.add.collider(this.player, this.resourcesGroup, null, (player, resource) => !resource.traversable);

        //MERCADONA
        this.mercadona = new Mercadona(this, 2100, 2560 , "mercadona").setScale(1).setOrigin(0.5, 1);
        this.interactGroup.add(this.mercadona);
        this.mercadona.body.setImmovable(true);
        this.physics.add.collider(this.player, this.mercadona);
        this.physics.add.collider(this.enemiesGroup, this.mercadona);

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
        this.itemsGroup.add(new Item(this, 1000, 1000 + OFF_Y , "iron_axe", "iron_axe", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        this.itemsGroup.add(new Item(this, 900, 1000+ OFF_Y , "stone_pick", "stone_pick", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        this.itemsGroup.add(new Item(this, 800, 1000+ OFF_Y , "stone_shovel", "stone_shovel", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));

        // esto es para cratear una sala y probar brochachos
        /*for (let i = 0; i < 60; i++)  {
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
        this.itemsGroup.add(new Item(this, 800, 1100 + OFF_Y, "bucket", "bucket", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));
        this.itemsGroup.add(new Item(this, 700, 1100 + OFF_Y, "iron_armor", "iron_armor", ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE));*/

        //Mira si el jugador ha colisionado con un objeto
        this.physics.add.overlap(this.player, this.itemsGroup, this.player.collectItem, null, this.player); //Null: callback 

        // aqui se ve si hay partida guardada o no
        if (this.savedGame) {
            const save = loadProgress();
            if (save) {
                if (save.dayCounter !== undefined) {
                    this.dayCounter = save.dayCounter;
                }
                this.player.x = save.player.x;
                this.player.y = save.player.y;
                this.player.currentLife = save.player.life;
                this.player.currentStamina = save.player.stamina;
                this.psyInventory.slots = save.inventory.slots;
                this.psyInventory.blockedSlots = save.inventory.blockedSlots;
                this.savedStorageSlots = save.storageChest;
                if (save.player.equippedItem) {
                    this.player.equippedItem = save.player.equippedItem;
                    this.player.updateEquipedItem();
                } else {
                    this.player.equippedItem = null;
                }
                
                if (save.rooms && save.rooms.length > 0) {
                    save.rooms.forEach(data => {
                    const espacioOcupado = this.interactGroup.getChildren().find(
                        obj => obj instanceof buildSpace && obj.x === data.x && obj.y === data.y
                    );
                    if (espacioOcupado) {
                        this.interactGroup.remove(espacioOcupado, true, true);
                    }

                    // Creamos la habitación
                    this.createRoom(data.room, data.x, data.y);

                    // Restauramos su nivel en ROOMS_LIST
                    const roomData = ROOMS_LIST.find(r => r.object === data.room);
                    if (roomData && data.level) {
                        roomData.activeLevel = data.level;
                    }
                });
                }

                if (save.deathStone) { 
                    this.player.deathStone = new DeathStone(this, save.deathStone.x, save.deathStone.y, "deathStone", this.psyInventory).setScale(0.15).setDepth(OBJ_DEPTH + 40);
                    this.player.deathStone.onDeathItems = save.deathStone.onDeathItems || []; 
                    this.interactGroup.add(this.player.deathStone);
                }

                if (save.items) {
                    this.itemsGroup.clear(true, true); // Borra los objetos iniciales
                    save.items.forEach(data => {
                    const item = new Item(this, data.x, data.y, data.id, data.id, ITEM_ENCYCLOPEDIA).setScale(data.scale || OBJECT_SCALE);
                    this.itemsGroup.add(item);
                    });
                }

                if (save.resources) {
                    const recursosActuales = this.resourcesGroup.getChildren();
                    save.resources.forEach(data => {
                    const recurso = recursosActuales[data.index];
                    if (recurso) {
                        recurso.hits = data.hits;
                        if (!data.active) {
                            recurso.setActive(false).setVisible(false);
                        if (recurso.body) {
                            recurso.body.enable = false;
                        }
                        }   
                    }
                });
                }
                

                if (save.chests) {
                    this.surpriseChestsGroup.clear(true, true);
                    save.chests.forEach(data => {
                    const chest = new Chest(this, data.x, data.y, "chests", data.tier, this.itemsGroup).setScale(1.75).setDepth(OBJ_DEPTH);
                
                    if (!data.active) {
                        chest.setActive(false).setVisible(false);
                        if (chest.body) {
                            chest.body.enable = false; 
                        }
                    }
                    this.surpriseChestsGroup.add(chest);
                    this.interactGroup.add(chest);
                    });
                }

                if (save.enemies) {
                    this.enemiesGroup.getChildren().forEach(e => {
                        if (e.lifeBar) e.lifeBar.destroy();
                    });
                    this.enemiesGroup.clear(true, true); // Borra los enemigos aleatorios iniciales
                    const enemiesInMap = { dog: 0, ghost: 0, cockroach: 0 };
                    save.enemies.forEach(data => {
                    let enemy;

                    if (data.key === "dog") {
                        enemy = new Dog(this, data.x, data.y, this.player, this.itemsGroup);
                    } else if (data.key === "ghost") {
                        enemy = new Ghost(this, data.x, data.y, this.player, this.itemsGroup);
                    } else if (data.key === "cockroach") {
                        enemy = new Cockroach(this, data.x, data.y, this.player, this.itemsGroup);
                    }

                    if (enemy) {
                        enemy.setScale(0.3);
                        const spawn = ENEMY_POS[data.key][enemiesInMap[data.key]++];
                        if (spawn) this.setPatrol(enemy, spawn.patrol);
                        if (data.life !== undefined) {
                            enemy.currentLife = data.life; 
                        }

                        if (!data.active) {
                        enemy.setActive(false).setVisible(false);
                        if (enemy.body) enemy.body.enable = false;
                            if (enemy.lifeBar) {
                                enemy.lifeBar.destroy();
                                enemy.lifeBar = null;
                            }
                        } else if (enemy.lifeBar) {
                            enemy.lifeBar.updateBar(enemy.currentLife, enemy.maxLife);
                        }           

                        this.enemiesGroup.add(enemy);
                    }
                });
            }
        } 
        } else {
            this.psyInventory.slots.fill(null); 
            ROOMS_LIST.forEach(r => r.activeLevel = 0);
        }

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
        this.floresTiled = decor.filter((s, i) => decorObjs[i].type.startsWith('Flower'));

        map.createFromObjects('Fachadas', {});

        const objetos = map.createFromObjects('Objetos', {});
        objetos.forEach(object => object.setDepth(10 + object.y / 10000));
        this.arbolesTiled = objetos.filter(object => object.name === 'arbol');

        // colisiones de Tiled 
        this.colisiones = this.physics.add.staticGroup();
        map.filterObjects('Colisiones', object => object.name !== 'arbol' && object.name !== 'muro_roto').forEach(object => this.colisiones.add(this.add.rectangle(object.x + object.width / 2, object.y + object.height / 2, object.width, object.height)));
        this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

        // animación de la cascada
        this.anims.create({
            key: 'cascada',
            frames: this.anims.generateFrameNumbers('cascada'),
            frameRate: 9,
            repeat: -1
        });
        this.add.sprite(3168, 2592, 'cascada').setOrigin(0, 0).play('cascada');

        //animacion burbuja
        this.anims.create({ key: 'burbuja', frames: this.anims.generateFrameNumbers('burbuja'), frameRate: 7, repeat: -1, repeatDelay: 1500 });
        const primerVeneno = map.getTileset('Veneno_TileSet').firstgid;
        this.venenoLayer.forEachTile(tile => {
            if (tile.index === primerVeneno + 68 || tile.index === primerVeneno + 69) {
                this.add.sprite(tile.getCenterX(), tile.getCenterY(), 'burbuja').setDepth(1).play({ key: 'burbuja', delay: Phaser.Math.Between(0, 1500) });
            }
        });

        this.debugItemsKey = this.input.keyboard.addKey('I');
        this.debugItemsKey.on('down', () => {
        const ITEM_ENCYCLOPEDIA = this.cache.json.get("infoItems");
        const px = this.player.x;
        const py = this.player.y;

        const debugItems = [
            { id: "wood", amount: 2 },
            { id: "stone", amount: 2 },
            { id: "iron", amount: 2 },
            { id: "brick", amount: 2 },
            { id: "fabric", amount: 2 },
            { id: "straw", amount: 2 },
            { id: "metal", amount: 2 },
            { id: "cotton", amount: 2 },
            { id: "fang", amount: 2 },
            { id: "ceramic", amount: 2 },
            { id: "coal", amount: 2 },
            { id: "clay", amount: 2 }
        ];

        debugItems.forEach(item => {
            for (let i = 0; i < item.amount; i++) {
                const offsetX = Phaser.Math.Between(-50, 50);
                const offsetY = Phaser.Math.Between(-50, 50);
                this.itemsGroup.add(
                    new Item(this, px + offsetX, py + offsetY, item.id, item.id, ITEM_ENCYCLOPEDIA).setScale(OBJECT_SCALE)
                );
            }
        });
    });
    }

    // funcion auxiliar para cambiar el patrol de los enemigos
    setPatrol(enemy, points) {
        if (!points || !enemy.status) {
            console.log("holiii este enemigo es tonto y no pdo cambiar el patrol");
            return;
        }
        enemy.status.patrolPoints = points;
        enemy.status.index = 0;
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
            this.player.deathStone = new DeathStone(this, this.player.x, this.player.y, "deathStone", this.psyInventory).setScale(0.15).setDepth(OBJ_DEPTH + 40);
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

    VenomDamage(t, dt)
    {
        if (!this.venenoLayer) return;
        const x = this.player.x;
        const y = this.player.y + 30; 
        
        const tile= this.venenoLayer.getTileAtWorldXY(x,y);
        if(tile) 
        {
            const pos = tile.tileset.getTileTextureCoordinates(tile.index);
            //los pies dentro del tile
            const dentroX = Math.floor(x - tile.pixelX);
            const dentroY = Math.floor(y - tile.pixelY);
            //leer el color
            const color = this.textures.getPixel(pos.x + dentroX, pos.y + dentroY, 'VenomTile');
            if(color && color.green - color.red > 40) this.timePoisoned = t + DURATION;
        }

        if( t < (this.timePoisoned ) &&  t >= this.nextVenomHit )
        {
            this.nextVenomHit = t +RYTHM;
            this.player.takeDamage(VENOM_DAMAGE);
            this.player.flashTint(0x44cc44, 300, 400);
        }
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
        const itemsGuardados = this.itemsGroup.getChildren().filter(item => item.active).map(item => ({
            id: item.itemId, 
            x: item.x,
            y: item.y,
            scale: item.scaleX
        }));

        const cofresGuardados = this.surpriseChestsGroup.getChildren().map(chest => ({
            x: chest.x,
            y: chest.y,
            tier: chest.chestTier,
            active: chest.active
        }));

        const enemigosGuardados = this.enemiesGroup.getChildren().map(enemy => ({
            key: enemy.key, 
            x: enemy.x,
            y: enemy.y,
            life: enemy.currentLife, 
            active: enemy.active
        }));

        const habitacionesGuardadas = this.builtRooms.map(built => {
            const roomData = ROOMS_LIST.find(r => r.object === built.room);
            return {
                room: built.room,
                x: built.x,
                y: built.y,
                level: roomData ? roomData.activeLevel : 1
            };
        });

        const recursosGuardados = this.resourcesGroup.getChildren().map((recurso, index) => ({
            index: index,
            hits: recurso.hits,
            active: recurso.active
        }));

        const lapidaGuardada = (this.player.deathStone && this.player.deathStone.active) ? {
            x: this.player.deathStone.x,
            y: this.player.deathStone.y,
            onDeathItems: this.player.deathStone.onDeathItems 
        } : null;

        const estado = {
            dayCounter: this.dayCounter,
            player: {
                x: this.player.x,
                y: this.player.y,
                stamina: this.player.currentStamina,
                life: this.player.currentLife,
                equippedItem: this.player.equippedItem ? {
                id: this.player.equippedItem.id,
                type: this.player.equippedItem.type,
                slotIndex: this.player.equippedItem.slotIndex
                } : null
            },
            inventory: {
                slots: this.psyInventory.slots,
                blockedSlots: this.psyInventory.blockedSlots
            },
            storageChest: this.chestStorage ? this.chestStorage.slots : null,
            items: itemsGuardados,
            chests: cofresGuardados,
            enemies: enemigosGuardados,
            rooms: habitacionesGuardadas,
            resources: recursosGuardados,
            deathStone: lapidaGuardada,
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
        if (!this.builtRooms.some(r => r.room === room)) {
            this.builtRooms.push({ room: room, x: posX, y: posY });
        }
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
            if (this.savedStorageSlots) {
                this.chestStorage.slots = this.savedStorageSlots;
            }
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
            const armory = new Room(this, posX, posY, "armory", this.psyInventory, "armory").setScale(ROOM_SCALE).setDepth(ROOM_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(armory);
            const anvil = new Anvil(this, posX + 30, posY - 20, "anvil", this.player, this.stats).setScale(ROOM_SCALE).setDepth(OBJ_DEPTH).setOrigin(0.5, 0.5);
            this.interactGroup.add(anvil);
        }
    }
}