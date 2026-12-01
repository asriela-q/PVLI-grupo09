/*
Clase del enemigo perro
Hereda de atributos Enemy y usa Patrol como comportamiento
*/

import Enemy from "../enemy/enemy.js"
import Patrol from "../enemy/patrol.js"

export default class Dog extends Enemy {
    constructor(scene, x, y, player, itemGroup, patrolPoints)
    {   const texture = 'dog';
        const vel = 150;
        const chaseVel = 300;
        const damage = 20;
        const defense = 12;
        const life = 150;
        const cooldown = 1500;

        super(scene, x, y, texture, vel, chaseVel, damage, defense, life, cooldown, player);
 
        // Comportamiento
        this.status = new Patrol(this, 200, 400, patrolPoints = [
            { x: x,       y: y },
            { x: x + 300, y: y },
            { x: x + 300, y: y + 250 },
            { x: x,       y: y + 250 },
        ]);
 
        this.scene.physics.add.collider(this, this.player, () => this.attack());
        this.key = "dog"; // tipo de enemigo para el drop de items
        this.group = itemGroup; // grupo de fisicas de los items

    }
    preUpdate(t, dt)
    {
        super.preUpdate(t, dt);
 
        const x = this.body.velocity.x;
        const y = this.body.velocity.y;

        if(Math.abs(x)>Math.abs(y))
        {
            if(x>0)
            this.play('dogRight', true);
            else 
            this.play('dogLeft', true);
        }
        else if(y>0)
        {
            this.play('dogDown', true);
        }
        else 
        {
            this.play('dogUp', true);
        }

        this.anims.timeScale = this.status.state === 'CHASE' ? 1.7 : 1;
        
    }

}
