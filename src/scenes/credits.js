const FONT = 'PixelFont';
const FONT_SIZE = '28px';

export default class credits extends Phaser.Scene {
    constructor() {
        super({key: "credits"});
    }

    create() {
        const { width, height } = this.scale;

        let creditsbg = this.add.image(0, 0, "creditsbg").setOrigin(0,0);
        creditsbg.setDisplaySize(800, 600);

        const text = [
            'PSY: PURRS & CRAFTS',
            '',
            'A game developed by Uroboros Studios',
            '',
            'DEVELOPERS:',
            'Celia Garcia Riaza',
            'Diego Martin Gutierrez',
            'Carmen Rosino Vilchez',
            'Hao Zheng',
            '',
            'ASSETS:',
            'Items: Hao Zheng',
            'UI: Sprout Lands by Cup Nooble',
            'Rooms: House Interior by Graduation Cat',
            'Characters: Hao Zheng',
            'Tilemap: Hao Zheng and',
            'Post-Apocalypse by TheLazyStone',
            'Chests: Free RPG Chests by Serial',
            '',
            'SOUNDS:',
            'Assets MD',
            '',
            'MUSIC:',
            'Menu/Credits: "1:00 AM" from Animal Crossing',
            'Game: "Ideal and the Real" from Persona 5',
            '',
            'FONT:',
            'Sprout Lands by Cup Nooble',
            '',
            'BACKGROUNDS:',
            'Menu: saveqwix on Pinterest',
            'Credits: Z3thPr4ct1ceSH on Pinterest',
            'Cooking: slopboresme on Pinterest',
            'Crafting: Ycro_143 on Pinterest',
            'Building: gabrysiapodgrdna on Pinterest',
            'Upgrading: Tash1968 on Pinterest',
            'Chest: idkchry on Pinterest',
            'Armory: kykymberzz on Pinterest',
            '',
            'Made with Phaser 4',
            '',
            'Thank you for playing our game!',
        ];

        // formato del texto (yo he puesto un poco lo que me ha parecido pero se puede cambiar)
        const format = this.add.text(width / 2, height + 50, text.join('\n'), {
            fontFamily: FONT,
            fontSize: FONT_SIZE,
            color: '#ffffff',
            align: 'center',
            lineSpacing: 12
        }).setOrigin(0.5, 0);

        // esto es lo que hace que vaya hacia arriba el texto
        this.tweens.add({
            targets: format,
            y: -format.height - 50,
            duration: 15000,
            ease: 'Linear',
            onComplete: () => this.volver()
        });

        // para salir
        this.input.keyboard.once('keydown-Q', () => this.volver());
        this.input.once('pointerdown', () => this.volver());

        // esto es el texto de "Q to leave" (cuando pongamos un fondo serio hay que ver que se vea pq con la mierda que he puesto yo no se ve yo memeo)
        this.add.text(width - 10, height - 10, 'Q to leave', {
            fontFamily: FONT,
            fontSize: '14px',
            color: '#ffffff'
        }).setOrigin(1, 1);

        const fullscreenButton = this.add.image(730, 500, 'fullscreen', 0).setOrigin(0, 0).setInteractive();

        fullscreenButton.on('pointerdown', () => {
            if (this.scale.isFullscreen) {
                this.scale.stopFullscreen();
            } else {
                this.scale.startFullscreen();
            }
        });
    }

    volver() {
        this.scene.start('start');
    }
}