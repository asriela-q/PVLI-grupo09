/*
Clase del enemigo perro
Hereda de atributos Enemy y usa Patrol como comportamiento
*/

import Enemy from "../enemy/enemy.js"
import Patrol from "../enemy/patrol.js"

export default class Dog extends Enemy {
    constructor(scene, x, y, player, itemGroup, patrolPoints)
    {   const texture = 'dog';
        const vel = 200;
        const chaseVel = 400;
        const damage = 20;
        const attackRange = 30;
        const defense = 12;
        const life = 150;
        const cooldown = 1500;


        super(scene, x, y, texture, vel, chaseVel, damage, defense, life, cooldown, player,attackRange);
 
        // Comportamiento
        this.status = new Patrol(this, 200, 400, patrolPoints = [
            { x: x,       y: y },
            { x: x + 300, y: y },
            { x: x + 300, y: y + 250 },
            { x: x,       y: y + 250 },
        ]);
 
        //this.scene.physics.add.collider(this, this.player, () => this.attack());
        this.key = "dog"; // tipo de enemigo para el drop de items
        this.group = itemGroup; // grupo de fisicas de los items

        //animacion ataque
        this.attackAnim = 'dogA';
        this.walkFrameSize = 192;
        this.attackFrameSize = 288;

        this.attacking = false;
        //esto es para que no salte de sitio al cambia entre caminar y atacar, el tamaño del spritesheet del ataque es mas grande que el de andar
        // this.attackOffset = (288 - 192) / 2;
        // this.on('animationcomplete', (anim) => {
        //     if (anim.key.startsWith('dogA')) this.endAttack();
        // });
    }

    
    preUpdate(t, dt)
    {
        super.preUpdate(t, dt);

        if (this.attacking) return;
 
        let x = this.body.velocity.x;
        let y = this.body.velocity.y;
        const stop = Math.abs(x) < 1 && Math.abs(y) < 1;

        // si está parado, la dirección es hacia el jugador
        if (stop) {
            x = this.player.x - this.x;
            y = this.player.y - this.y;
        }

        let dir;
        if (Math.abs(x) > Math.abs(y)) dir = x > 0 ? 'Right' : 'Left';
        else dir = y > 0 ? 'Down' : 'Up';

        if (stop) {
            // quieto mirando al jugador
            const primerFrame = { Left: 0, Right: 5, Down: 10, Up: 15 };
            this.anims.stop();
            this.setTexture('dog', primerFrame[dir]);
        }
        else {
            this.play('dog' + dir, true);
            this.anims.timeScale = this.status.state === 'CHASE' ? 1.7 : 1;
        }
    }

}
