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
        this.key = "ghost"; // tipo de enemigo para el drop de items
        this.group = itemGroup; // grupo de fisicas de los items

    }
    preUpdate(t, dt)
    {
        super.preUpdate(t, dt);
 
        const x = this.body.velocity.x;
        const y = this.body.velocity.y;
        
        //TODO: animación del fantasma
        
        if(Math.abs(x) > Math.abs(y))
        {
            if(x>0)
            this.play('ghostRight', true);
            else 
            this.play('ghostLeft', true);
        }
        else if(y > 0)
        {
            this.play('ghostDown', true);
        }
        else 
        {
            this.play('ghostUp', true);
        }

        this.anims.timeScale = this.status.state === 'CHASE' ? 1.7 : 1;
        
    }

}
