const FONT = 'PixelFont';
const BUTTON_SCALE = 2;
const FONT_SIZE = '22px';

// cololres
const C3 = '#7a4f3a';
const C4 = '#c0763f';

// cursor de la pata de gato
const CURSOR_HOVER = 'url(./assets/images/cursor/pointIcon.png) 8 8, pointer';
const CURSOR_PRESS = 'url(./assets/images/cursor/holdIcon.png) 8 8, pointer';

export default class End extends Phaser.Scene {
    constructor() {
        super({key: "end"});
    }

    create() {
        console.log("soy gorda");
        const { width, height } = this.scale;
        const panelWidth = width;

        this.panel = this.add.container(0, 0);

        this.add.rectangle(0, 0, panelWidth, height, 0x000000, 0.75).setOrigin(0, 0).setAlpha(0.5).setDepth(-1);

        const bg = this.add.image(panelWidth / 2, height / 2, "menuBg", 1).setOrigin(0.5, 0.5).setScale(5.5, 3);
        this.panel.add(bg);

        // texto del final
        const endText = this.add.text(width / 2, height * 0.3, "Congratulations, you have completed the game!\nYou can either keep exploring or return\n to the main menu.\n \n \nAlso make sure to leave a review\n if you enjoyed our game! ^^", {
            fontFamily: FONT, fontSize: "22px", color: C3, align: "center"
        }).setOrigin(0.5, 0);
        this.panel.add(endText);

        // boton de resumir el juego
        this.createButton(width / 3, height * 0.7, 'RESUME', () => this.closeUI());

        // boton de volver al menu principal
        this.createButton(width / 1.5, height * 0.7, 'MAIN MENU', () => {
            this.sound.stopAll()
            this.scene.start('start');
            this.scene.stop('main');
            this.scene.stop();
        });

        const fullscreenButton = this.add.image(730, 500, 'fullscreen', 0).setOrigin(0, 0).setInteractive().setScale(0.1);
        fullscreenButton.on('pointerdown', () => {
            if (this.scale.isFullscreen) {
                this.scale.stopFullscreen();
            } else {
                this.scale.startFullscreen();
            }
        });
    }

    closeUI() {
        this.scene.resume("main");
        this.scene.stop();
    }

    createButton(x, y, label, onClick) {
        const TEXT_Y = y - 3; // offset del texto
        const PRESS_OFFSET = 6; // offset del boton cuando se pasa el raton x encima

        const button = this.add.sprite(x, y, 'menuButton', 0).setScale(BUTTON_SCALE);
        const text = this.add.text(x, TEXT_Y, label, { fontFamily: FONT, fontSize: FONT_SIZE, color: C3 }).setOrigin(0.5);

        // le cambia el sprite al cursor cuando pasa x encima
        button.setInteractive({ cursor: CURSOR_HOVER });

        const canvas = this.sys.game.canvas;
        let pressed = false;

        const showPressed = (isPressed) => {
            button.setFrame(isPressed ? 1 : 0);
            text.y = TEXT_Y + (isPressed ? PRESS_OFFSET : 0);
        };

        button.on('pointerover', () => text.setColor(C4));

        button.on('pointerout', () => {
            pressed = false;
            showPressed(false);
            text.setColor(C3);
        });

        button.on('pointerdown', () => {
            pressed = true;
            showPressed(true);
            canvas.style.cursor = CURSOR_PRESS;
        });

        // la accion se ejecuta al SOLTAR el clic encima del boton
        button.on('pointerup', () => {
            showPressed(false);
            canvas.style.cursor = CURSOR_HOVER;
            if (pressed) {
                pressed = false;
                onClick();
            }
        });
    }

}