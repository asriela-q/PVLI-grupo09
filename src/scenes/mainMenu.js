import { loadProgress } from '../saves/saveGame.js';

const FONT = 'PixelFont';
const BUTTON_SCALE = 3;
const FONT_SIZE = '36px';

// cursor de la pata de gato
const CURSOR_NORMAL = 'url(./assets/images/cursor/idleIcon.png) 8 8, auto';
const CURSOR_HOVER = 'url(./assets/images/cursor/pointIcon.png) 8 8, pointer';
const CURSOR_PRESS = 'url(./assets/images/cursor/holdIcon.png) 8 8, pointer';

// colores
const C1 = '#fff3d6';
const C2 = '#5b3a29';
const C3 = '#7a4f3a';
const C4 = '#c0763f';
const C5 = '#b59a84';

export default class MainMenu extends Phaser.Scene {

    constructor() {
        super({ key: "start" });
    }

    create() {
        this.input.mouse.disableContextMenu();
        this.input.setDefaultCursor(CURSOR_NORMAL);

        this.musicaMenu = this.sound.get('menuMusic');

        if (!this.musicaMenu) {
            this.musicaMenu = this.sound.add('menuMusic', {
            volume: 0.5,
            loop: true
            });
        }

        if (!this.musicaMenu.isPlaying) {
            this.musicaMenu.play();
        }

        // pa q no explote esperamos a q se cargue la font antes d hacer los textos
        document.fonts.load(`${FONT}`).catch(() => {}).then(() => {
                if (this.sys.isActive()) this.buildMenu();
            });
    }

    buildMenu() {
        const cx = this.scale.width / 4;

        this.add.text(cx, 105, 'PSY:', { fontFamily: FONT, fontSize: '108px', color: C1 }).setOrigin(0.5).setShadow(6, 6, C2, 0, false, true);

        this.add.text(cx, 190, 'PURRS AND CRAFTS', { fontFamily: FONT, fontSize: FONT_SIZE, color: C1 }).setOrigin(0.5).setShadow(3, 3, C2, 0, false, true);

        // imagen de fondo
        this.add.image(0, 0, "bg").setOrigin(0, 0).setDisplaySize(800, 600).setDepth(-500);

        // botones del menu
        this.createButton(cx, 300, 'NEW GAME', () => {
            this.sound.stopAll();
            this.scene.start("main", { saved: false })
        });
        
        const hasSave = loadProgress() !== null;
        this.createButton(cx, 410, 'LOAD GAME', () => { 
            this.sound.stopAll();
            this.scene.start("main", { saved: true }
            )},
            hasSave
        );

        this.createButton(cx, 520, 'CREDITS', () => this.scene.start("credits"));

        const fullscreenButton = this.add.image(730, 500, 'fullscreen', 0).setOrigin(0, 0).setInteractive().setScale(0.1);
        fullscreenButton.on('pointerdown', () => {
            if (this.scale.isFullscreen) this.scale.stopFullscreen();
            else this.scale.startFullscreen();
        });

        this.add.text(this.scale.width - 165, 588, 'UROBOROS STUDIOS', { fontFamily: FONT, fontSize: '18px', color: C2 }).setOrigin(0, 1);
    }

    // metodo para crear un boton
    createButton(x, y, label, onClick, enabled = true) {
        const TEXT_Y = y - 3; // offset del texto
        const PRESS_OFFSET = 6; // offset del boton cuando se pasa el raton x encima

        const button = this.add.sprite(x, y, 'menuButton', 0).setScale(BUTTON_SCALE);
        const text = this.add.text(x, TEXT_Y, label, { fontFamily: FONT, fontSize: FONT_SIZE, color: C3 })
            .setOrigin(0.5);

        if (!enabled) {
            button.setAlpha(0.55);
            text.setColor(C5);
            return;
        }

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