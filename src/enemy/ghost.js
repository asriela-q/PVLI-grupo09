import Enemy from "../enemy/enemy.js"
import Patrol from "../enemy/patrol.js"

export default class Ghost extends Enemy {
    constructor(scene, x, y, player, itemGroup, patrolPoints)
    {   const texture = 'ghost';
        const vel = 150;
        const chaseVel = 300;
        const damage = 40;
        const defense = 20;
        const life = 300;
        const attackRange = 60;
        const cooldown = 1500;

        super(scene, x, y, texture, vel, chaseVel, damage, defense, life, cooldown, player, attackRange);
 
        // Comportamiento
        this.status = new Patrol(this, 200, 400, patrolPoints = [
            { x: x,       y: y },
            { x: x + 300, y: y },
            { x: x + 300, y: y + 250 },
            { x: x,       y: y + 250 },
        ]);
 
        this.key = "ghost"; // tipo de enemigo para el drop de items
        this.group = itemGroup; // grupo de fisicas de los items

        this.attackAnim = 'ghostA';    
        this.walkFrameSize = 224;
        this.attackFrameSize = 336;

        this.attacking = false;

        // this.on('animationcomplete', (anim) => {
        // if (anim.key.startsWith('ghostA')) this.endAttack();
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
            this.setTexture('ghost', primerFrame[dir]);
        }
        else {
            this.play('ghost' + dir, true);
            this.anims.timeScale = this.status.state === 'CHASE' ? 1.7 : 1;
        }
        
    }

}
