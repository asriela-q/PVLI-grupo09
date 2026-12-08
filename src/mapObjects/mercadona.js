const FONT = 'PixelFont';
const FONT_SIZE = '22px';

// cololres
const C3 = '#7a4f3a';

export default class Mercadona extends Phaser.GameObjects.Sprite{
    constructor(scene, x, y, texture) {
        super(scene, x, y, texture);
        this.scene.add.existing(this);

        this.productInfo = this.scene.cache.json.get("infoProducts"); 
        this.ITEM_ENCYCLOPEDIA = this.scene.cache.json.get("infoItems");

        this.container = this.scene.add.container(0, 0).setVisible(false).setDepth(1000).setScrollFactor(0);

        this.isSelectingItem = false; //Para saber si está o no abierto el UI
        this.close = this.scene.input.keyboard.addKey("Q");

        this.productosAExhibir = [];
        this.interactiveProducts = [];
        this.yaHaComprado = false;
        this.refreshProducts();
    }

    preUpdate(t, dt) {
        super.preUpdate(t, dt);
        if (this.isSelectingItem && Phaser.Input.Keyboard.JustDown(this.close)) this.closeUI();
    }

    interact() {
        if (!this.isSelectingItem) {
            this.isSelectingItem = true;
            this.showUI();
        }
    }

    /*
    Método que toma dos objetos aleatorios del json de productos
    */
    getRandomItems() {
        const rng = Math.random() * 100; // num entre 0 y 100 (no incluye el 100)
        let chance = 0;
        const itemRanks = [this.productInfo.common, this.productInfo.uncommon, this.productInfo.rare];

        //Si las probabilidades no suman 100, devuelve null (están mal puestas)
        if (this.outOfRange(itemRanks)) {
            console.warn("Item probabilities don't add to 100, please check infoProducts.json");
            return null;
        }

        for (let i = 0; i < itemRanks.length; i++){
            //Aquí comprobamos en qué categoría se encuentra el item
            chance += itemRanks[i].probability;
            if (rng < chance) return Phaser.Utils.Array.GetRandom(itemRanks[i].items);
        }
    }

    outOfRange(pArray){
        let add = 0;
        for (let i = 0; i < pArray.length; i++){
            add += pArray[i].probability;
            if (add == 100) return false;
        }
        return true; // si sale del for, add != 100 por lo q devolvemos true
    }

    /* 
    Método que actualiza los productos de la tienda, controla que no salga el mismo dos veces
    */
    refreshProducts() {
        this.yaHaComprado = false;
        this.productosAExhibir = [];
        while (this.productosAExhibir.length < 2) {
            const itemSeleccionado = this.getRandomItems();
            if (itemSeleccionado) {
                if (!this.productosAExhibir.includes(itemSeleccionado)) {
                    //El producto se añade solo si no estaba ya antes
                    this.productosAExhibir.push(itemSeleccionado);
                }
            }
        }
    }

    /*
    Interfaz de la tienda
    */
    showUI() {
        this.isSelectingItem = true;
        this.container.removeAll(true);
        this.scene.metodoCicloDia.pause();
        this.scene.freezeScene = true;
        this.interactiveProducts = [];

        if(!this.ITEM_ENCYCLOPEDIA) this.ITEM_ENCYCLOPEDIA = this.scene.cache.json.get("infoItems");
        if(!this.productInfo) this.productInfo = this.scene.cache.json.get("infoProducts");

        let diasRestantes = 3 - (this.scene.dayCounter % 3);
        
        const xPos = (this.scene.sys.game.config.width - 800) / 2;
        //const yPos = (this.scene.sys.game.config.height - 500) / 2;

        const { width, height } = this.scene.scale;
        //const panelWidth = width;

        //this.panel = this.scene.add.container(0, 0);

        const bg = this.scene.add.image(width / 2, height / 2, "menuBg", 1).setOrigin(0.5, 0.5).setScale(5, 2).setScrollFactor(0);
        this.container.add(bg);

        let textoContador = this.scene.add.text(
            width / 2, 
            height / 2.75, 
            `Next products will come in ${diasRestantes} ${diasRestantes === 1 ? 'day' : 'days'}`, 
            { fontFamily: FONT, fontSize: FONT_SIZE, color: C3, align: "center" }
        ).setOrigin(0.5).setScrollFactor(0);
        this.container.add(textoContador);
       
        for (let i = 0; i < this.productosAExhibir.length; i++)
        {
            let itemId = this.productosAExhibir[i];
            let productoX = xPos + 250 + (i * 300);
            let productoY = height / 1.75;

            if (this.ITEM_ENCYCLOPEDIA && this.ITEM_ENCYCLOPEDIA[itemId]) {
                this.container.add( // lo pongo antes pa q se pongan los items x encima del recuadro pq nose como coño hacerlo d otra forma
                    this.scene.add.image(productoX, productoY, "mSquare", 5).setScrollFactor(0).setScale(2.25));
                let itemImage = this.scene.add.image(productoX, productoY, this.ITEM_ENCYCLOPEDIA[itemId].texture).setScale(0.5).setScrollFactor(0).setDepth(-5);
                this.container.add(itemImage);
                itemImage.setInteractive();
                this.interactiveProducts.push(itemImage);
                itemImage.on("pointerdown", () => {
                    if (!this.yaHaComprado) {
                        this.buy(itemId);
                        console.log("Producto comprado");
                    }
                });


            }
        }

        this.textoAviso = this.scene.add.text(
            width / 2, 
            height / 1.35, 
            "", 
            { fontFamily: FONT, fontSize: FONT_SIZE, color: '#ffffff', stroke: "#000000", align: "center" }
        ).setOrigin(0.5).setScrollFactor(0);
        this.container.add(this.textoAviso);

        this.container.setVisible(true);
        this.scene.physics.world.pause();
    }

    closeUI() {
        if (this.isSelectingItem) {
            this.isSelectingItem = false; 
            this.container.setVisible(false);
            this.scene.metodoCicloDia.resume();
            this.scene.freezeScene = false;
            this.scene.physics.world.resume(); 
        }
    }

    /*
    Método que añade el objeto comprado al inventario
    */
    buy(itemId) {
        const playerInventory = this.scene.psyInventory;
        if (playerInventory) {
            if (playerInventory.addItemToInventory(itemId)) {
                this.yaHaComprado = true;
                for (let i = 0; i < this.interactiveProducts.length; i++) {
                    this.interactiveProducts[i].disableInteractive().setAlpha(0.5);
                }
                this.interactiveProducts = [];
            }
            else {
                this.textoAviso.setText("Your inventory is full");
                this.scene.time.delayedCall(2000, () => {
                if (this.textoAviso) this.textoAviso.setText("");
                });
            }
        }
    }
}