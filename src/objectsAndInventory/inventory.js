/*
Clase que maneja la lógica de guardar objetos, no hay estructura de Phaser, 
ya que tiene que funcionar independientemente de en la escena que se utilice
*/

export default class Inventory {
    constructor(conterSlots = 16, ITEM_ENCYCLOPEDIA) {
        this.slots = Array(conterSlots).fill(null); //Cuando el slot de inventario está null es que no hay objetos almacenados en él
        this.ITEM_ENCYCLOPEDIA = ITEM_ENCYCLOPEDIA;
        this.player = null;
        this.blockedSlots = Array(conterSlots).fill(false); //false bloqueado //true libre
    }

    findEmptySlot() { //Encuentra el primer slot vacío
        return this.slots.findIndex((slot,i) => slot === null&&!this.blockedSlots[i]); //findIndex: función de javascript que busca el índice del array, si no lo encuentra devuelve -1
    }

    /*
    Añadir un objeto al inventario, si no hay más objetos con el mismo id en el inventario lo pone en el primer slot vacío y si sí está
    comprueba el slot, si el slot está lleno debe guardarlo en otro
    */
    addItemToInventory(itemId) {
        if (!this.ITEM_ENCYCLOPEDIA) {
            console.error("La enciclopedia de items no está cargada");
            return false;
        }

        const iteminfo = this.ITEM_ENCYCLOPEDIA[itemId]; //La enciclopedia contiene la información de los stacks y el id del objeto

        const objectSlot = this.slots.find(slot => slot !== null && slot.id === itemId && iteminfo && iteminfo.stackable && slot.quantity < iteminfo.maxStack);
        if (objectSlot) {
            objectSlot.quantity += 1;
            this.currentScene.sound.play('pickItem', { volume: 1 });
            return true;
        }

        const emptySlot = this.findEmptySlot();
        if (emptySlot !== -1) { //Se ha encontrado un slot vacío
            let newItem = {id: itemId, quantity: 1};
            if(iteminfo.maxDurability) {
                newItem.durability = iteminfo.maxDurability;
            }
            this.slots[emptySlot] = newItem;
            this.currentScene.sound.play('pickItem', { volume: 0.6 });
            return true;
        }

        return false; //No se pudo añadir el objeto de ninguna manera, el inventario está lleno
    }

    /*
    Método que debilita una herramienta cuando se usa
    */
    decreaseDurability(slotIndex){
        const slot = this.slots[slotIndex];
        if (!slot || slot.durability === undefined) return false; //Si devuelve false es que la herramienta no debe destruirse
        slot.durability -= 1;
        if (slot.durability <= 0) {
            this.slots[slotIndex] = null; //La herramienta se ha destruido    
            return true;
        }
        return false;
    }

    /*
    Método que, si la higiene del jugador está en 0, comienza a llenar el inventario de pulgas
    */
    blockInventory()
    {
        //recorre slots y mira si hay objeto o no, si no lo hay, se marca ese slot como libre,añadiendolo al array
        const freeSlot =[];
        for(let i = 0; i < this.slots.length; i++)
        {
             if(this.slots[i] === null&&!this.blockedSlots[i])freeSlot.push(i);
        }
        //coge una posicion random que este libre y lo bloquea
        const rng = freeSlot[Math.floor(Math.random()*freeSlot.length)];
        this.blockedSlots[rng] = true;
    }

    /*
    Si había pulgas, este método las quita cuando el jugador aumenta su higiene
    */
    unblockInventory()
    {
        for(let i = 0; i < this.blockedSlots.length; i++)
        {
            if(this.blockedSlots[i])this.blockedSlots[i] = false;
        }
    }

    // metodo para obtener todos los items del inventario
    getAllItems(items){
        let index = 0; // indice para el array items
        for (let i = 0; i < this.slots.length; i++){
            if (this.slots[i] !== null) { 
                items[index] = this.slots[i];
                index++;
            }
        }
    }

    /*
    Método usado en el almacén para quitar objetos del inventario
    */
    removeItem(itemId) {
        let removed= true;
        const index= this.slots.findIndex(slot => slot!==null && slot.id===itemId);
        if (index!==-1) {
            this.slots[index].quantity-=1;
            if (this.slots[index].quantity <= 0) {
                this.slots[index]=null;
            }
        }
        else {
            removed = false;
        }
        return removed;
    }

    // mira si un objeto está en el inventario y devuelve 0 si no está y la cantidad que hay si sí
    checkInventory(itemId) {
        let cont = 0;
        for (const slot of this.slots) {
            if (slot !== null && slot.id === itemId) {
                cont += slot.quantity;
            }
        }
        return cont;
    }

    //Inicializa y dibuja el inventario principal del jugador durante la partida
    render(scene, x, y, player, key) {
        //Guardar datos iniciales
        this.currentScene = scene;
        this.currentX = x;
        this.currentY = y;
        this.player = player;
        this.key = key;

        if (!this.container) {
            this.container = scene.add.container(x, y).setDepth(1000);
            this.container.setVisible(this.isVisible);
        }
        this.renderInventory(scene, this.container, player, 1, this.key);
    }

    /*
    Método que enseña en inventario en las interfaces de crafteo
    */
    renderCraft(scene, x, y) {
        const container = scene.add.container(x, y);
        container.setDepth(1000);
        this.renderInventory(scene, container, null, 2, false, true);
        return container;
    }

    /*
    Método que construye la cuadrícula del inventario y maneja los clics a los objeyos que se encuentran en él
    */
    renderInventory(scene, container, player, scale, eatenFood = false, isCrafting = false) {
        //Sirve para que se actualice mientras se renderiza el inventario
        if (!eatenFood) container.removeAll(true);
        if (!isCrafting) {
            const bg = scene.add.rectangle(0, 0, 425, 425, 0x000000, 1).setOrigin(0).setScale(0.53 * scale);
            container.add(bg);
        }   

        const totalCols = 4; //Columnas totales, luego esto se usa para calcular las filas   
        const slotSize = 50 * scale; //Tamaño en píxeles de cada cuadrícula del inventario     
        const separation = 5 * scale; //Separación entre cuadrados      
        
        for (let i = 0; i < this.slots.length; i++) {
            const bloqueado = this.blockedSlots[i];
            //Guardamos cada objeto
            let item = this.slots[i];

            //Calculamos las filas y las columnas de la cuadrícula del inventario
            let col = i % totalCols;
            const row = Math.floor(i / totalCols); //Math.floor: aproxima decimales
            let posX = separation + col * (slotSize + separation);
            let posY = separation + row * (slotSize + separation);

            const slotVisual = scene.add.rectangle(posX, posY, slotSize, slotSize, bloqueado? 0x555555:0xffffff, 1).setOrigin(0);
            if (isCrafting) slotVisual.setAlpha(0.75);
            slotVisual.setInteractive();
            container.add(slotVisual); 
            //Si el item existe indicamos su imagen y cantidad
            if (item !== null) {
                const itemIcono = scene.add.image(posX + slotSize / 2, posY + slotSize / 2, item.id);
                itemIcono.setDisplaySize(slotSize * 0.8, slotSize * 0.8).setInteractive();
                container.add(itemIcono);

                itemIcono.on("pointerdown", (pointer) => {
                    if (pointer.rightButtonDown()) {
                    if (player) {
                        if (player.equippedItem && player.equippedItem.slotIndex === i) {
                            player.equippedItem = null;
                            player.bonusAttack = 0;
                            player.updateEquipedItem();
                        }
                        if (player.equippedArmor && player.equippedArmor.slotIndex === i) {
                            player.equippedArmor = null;
                            player.bonusDefense = 0;
                            player.updateArmor();
                        }
                    }

                    if (this.slots[i].durability === undefined) {
                        this.currentScene.dropItemFromInventory(this.slots[i].id, this.currentX, this.currentY + 80, this.slots[i].quantity);
                    }
                    this.slots[i] = null;
                    this.renderInventory(scene, container, player, scale, false, isCrafting);
                    return;
                }

                const itemInfo = this.ITEM_ENCYCLOPEDIA[item.id];

                if (itemInfo.type === "food") { //Si el objeto es comida se consume 
                    const puntosComida = itemInfo.foodPoints; 
                    scene.stats.increaseHunger(puntosComida); 
                    //Quitamos 1 del alimento comido y se actualiza el inventario
                    this.removeItemBySlot(i, 1);
                    this.renderInventory(scene, container, player, scale, true);
                }
                else if (player) {
                    player.equipItemFromInventory(item.id, i); //Equipar un objeto
                }          
                });

                //Texto que indica la cantidad de los objetos 
                if (item.quantity >= 1) {
                    const textoCantidad = scene.add.text(
                        posX + slotSize - 2, 
                        posY + slotSize - 2, 
                        item.quantity.toString(), 
                        { font: '20px Arial', fill: '#000000' }
                    ).setOrigin(1, 1);
                    container.add(textoCantidad);
                }
            }

            if (bloqueado)
            {
                const pulga = scene.add.image(posX + slotSize / 2, posY + slotSize / 2, 'tick');
                pulga.setDisplaySize(slotSize * 0.4, slotSize * 0.4); 
                container.add(pulga);
            }
        }
    }

    //Abre y cierra el inventario cuando el jugador pulsa la tecla E
    showInventory(scene, x, y, player, key) {
        this.isVisible = !this.isVisible;
       if (this.container) {
            this.container.destroy();
            this.container = scene.add.container(x, y).setDepth(1000);
        }
        this.render(scene, x, y, player, key);
        this.container.setVisible(this.isVisible);
    }

    /*
    Método que hace que el inventario siga al objeto del cual es contenedor
    */
    updatePosition(x, y) {
        this.currentX = x;
        this.currentY = y;
        if (this.container) {
            this.container.x = x;
            this.container.y = y;
        }
    }

    /*
    Método que sirve para renderizar tanto el inventario como el cofre, la función que se le pasa como parámetro mueve los objetos 
    a un lado u otro dependiendo de si es el inventario o el almacén (por eso se parece tanto al render de la escena principal)
    */
    renderUI(scene, x, y, onSlotClick) {
        const container = scene.add.container(x, y);
        container.setDepth(1000);

        const totalCols = 4; //Columnas totales, luego esto se usa para calcular las filas   
        const slotSize = 75; //Tamaño en píxeles de cada cuadrícula del inventario     
        const separation = 5; //Separación entre cuadrados      

        
        for (let i = 0; i < this.slots.length; i++) {
            const bloqueado = this.blockedSlots[i];
            //Guardamos cada objeto
            let item = this.slots[i];

            //Calculamos las filas y las columnas de la cuadrícula del inventario
            let col = i % totalCols;
            const row = Math.floor(i / totalCols); //Math.floor: aproxima decimales
            let posX = separation + col * (slotSize + separation);
            let posY = separation + row * (slotSize + separation);

            const slotVisual = scene.add.rectangle(posX, posY, slotSize, slotSize, bloqueado? 0x555555:0xffffff, 1).setOrigin(0).setAlpha(0.75);
            slotVisual.setInteractive();
            container.add(slotVisual); 
            //Si el item existe indicamos su imagen y cantidad
            if (item !== null) {
                const itemIcono = scene.add.image(posX + slotSize / 2, posY + slotSize / 2, item.id);
                itemIcono.setDisplaySize(slotSize * 0.8, slotSize * 0.8).setInteractive();
                container.add(itemIcono);

                itemIcono.on("pointerdown", () => {
                    if (onSlotClick) onSlotClick(i);
                });

                if (item.quantity >= 1) {
                    const textoCantidad = scene.add.text(
                        posX + slotSize - 2, 
                        posY + slotSize - 2, 
                        item.quantity.toString(), 
                        { font: '20px Arial', fill: '#000000' }
                    ).setOrigin(1, 1);
                    container.add(textoCantidad);
                }
            }
        }
        return container;
    }

    removeItemBySlot(slotIndex, amount) {
        if (!this.slots[slotIndex]) return false;
        this.slots[slotIndex].quantity -= amount;
        if (this.slots[slotIndex].quantity <= 0) {
            this.slots[slotIndex] = null;
        }
        return true;
    }

    //Método contrario a addItemFromInventory, añade un objeto/stack que estaba en el cofre del almacén
    addItemFromChest(chestItem){    
        const itemInfo = this.ITEM_ENCYCLOPEDIA[chestItem.id];
        if (!itemInfo) return 0;

        const maxStack = itemInfo.stackable ? (itemInfo.maxStack || 30) : 1;
        let remaining = chestItem.quantity;

        if (itemInfo.stackable) {
            for (let i = 0; i < this.slots.length && remaining > 0; i++) {
                const slot = this.slots[i];

                if (slot !== null && !this.blockedSlots[i] && slot.id === chestItem.id && slot.quantity < maxStack) {
                    const spaceAvailable = maxStack - slot.quantity;
                    const amountToAdd = Math.min(remaining, spaceAvailable);

                    slot.quantity += amountToAdd;
                    remaining -= amountToAdd;
                }
            }
        }

        let hasSpace = true;
        while (remaining > 0 && hasSpace) {
            const emptySlot = this.findEmptySlot();
            if (emptySlot === -1) {
                hasSpace = false;
            } else {
                const amountToAdd = Math.min(remaining, maxStack);
                const newItem = { id: chestItem.id, quantity: amountToAdd };
                if (chestItem.durability !== undefined) {
                    newItem.durability = chestItem.durability;
                }

                this.slots[emptySlot] = newItem;
                remaining -= amountToAdd;
            }
        }

        return chestItem.quantity - remaining;
    }

    hasSpaceFor(itemId) {
        if (!this.ITEM_ENCYCLOPEDIA) return false;

        const iteminfo = this.ITEM_ENCYCLOPEDIA[itemId];
        const hasExistingStack = this.slots.some(
            slot => slot !== null && slot.id === itemId && iteminfo && iteminfo.stackable && slot.quantity < iteminfo.maxStack
        );
        if (hasExistingStack) return true;
        return this.findEmptySlot() !== -1;
    }

}