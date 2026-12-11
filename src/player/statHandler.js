/*Clase que modifica los valores de las estadisticas de supervivencia*/

import StatBar from "./barUIHandler.js"
import Camera from "./camera.js"
import{WALK_SPEED, RUN_SPEED} from "./playerManager.js"

const HUNGER = 100;
const HYGIENE = 100;
const SLEEPYNESS = 100;

const BAR_Y = 350;   // parte de abajo de las barras
const BAR_W = 20;
const BAR_H = 150;

//para controlar como de rapido o lento se quite
const hungerRate = 0.25;
const sleepRate = 0.10;
const hygieneRate = 0.18;
const hpLossRate = 5; 
const timer = 2000;

export default class statHandler
{
    constructor(scene, player){
        this.Player = player;

        this.hunger = HUNGER;
        this.hygiene = HYGIENE
        this.sleepyness = SLEEPYNESS;

        this.maxHunger = HUNGER;
        this.maxHygiene = HYGIENE;
        this.maxSleepyness = SLEEPYNESS;
        this.defense = this.Player.playerDefense;
        this.cam = Camera;
        this.scene = scene;
        this.walkSpeed = WALK_SPEED;
        this.runSpeed = RUN_SPEED;

        this.wait = timer; //tiempo que espera entre cada pulga
        this.timer = 0;
        this.Inventory = scene.psyInventory;
        this.hungerBar = new StatBar(this.scene, 780, BAR_Y, BAR_W, BAR_H, 0xE67E22, true).setScrollFactor(0).setDepth(200); //barra de hunger
        scene.add.image(780 + BAR_W / 2, BAR_Y+5, "hunger").setOrigin(0.5, 1).setScrollFactor(0).setDepth(1000).setScale(2.15);

        this.hygienetBar = new StatBar(this.scene, 755, BAR_Y, BAR_W, BAR_H, 0x5b94e0, true).setScrollFactor(0).setDepth(200); //barra de higiene
        scene.add.image(755 + BAR_W / 2, BAR_Y+5, "hygiene").setOrigin(0.5, 1).setScrollFactor(0).setDepth(1000).setScale(2.15);

        this.sleepynessBar = new StatBar(this.scene, 730, BAR_Y, BAR_W, BAR_H, 0x908f9a, true).setScrollFactor(0).setDepth(200); //barra de sueño
        scene.add.image(730 + BAR_W / 2, BAR_Y+5, "sleep").setOrigin(0.5, 1).setScrollFactor(0).setDepth(1000).setScale(2.15);

    }
        
    preUpdate(t, dt){
        this.timer += dt;
        const s = dt / 1000; // pasamos dt a segundos
        if(this.hunger > 0)
            this.hunger -= s * hungerRate;
        if(this.hygiene > 0)
            this.hygiene -= s * hygieneRate;
        if(this.sleepyness > 0)
            this.sleepyness -= s * sleepRate;
        
        this.hungerBar.updateBar(this.hunger, this.maxHunger);
        this.hygienetBar.updateBar(this.hygiene, this.maxHygiene);
        this.sleepynessBar.updateBar(this.sleepyness, this.maxSleepyness);
        
        //si llega a 0 , empieza a quitar vida
        if(this.hunger <= 0)
        {
            this.Player.currentLife -= s * hpLossRate;
            this.Player.lifeBar.updateBar(this.Player.currentLife, this.Player.maxLife);
            //efecto de flasheo en pantalla
            this.scene.cam.flash(dt)
        }
        //si llega a 0 cambia vel de correr
        if (this.sleepyness <= 0)
        {
            this.Player.speed = 125;
            this.Player.runSpeed = 300;
        }
        else this.Player.runSpeed = this.runSpeed;
        
        //si llega a 0 disminuye defensa
        if (this.hygiene <= 0)
        {
            this.Player.playerDefense = Math.max(1, this.defense / 2);

            if (this.timer > this.wait){
            this.timer = 0;
            this.Inventory.blockInventory();
            }
        }
        else 
        {
            //desbloquear inventario y reset timer cuando recupere higiene
            this.timer = 0;
            this.Inventory.unblockInventory();
            this.Player.playerDefense = this.defense; 
        }

        if (this.Player.isDead())
        {
            this.timer = 0;
            this.hunger = HUNGER;
            this.hygiene = HYGIENE
            this.sleepyness = SLEEPYNESS;
            //this.Inventory.unblockInventory();
        }
    }

    //abre panel(stats) y manda los stats a este
    openPanel() {
        this.scene.scene.pause("main");
        this.scene.scene.launch("stats", { stats: this, player: this.Player });
    }

    resetSleepyness(currentLvl) {
        if (this.sleepyness < 50) {
            if (currentLvl === 1) {
                this.sleepyness = SLEEPYNESS - 20;
            }
            else if (currentLvl === 2) {
                this.sleepyness = SLEEPYNESS - 10;
            }
            else if (currentLvl === 3) {
                this.sleepyness = SLEEPYNESS;
            }
        }
        this.scene.sound.play('sleepSound', { volume: 0.5 });
    }

    increaseHygiene(currentLvl) {
        if (this.hygiene < 50) {
            if (currentLvl === 1) {
                this.hygiene = HYGIENE - 20;
            }
            else if (currentLvl === 2) {
                this.hygiene = HYGIENE - 10;
            }
            else if (currentLvl === 3) {
                this.hygiene = HYGIENE;
            }
        }
        this.scene.sound.play('hygieneSound', { volume: 0.5 });
        this.Player.flashTint(0x5b94e0, 1500, 1500);
    }

    increaseHunger(amount) {
        this.hunger = Math.min(this.maxHunger, this.hunger + amount);
        this.scene.sound.play('eatSound', { volume: 0.5 });
    }

    increaseHygiene(amount) {
        this.hygiene = Math.min(this.maxHygiene, this.hygiene + amount);
        this.scene.sound.play('hygieneSound', { volume: 0.5 });

        this.Player.flashTint(0x5b94e0, 1000, 1500);
    }

    increaseSleep(amount) {
        this.sleepyness = Math.min(this.maxSleepyness, this.sleepyness + amount);
        this.scene.sound.play('sleepSound', { volume: 0.5 });
    }
}
