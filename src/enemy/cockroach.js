import Enemy from "../enemy/enemy.js"
import Patrol from "../enemy/patrol.js"

export default class Cockroach extends Enemy { 
constructor(scene, x, y, player, itemGroup, patrolPoints)
    {   const texture = 'cockroach';
        const vel = 200;
        const chaseVel = 400;
        const damage = 25;
        const defense = 60;
        const life = 500;
        const cooldown = 1500;
        const attackRange = 30;


        super(scene, x, y, texture, vel, chaseVel, damage, defense, life, cooldown, player, attackRange);
 
        // Comportamiento
        this.status = new Patrol(this, 200, 400, patrolPoints = [
            { x: x,       y: y },
            { x: x + 300, y: y },
            { x: x + 300, y: y + 250 },
            { x: x,       y: y + 250 },
        ]);
 
        this.key = "cockroach"; // tipo de enemigo para el drop de items
        this.group = itemGroup; // grupo de fisicas de los items

        this.attackAnim = 'roachA';
        this.walkFrameSize = 216;
        this.attackFrameSize = 216;

        this.attacking = false;

        // this.on('animationcomplete', (anim) => {
        //     if (anim.key.startsWith('roachA')) this.endAttack();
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
            const primerFrame = { Left: 16, Right: 0, Down: 8, Up: 24 };
            this.anims.stop();
            this.setTexture('cockroach', primerFrame[dir]);
        }
        else {
            this.play('roach' + dir, true);
            this.anims.timeScale = this.status.state === 'CHASE' ? 1.7 : 1;
        }
    }

}