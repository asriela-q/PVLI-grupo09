const FONT = 'PixelFont';
const BUTTON_SCALE = 2;
const FONT_SIZE = '22px';

const CURSOR_HOVER = 'url(./assets/images/cursor/pointIcon.png) 8 8, pointer';
const CURSOR_PRESS = 'url(./assets/images/cursor/holdIcon.png) 8 8, pointer';

const C3 = '#7a4f3a';
const C4 = '#c0763f';

export default class credits extends Phaser.Scene {
    constructor() {
        super({key: "controls"});
    }

    create() {
        const { width, height } = this.scale;
        const panelWidth = width;

        this.panel = this.add.container(0, 0);

        const bg = this.add.image(panelWidth / 2, height / 2, "menuBg", 1).setOrigin(0.5, 0.5).setScale(3.25);
        this.panel.add(bg);

        const text = [
            'WASD: move around the map',
            'LShift: run',
            'E: open inventory',
            'Q: quit interfaces',
            'F: interact',
            'G: save progress',
            'Lmb: perform action',
            'Rmb: unequip item',
            'Tab: consult stats',
            'Space: open pause menu'
        ];

        const format = this.add.text(width / 2, height * 0.22, text.join('\n'), {
            fontFamily: FONT,
            fontSize: '18px',
            color: C3,
            align: 'center',
            lineSpacing: 8
        }).setOrigin(0.5, 0);
        this.panel.add(format);

        this.createButton(width / 2, height * 0.725, 'CLOSE', () => this.volver());

        /*let returnButton = this.add.image(width / 2, height * 0.7, "exitButton").setInteractive().setScale(0.25);
        returnButton.on('pointerdown', () => {
            this.volver();
        });
        this.panel.add(returnButton);*/


        const fullscreenButton = this.add.image(730, 500, 'fullscreen', 0).setOrigin(0, 0).setInteractive().setScale(0.1);

        fullscreenButton.on('pointerdown', () => {
            if (this.scale.isFullscreen) {
                this.scale.stopFullscreen();
            } else {
                this.scale.startFullscreen();
            }
        });
    }

    volver() {
        this.scene.resume("pause");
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