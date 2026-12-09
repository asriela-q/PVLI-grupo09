const FONT = 'PixelFont';
const BUTTON_SCALE = 2;
const FONT_SIZE = '22px';

// cololres
const C3 = '#7a4f3a';
const C4 = '#c0763f';

// cursor de la pata de gato
const CURSOR_HOVER = 'url(./assets/images/cursor/pointIcon.png) 8 8, pointer';
const CURSOR_PRESS = 'url(./assets/images/cursor/holdIcon.png) 8 8, pointer';

export default class Animation extends Phaser.Scene {

    constructor() {
        super ({key: "pause"}); // nombre de la escena
    }

    create() {
        this.sound.stopByKey('playerWalkSound');
        this.closeMenu = this.input.keyboard.addKey('SPACE');

        const { width, height } = this.scale;
        const panelWidth = width;

        this.panel = this.add.container(0, 0);

        // fondo transparente
        this.add.rectangle(0, 0, panelWidth, height, 0x000000, 0.75).setOrigin(0, 0).setAlpha(0.5).setDepth(-1);

        // imagen de fondo del menu
        const bg = this.add.image(panelWidth / 2, height / 2, "menuBg", 1).setOrigin(0.5, 0.5).setScale(3.25);
        this.panel.add(bg);

        // boton de resume
        this.createButton(width / 2, 170, 'RESUME', () => this.closeUI());

        // texto de la musica
        const textoMusica = this.add.text(width / 2, height * 0.385, "Music and SFX volume", {
            fontFamily: FONT, fontSize: "18px", color: C3, align: "center"
        }).setOrigin(0.5, 0);
        this.panel.add(textoMusica);

        // slider del volumen (me voy a volver loco istg)
        const barX = 400;
        const barY = 280;

        const greyBar = this.add.image(barX, barY, 'menuSlider', 0).setScale(2.5);
        const greenBar = this.add.image(barX, barY, 'menuSlider', 1).setScale(2.5);

        const barWidth = greyBar.displayWidth;
        const minX = barX - barWidth / 2;
        const maxX = barX + barWidth / 2;

        const updateBar = (volume) => {
            const w = greenBar.width;
            const h = greenBar.height;
            const cut = w * volume;
            greenBar.setCrop(0, 0, cut, h);
            greyBar.setCrop(cut, 0, w - cut, h);
        };

        updateBar(this.sound.volume);

        const handle = this.add.image(minX + this.sound.volume * barWidth, barY, 'sliderBt').setInteractive({ draggable: true, useHandCursor: true }).setScale(2);
        const canvas = this.sys.game.canvas;

        handle.on('pointerover', () => { 
            canvas.style.cursor = CURSOR_HOVER; 
        });

        handle.on('drag', (pointer, dragX) => {
            canvas.style.cursor = CURSOR_PRESS;
            const clampedX = Phaser.Math.Clamp(dragX, minX, maxX);
            handle.x = clampedX;

            const newVolume = (clampedX - minX) / barWidth;
            this.sound.volume = newVolume;
            updateBar(newVolume);
        });

        this.panel.add([greyBar, greenBar]);

        // boton de controles
        this.createButton(width / 2, height * 0.6, 'CONTROLS', () => {
            this.scene.pause();
            this.scene.launch('controls');
        });

        // boton pa salirse al menu principal
        this.createButton(width / 2, height * 0.725, 'MAIN MENU', () => {
            this.sound.stopAll()
            this.scene.start('start');
            this.scene.stop('main');
        });

        // boton de pantalla completa
        const fullscreenButton = this.add.image(730, 500, 'fullscreen').setOrigin(0, 0).setInteractive().setScale(0.1);
        fullscreenButton.on('pointerdown', () => {
            if (this.scale.isFullscreen) {
                this.scale.stopFullscreen();
            } else {
                this.scale.startFullscreen();
            }
        });
        this.panel.add(fullscreenButton);
    }

    update() {
        if (Phaser.Input.Keyboard.JustDown(this.closeMenu))
            this.closeUI();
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