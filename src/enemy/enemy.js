/*
Clase que maneja toda la lógica de ataque y atributos relacionado con el enemigo*/
import StatsBar from "../player/barUIHandler.js";
import Item from "../objectsAndInventory/items.js";

export default class Enemy extends Phaser.GameObjects.Sprite {
constructor(scene, x, y, texture, vel, chaseVel, damage, defense, life, cooldown = 1000, player,range)
{
    super(scene, x, y, texture);
    this.scene.add.existing(this);
    this.scene.physics.add.existing(this);
    this.body.setAllowGravity(false);

    this.patrolVelocity = vel; //velocidad del enemigo
    this.chaseVelocity = chaseVel; //velocidad al perseguir
    this.damage = damage; //daño que hará el enemigo
    this.defense = defense; //defensa del enemigo
    this.currentLife = life; //vida del enemigo
    this.maxLife = life;
    this.player = player;
    this.attackRange = range;
    this.key = null;
    this.group = null; // grupo de fisicas de los objetos

    //para manejar tiempo entre ataques
    this.cooldown = cooldown;

    //para que la animacion de ataque y daño esten sincronizados
    this.hitFrame = 0;
    
    //para manejar ataque(animacion)
    this.attackAnim = null;
    this.walkFrameSize = 0;
    this.attackFrameSize = 0;
    this.attacking = false;
    this.lastAttack = 0;
    this.on('animationcomplete', (anim) => {
        if (this.attackAnim && anim.key.startsWith(this.attackAnim)) this.endAttack();
    });
  
    this.lifeBar = new StatsBar(this.scene, x, y, 100, 25, 0x56F85400).setDepth(200).setScale(0.5); //barra de vida

    //comportamiento del enemigo, lo iniciamos vacio para decirlo que todavia no haga nada
    this.status = null;

    this.itemDrops = scene.cache.json.get("enemyDrops"); // json con los drops de los enemigos
    this.ITEM_ENCYCLOPEDIA = scene.cache.json.get("infoItems");

    this.minRange = 1; // cantidad minima de items
    this.maxRange = 3; // cantidad maxima de items

}

    //método que maneja el cooldown y mirar si puede atacar o no
    canAttack()
    {
        const now = this.scene.time.now
        if (now - this.lastAttack < this.cooldown){
            return false;
        }
        this.lastAttack = now;
        return true;
    }

    //método que gestiona el ataque al jugador
    attack()
    {
        if (!this.canAttack() || this.attacking) return;

        this.player.takeDamage(this.damage);

        // solo hace daño si no tiene animacion
        if (!this.attackAnim) return;

        // dirección hacia el jugador
        const dx = this.player.x - this.x;
        const dy = this.player.y - this.y;
        let dir;
        if (Math.abs(dx) > Math.abs(dy)) dir = dx > 0 ? 'Right' : 'Left';
        else dir = dy > 0 ? 'Down' : 'Up';

        const key = this.attackAnim + dir;
        const anim = this.scene.anims.get(key);
        if (!anim || anim.frames.length === 0) {
            console.warn('Falta la animación de ataque (o no tiene frames):', key);
            return;
        }

        this.attacking = true;
        this.body.setVelocity(0, 0);
        // offset pq el frame de ataque es mas grande que el de caminar
        const off = (this.attackFrameSize - this.walkFrameSize) / 2;
        this.body.setOffset(off, off);
        this.anims.timeScale = 1;
        this.play(this.attackAnim + dir);
    }

    endAttack()
    {
        const d = Phaser.Math.Distance.Between(this.x, this.y, this.player.x, this.player.y);
        if (d <= this.attackRange + 20) this.player.takeDamage(this.damage);

        this.attacking = false;
        this.body.setOffset(0, 0);
        this.lastAttack = this.scene.time.now;   // cooldown desde que acaba
    }

    preUpdate(t, dt){

        super.preUpdate(t,dt);

        if(this.lifeBar)
        {
            this.lifeBar.x = this.x - this.lifeBar.originalWidth * this.lifeBar.scaleX / 2; 
            this.lifeBar.y = this.y - this.displayHeight /2 - 10;
        }

        if (this.attacking) this.body.setVelocity(0, 0);
        else if (this.status) 
        {
            //si tiene algun comportamiento, lo ejecuta
            this.status.preUpdate(t, dt)

            // si está persiguiendo y está cerca ataca 
            const d = Phaser.Math.Distance.Between(this.x, this.y, this.player.x, this.player.y);
            if (this.status.state === 'CHASE' && d <= this.attackRange) {
            this.body.setVelocity(0, 0);
            this.attack();
            }
        }
    }

    //método que gestiona el daño que recibe el enemigo
    takeDamage(recDamage)
    {
        //this.currentLife-=recDamage*(100/(100+this.defense));
        let totalDamage = recDamage - this.defense;
        totalDamage = Math.max(1, totalDamage);
        this.currentLife -= totalDamage;
        if (this.currentLife <= 0)
        {
            this.currentLife = 0
            this.lifeBar.destroy();
            this.lifeBar = null;
            
            this.dropItems();
            this.scene.sound.play('enemyDeath', { volume: 0.6 });
            this.setActive(false).setVisible(false);
            if (this.body) {
                this.body.enable = false;
            }
        }
        else {
            this.lifeBar.updateBar(this.currentLife, this.maxLife);
        }
    }

    // método para la gestión de dropear items
    dropItems(){
        const enemyData = this.itemDrops[this.key];
        console.log(this.key);
        let dataArray = Object.keys(enemyData); // array para poder utilizar la propiedad length pq los json son una mierda y me sale undefined nmo puedo mas, lo q hace el keys es coger los nombres de los objetos dentro del enemigo (los nombres de los items)

        let rng = Math.random() * 100;
        for (let i = 0; i < dataArray.length; i++){
            // detectamos si es un orbe o no
                
            let n = dataArray[i]; // guarda el nombre del objeto para poder buscarlo en el json
            if (enemyData[n].number) return this.player.addOrbs(enemyData[n].number);

            if (rng < enemyData[n].probability) {
                this.itemSpawner(dataArray[i]);
            }
        }

    }

    // metodo auxiliar para spawnear los items y una cantidad random
    itemSpawner(data){
        if (!this.ITEM_ENCYCLOPEDIA[data]) return false;
        let nItems = 1; // valor para los items q son armas/armaduras/key items cualquier cosa menos un resource vamos
        if (this.ITEM_ENCYCLOPEDIA[data].type == "resource"){
            const r = Math.random() * (this.maxRange - this.minRange + 1) + this.minRange; // num entre minRange y maxRange + 1
            nItems = Math.floor(r); // cogemos el entero redondeando hacia abajo
        }

        for (let i = 0; i < nItems; i++)
            this.group.add(new Item(this.scene, this.x, this.y, this.ITEM_ENCYCLOPEDIA[data].texture, data, this.ITEM_ENCYCLOPEDIA).setScale(0.15));
        return true;
    }

    /*
    Método para que los enemigos vuelvan a activarse tras un tiempo (ver cicloDia en mainScene)
    */
    respawn(){
        this.setActive(true).setVisible(true);
        if (this.body) {
            this.body.enable = true;
        }
        this.currentLife = this.maxLife;
        
        this.lifeBar = new StatsBar(this.scene, this.x, this.y, 100, 25, 0x56F85400).setDepth(200); //barra de vida
    }
}