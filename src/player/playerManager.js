/*
Clase que maneja todo lo relacionado con el jugador, desde el movimiento hasta los atributos como
sueño, hambre, estamina, etc.
*/

import StatsBar from "./barUIHandler.js";
import Camera from "./camera.js";
// constantes de velocidad:
export const RUN_SPEED = 270; // velocidad al correr
export const WALK_SPEED = 150; // velocidad al caminar

const INTERACT_RANGE = 80; // rango para interactuar con objetos

// constantes de estamina:
const RECOVERY_CD = 1.5; // segundos de espera antes de recuperar estamina tras dejar de correr
const EXHAUST_CD = 4; // segundos de espera si la estamina llegó a 0 (más largo)

const baseAttack = 15; // ataque base
export const baseDefense = 15; // defensa base

const BARRA_X = 130;
const BARRA_Y = 20;


export default class Psy extends Phaser.GameObjects.Container {

    constructor(scene, x, y, texture, inventory, key){
        super(scene, x, y, []);
        //Al ser un contenedor hay que añadir el sprite por separado
        this.sprite = this.scene.add.sprite(0, 0, texture);
        // this.scene = scene;
        this.add(this.sprite);
        this.inventory = inventory;
        this.key = key;

        this.equipedItem = this.scene.add.sprite(20, 0, undefined); 
        this.equipedItem.setOrigin(0.5, 0.5).setScale(0.5, 0.5); //Pivote del arma con respecto al jugador
        this.add(this.equipedItem);
        
        this.armorSprite = this.scene.add.sprite(0, 40, undefined);
        this.armorSprite.setVisible(false); // Oculta por defecto al empezar
        this.add(this.armorSprite);

        this.torchTimer = 0; //Acumulador de tiempo para gastar durabilidad de la antorcha

        this.scene.add.existing(this); // Nos añadimos a la escena para ser mostrados
        this.scene.physics.add.existing(this); // Le añadimos físicas al jugador
        this.body.setAllowGravity(false); // Así el jugador no cae por la gravidad de la física

        this.body.setSize(70, 50); // ancho y alto del collider
        this.body.setOffset(-40, 50);

        //Qué lleva el jugador en la mano
        this.equippedItem = null;
        this.updateEquipedItem(); //Al principio no llevará nada

        this.cursors = this.scene.input.keyboard.createCursorKeys(); // Añadimos las flechas al input

        // movimiento:
        // añadimos las teclas para el input
        this.up = this.scene.input.keyboard.addKey('W');
        this.left = this.scene.input.keyboard.addKey('A');
        this.down = this.scene.input.keyboard.addKey('S');
        this.right = this.scene.input.keyboard.addKey('D');
        this.run = this.scene.input.keyboard.addKey('SHIFT');
        this.openInventory = this.scene.input.keyboard.addKey('E');
        this.interactKey = this.scene.input.keyboard.addKey('F');
        this.saveKey = this.scene.input.keyboard.addKey('G');
        this.statKey = this.scene.input.keyboard.addKey('TAB');

        this.scene.input.on("pointerdown", (pointer) => {
            if(pointer.leftButtonDown() && !inventory.isVisible) {
                if (this.equippedItem && (this.equippedItem.type === "pick" || this.equippedItem.type === "axe" || this.equippedItem.type === "shovel")) {
                    this.performAction(); 
                } 
                else if(this.equippedItem === null || this.equippedItem.type === "weapon") {
                    this.attack();
                }
            }
            else if (pointer.rightButtonDown() && !inventory.isVisible) {
                this.equippedItem = null;
                this.bonusAttack = 0;
                this.updateEquipedItem();
            }
        })

        // variables de movimiento
        this.moveDir = new Phaser.Math.Vector2(0, 0); // dirección de movimiento del jugador
        this.speed = WALK_SPEED; // velocidad del player (la inicializamos a la de caminar)
        this.isRunning = false; // detecta si 

        this.runSpeed = RUN_SPEED;
        this.walkSpeed = WALK_SPEED;

        // estamina:
        this.maxStamina = 5; // segundos que puede correr el jugador (estamina máxima)
        this.staminaRecovery = 1; // multiplicador del recovery time de la stamina según los buffs de la armeria
        this.currentStamina = this.maxStamina; // estamina actual del jugador
        this.recoveryTimer = 0; // segundos que faltan para que empiece a recuperarse la estamina (cooldown)
        this.isExhausted = false; // true si la estamina llegó a 0 y aún no ha pasado el cooldown largo

        // variables con la vida
        this.maxLife = 100;
        this.currentLife = this.maxLife; //Cuando creamos al jugador su vida es la máxima

        // inventario y UI
        this.inventory.render(this.scene, x + 20, y, this);
        this.lifeBar = new StatsBar(this.scene, BARRA_X, BARRA_Y, 152, 25, 0xc14f4f).setScrollFactor(0).setDepth(200); //barra de vida
//         scene.add.image(BARRA_X - 35 , BARRA_Y - 5, "vida").setOrigin(0, 0).setScrollFactor(0).setDepth(1000).setScale(0.25);
//         this.staminaBar = new StatsBar(this.scene, BARRA_X, BARRA_Y * 2.5, 150, 25, 0xe5c57e).setScrollFactor(0).setDepth(200); // barra de estamina
//         scene.add.image(BARRA_X - 35, BARRA_Y * 2.5 - 5, "stamina").setOrigin(0, 0).setScrollFactor(0).setDepth(1000).setScale(0.25);
        scene.add.image(BARRA_X - 35 , BARRA_Y - 5, "life").setOrigin(0, 0).setScrollFactor(0).setDepth(1000).setScale(1.55);
        this.staminaBar = new StatsBar(this.scene, BARRA_X, BARRA_Y * 2.7, 152, 25, 0xe5c57e).setScrollFactor(0).setDepth(200); // barra de estamina
        scene.add.image(BARRA_X - 35, BARRA_Y*2.7-5, "stamina").setOrigin(0, 0).setScrollFactor(0).setDepth(1000).setScale(1.55);

        // estadísticas del player
        this.playerAttack = baseAttack;
        this.attackSpeed = 1; // multiplicador de la vel de atk
        this.bonusAttack = 0;
        this.playerDefense = baseDefense;
        this.bonusDefense = 0;
        this.equippedArmor = null;

        // variables de acción
        this.facingDirection = "right"; //Dirección del último movimiento;
        this.isPerformingAction = false;

        this.deathStone = undefined; // lápida del jugador
        this.auraOrbs = 0; // orbes recogidos por el jugador
        this.isBathing = false;
        
        //this.body.setImmovable(true); //para que no pueda ser empujado 
        this.cam = Camera;
    }

    // método que gestiona las acciones del jugador mediante el input del usuario
    inputHandler(){
        if (this.isBathing) {
            this.body.setVelocity(0, 0);
            this.moveDir.set(0, 0);
            if (this.walkSound && this.walkSound.isPlaying) {
                this.walkSound.stop();
            }
            return;
        }
        const inventoryOpen = this.inventory.isVisible; // detecta si el inventario se abre o no
        this.moveDir.set(0, 0); // hacemos reset del vector a 0,0

        // si el inventario está abierto, ignora cualquier tipo de input relacionado con moverse
        if (!inventoryOpen) {
            // vertical
            if (this.up.isDown) {
                this.moveDir.y = -1;
                this.facingDirection = "up";
            }
            else if (this.down.isDown) {
                this.moveDir.y = 1;
                this.facingDirection = "down";
            }
            // horizontal
            if (this.right.isDown) {
                this.moveDir.x = 1;
                this.facingDirection = "right";
            }
            else if (this.left.isDown) {
                this.moveDir.x = -1;
                this.facingDirection = "left";
            }
        }

        if (!this.walkSound) {
            this.walkSound = this.scene.sound.add('playerWalkSound', { volume: 0.3, loop: true });
        }
        const isMoving = this.moveDir.x !== 0 || this.moveDir.y !== 0; // true si se mueve en alguna de las dos direcciones (x o y), false si no se mueve para nada
        if (isMoving) {
            if (!this.walkSound.isPlaying) {
                this.walkSound.play();
            }
        } else {
            if (this.walkSound.isPlaying) {
                this.walkSound.stop();
            }
        }
        this.isRunning = isMoving && this.run.isDown && this.currentStamina > 0 && !this.isExhausted; // será true si se cumplen todas las condiciones para q pueda correr
        this.speed = this.isRunning ? this.runSpeed : this.walkSpeed; // si isRunning es true, speed será igual a la velocidad de correr

        // normalizamos el vector y aplicamos el .scale() (multiplica el vector por el valor de scale, asiq ya le aplicamos la velocidad directamente y la metemos en el setVelocity)
        this.moveDir.normalize().scale(this.speed);
        this.body.setVelocity(this.moveDir.x, this.moveDir.y);
    }
    
    animationManager()
    {
        this.moveDir.normalize().scale(this.speed);
        // animaciones
        if (this.moveDir.x !== 0 || this.moveDir.y !== 0) {
            if (this.facingDirection === "left")       this.sprite.play('psyLeft', true);
            else if (this.facingDirection === "right") this.sprite.play('psyRight', true);
            else if (this.facingDirection === "up")    this.sprite.play('psyUp', true);
            else this.sprite.play('psyDown', true);
        }
        else {
         if (this.facingDirection === "left")       this.sprite.play('psyIdleL', true);
            else if (this.facingDirection === "right") this.sprite.play('psyIdleR', true);
            else if (this.facingDirection === "up")    this.sprite.play('psyIdleB', true);
            else this.sprite.play('psyIdleF', true);
        }
         this.sprite.anims.timeScale = this.isRunning ? 2:1;

    }

    // método para gestionar la stamina del jugador
    staminaManager(dt){
        const s = dt / 1000; // pasamos dt a segundos

        // comprobamos si el jugador está corriendo
        if (this.isRunning) {
            // drenamos la estamina mientras corremos y reiniciamos el cooldown de recuperación
            this.currentStamina -= s;
            this.recoveryTimer = RECOVERY_CD;

            // si se acaba la stamina empezamos el cooldown de exhausted (cooldown mas largo)
            if (this.currentStamina <= 0) {
                this.currentStamina = 0;
                this.isExhausted = true; // variable que no permite que el jugador corra mientras sea true
                this.recoveryTimer = EXHAUST_CD; // ponemos el timer al cooldown largo (cuando stamina = 0)
            }
        }
        // si caminamos mientras el cooldown siga en pie, lo vamos restando (se va agotando el cooldown y cuando sea = 0 podremos correr de nuevo)
        else if (this.recoveryTimer > 0) this.recoveryTimer -= s;
        else {
            this.isExhausted = false;
            // vamos recuperando estamina (para no pasarnos usamos el min entre el maximo y la actual)
            this.currentStamina = Math.min(this.maxStamina, this.currentStamina + s * this.staminaRecovery);
        }

        this.staminaBar.updateBar(this.currentStamina, this.maxStamina);
    }

    // metodo q devuelve si el jugador esta muerto (true) o no
    isDead(){
        return this.currentLife <= 0;
    }

    revive(xBase, yBase){
        this.currentLife = this.maxLife; // lo curamos por completo
        this.currentStamina = this.maxStamina; // recuperamos toda la stamina

        //Le quitamos a Psy el objeto que tenía equipado y la armadura
        this.equippedItem = null;
        this.updateEquipedItem();
        this.bonusAttack = 0;
        this.equippedArmor = null; 
        this.bonusDefense = 0;
        this.updateArmor();
        // ponemos al jugador de nuevo en la base
        this.x = xBase;
        this.y = yBase;
    }

    preUpdate(t, dt){
        // lógica de psy
        this.sprite.preUpdate(t, dt);

        if (Phaser.Input.Keyboard.JustDown(this.interactKey) && !this.inventory.isVisible)
            this.checkInteractable();

        this.inputHandler();
        this.staminaManager(dt);
        this.animationManager();
        this.inventory.updatePosition(this.x + 20, this.y);
        if(Phaser.Input.Keyboard.JustDown(this.openInventory)) {
            this.inventory.showInventory(this.scene, this.x + 20, this.y, this, this.key);
        }
        if(Phaser.Input.Keyboard.JustDown(this.saveKey)) this.scene.saveGame();
        if(Phaser.Input.Keyboard.JustDown(this.statKey)) this.scene.stats.openPanel(); 
        
        this.lifeBar.updateBar(this.currentLife, this.maxLife);
        if (this.currentLife <= this.maxLife / 3)
        {
            this.scene.cam.flash(dt);
        }

        if (this.torchLight) {
            this.torchLight.setPosition(this.x, this.y);
        }
        if (this.equippedItem && this.equippedItem.type === "torch") {
            this.torchTimer += dt;
    
            if (this.torchTimer >= 1000) {
                this.torchTimer -= 1000;
                this.useTool(); //Resta durabilidad y la desequipa y destruye si llega a 0 
        
                //Si el inventario está abierto, refrescamos para que desaparezca al romperse
                if (!this.equippedItem && this.inventory.isVisible) {
                    this.inventory.render(this.scene, this.inventory.currentX, this.inventory.currentY, this);
                }
            }
        }
    }

    checkInteractable(){
        const objects = this.scene.interactGroup.getChildren();
        let newDepth = -1;
        let intObject = null; // el objeto q elegimos para interactuar
        let minDist = INTERACT_RANGE; // distancia del objeto mas cercano

        if (objects.length < 1) return; // si no hay objetos return

        for (let i = 0; i < objects.length; i++){
            // calculamos la distancia entre el jugador y el objeto
            const objectDist = Phaser.Math.Distance.Between(this.x, this.y, objects[i].x, objects[i].y);

            if (objectDist < minDist && objects[i].depth > newDepth){ 
                intObject = objects[i];
                minDist = objectDist;

                if (i != 0 && objects[i-1].depth < objects[i].depth) {
                    newDepth = objects[i].depth;
                }
            }
        }

        if (intObject && intObject.interact) intObject.interact();
    }

    collectItem(player, item){ //El atributo del player aunque no se use en el método, a la hora de llamar al método hace falta
        const collected = this.inventory.addItemToInventory(item.itemId);
        if(collected) { //Si se ha podido recolectar el objeto
            item.destroy(); //Si el jugador recoge el objeto se destruye del mapa
        }
    }

    addOrbs(num){
        this.auraOrbs += num;
    }

    takeDamage(damageAmount) {
        let totalDefense = this.playerDefense + this.bonusDefense;
        let totalDamage = damageAmount - totalDefense;
        totalDamage = Math.max(1, totalDamage); //Esto es para que si por lo que sea sale que el daño es negativo hacer 1 de daño
        this.currentLife -= totalDamage;
        this.damageArmor();
        this.scene.sound.play('hurtPsy', { volume: 0.3 });
        this.flashTint(0xff3333, 100, 200);

        if(this.currentLife <= 0)
        {
            this.currentLife = 0; //Se evita que tomen valores negativos
            this.inventory.unblockInventory();
        }
        this.lifeBar.updateBar(this.currentLife, this.maxLife);
    }

    /*
    Método que maneja la lógica de ataque de Psy.
    Este método también manejará la animación de ataque cuando exista
    */
    attack(){
        if (this.isPerformingAction) return;

        const alcance = 30;
        const ancho = 60;
        const alto = 40;
        let posAttackX = this.x, posAttackY = this.y, colliderHeight = ancho, colliderWidth = alto; 

        const vertical = this.facingDirection === 'up' || this.facingDirection === 'down';
        if (vertical) [colliderWidth, colliderHeight] = [colliderHeight, colliderWidth];
        
        //Miramos la última dirección del jugador y colocamos el collider en función de ello
        if (this.facingDirection === 'right') {
            posAttackX = this.x + 50;
            posAttackX = this.x + alcance;
        } else if (this.facingDirection === 'left') {
            posAttackX = this.x - 50;
            posAttackX = this.x - alcance;
        } else if (this.facingDirection === 'up') {
            posAttackY = this.y - 50;
            posAttackY = this.y - alcance;
        } else if (this.facingDirection === 'down') {
            posAttackY = this.y + 50;
            posAttackY = this.y + alcance;
        }

        if (!this.equippedItem || this.equippedItem.type === "weapon") {
            this.isPerformingAction = true;
            let haGolpeado = false;
            //Creamos el collider del arma
            let attackCollider = this.scene.add.zone(posAttackX, posAttackY, colliderWidth, colliderHeight);
            this.scene.physics.add.existing(attackCollider);
            attackCollider.body.setAllowGravity(false);
            this.scene.sound.play('playerAttackSound', { volume: 0.5 });

            //Si hay un enemigo con la capacidad de ser atacado le resta vida
            if(this.scene.enemiesGroup) {
                this.scene.physics.add.overlap(attackCollider, this.scene.enemiesGroup, (hitbox, enemy)=>{
                    if(enemy.takeDamage) {
                        let totalAttack = this.playerAttack + this.bonusAttack; 
                        enemy.takeDamage(totalAttack);
                        if (!haGolpeado && this.equippedItem) {
                            haGolpeado = true; 
                            this.useTool();
                        }
                    }
                }, null, this);
            }

            //El collider desaparece después de un cooldown
            this.scene.time.delayedCall(150 / this.attackSpeed, () => {
                attackCollider.destroy();
                this.isPerformingAction = false;
            });
        }
    }

    performAction(){
        if (this.isPerformingAction) return;

        let posColliderX = this.x, posColliderY = this.y, colliderHeight = 50, colliderWidth = 70; 

        //Miramos la última dirección del jugador y colocamos el collider en función de ello
        if (this.facingDirection === 'right') {
            posColliderX = this.x + 50;
        } else if (this.facingDirection === 'left') {
            posColliderX = this.x - 50;
        } else if (this.facingDirection === 'up') {
            posColliderY = this.y - 50;
        } else if (this.facingDirection === 'down') {
            posColliderY = this.y + 50;
        }

        this.isPerformingAction = true;
        let haGolpeado = false; //Bandera para gastar solo 1 punto de durabilidad por golpe

        let toolZone = this.scene.add.zone(posColliderX, posColliderY, colliderWidth, colliderHeight);
        this.scene.physics.add.existing(toolZone);
        toolZone.body.setAllowGravity(false);

        if (this.scene.resourcesGroup) {
            this.scene.physics.add.overlap(toolZone, this.scene.resourcesGroup, (hitbox, resource) => { 
                if (!this.equippedItem) return;
                // Comprueba si el recurso acepta esa herramienta y le resta vida
                if (resource.hit && resource.hit(this.equippedItem.type)) {
                    if (!haGolpeado) {
                        haGolpeado = true;
                        this.useTool();
                    }
                }
            }, null, this);
        }

        this.scene.time.delayedCall(150, () => {
            toolZone.destroy();
            this.isPerformingAction = false;
        });
    }

    updateEquipedItem() {
        if (this.equippedItem) {
            this.equipedItem.setTexture(this.equippedItem.id);
            this.equipedItem.displayHeight = 120;
            this.equipedItem.scaleX = this.equipedItem.scaleY;
            this.equipedItem.setVisible(true);
        } 
        else {
            this.equipedItem.setVisible(false);
        }
    }

    equipItemFromInventory(itemId, slotIndex) {
        const itemInfo = this.inventory.ITEM_ENCYCLOPEDIA[itemId];
        if (itemInfo && (itemInfo.type === "weapon" || itemInfo.type === "pick" || itemInfo.type === "shovel" || itemInfo.type === "axe" || itemInfo.type === "torch" || itemInfo.type === "bucket")) {
            //Guardamos el id y su tipo para saber qué puede hacer después
            this.equippedItem = {
                id: itemId,
                type: itemInfo.type,
                slotIndex : slotIndex
            };
            if (itemInfo.type === "weapon") {
                this.bonusAttack = itemInfo.bonusAttack;
            }
            this.scene.sound.play('equipTool', { volume: 0.5 });
        } 
        else if (itemInfo && itemInfo.type === "armor") {
            //Si el jugador hace clic en la misma armadura se la quita
            if (this.equippedArmor && this.equippedArmor.slotIndex === slotIndex) {
                this.equippedArmor = null;
                this.bonusDefense = 0;
            }
            else { //El jugador se equipa una armadura nueva
                this.equippedArmor = {
                     id: itemId,
                    type: itemInfo.type,
                    slotIndex : slotIndex
                }
                this.bonusDefense = itemInfo.bonusDefense;
                this.scene.sound.play('equipTool', { volume: 0.5 });
            }
            this.updateArmor();
        }
        else {
            this.equippedItem = null; //Desequipa si seleccionas algo que no es una herramienta
            this.bonusAttack = 0;
        }
    
        this.updateEquipedItem();
    }

    /*
    Método que comprueba si la herramienta se rompe o no
    */
    useTool(){
        if (!this.equippedItem || this.equippedItem.slotIndex === undefined) return;
        let isBroken = this.inventory.decreaseDurability(this.equippedItem.slotIndex);
        if (isBroken) {
            this.equippedItem = null; 
            this.bonusAttack = 0;
            this.scene.sound.play('toolBreak', { volume: 0.3 });
            this.updateEquipedItem();
        }
    }

    updateArmor() {
        if (this.equippedArmor) {
            this.armorSprite.setTexture(this.equippedArmor.id);
            this.armorSprite.displayHeight = this.sprite.displayHeight * 0.45;
            this.armorSprite.scaleX = this.armorSprite.scaleY;
            this.armorSprite.setVisible(true);
        } else {
            this.armorSprite.setVisible(false);
        }
    }

    damageArmor() {
        if (!this.equippedArmor || this.equippedArmor.slotIndex === undefined) return;
        let isBroken = this.inventory.decreaseDurability(this.equippedArmor.slotIndex);
        if (isBroken) {
            this.equippedArmor = null;
            this.bonusDefense = 0;
            this.updateArmor();
            //Para que la armadura desaparezca del inventario si se rompa con él abierto
            if (this.inventory.isVisible) {
                this.inventory.render(this.scene, this.inventory.currentX, this.inventory.currentY, this);
            }
        }
    }

    flashTint(hexColor, holdTime, fadeTime) {
    // Si ya hay un efecto de tinte en curso, lo detenemos para priorizar el nuevo
    if (this.tintTween) {
        this.tintTween.stop();
    }

    const startColor = Phaser.Display.Color.ValueToColor(hexColor);
    const endColor = Phaser.Display.Color.ValueToColor(0xffffff);

    this.sprite.setTint(startColor.color);

    this.tintTween = this.scene.tweens.addCounter({
        from: 0,
        to: 100,
        delay: holdTime,
        duration: fadeTime,
        onUpdate: (tween) => {
            const val = tween.getValue();
            const current = Phaser.Display.Color.Interpolate.ColorWithColor(startColor, endColor, 100, val);
            this.sprite.setTint(Phaser.Display.Color.GetColor(current.r, current.g, current.b));
        },
        onComplete: () => {
            this.sprite.clearTint();
        }
    });
    }

    movePsy(posX, posY) {
        this.x = posX;
        this.y = posY;
    }
}
