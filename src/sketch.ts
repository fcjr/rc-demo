// git remote add origin git@github.com:fcjr/rc-demo.git
import p5 from "p5";
import { PLAYER_1, PLAYER_2, SYSTEM } from "@rcade/plugin-input-classic";

// Rcade game dimensions
const WIDTH = 336;
const HEIGHT = 262;

const sketch = (p: p5) => {
    let x1: number;
    let y1: number;
    let x2: number;
    let y2: number;
    const speed = 4;
    const ballSize = 20;
    let gameStarted = false;

    p.setup = () => {
        p.createCanvas(WIDTH, HEIGHT);
        // Player 1 starts on the left
        x1 = WIDTH / 3;
        y1 = HEIGHT / 2;
        // Player 2 starts on the right
        x2 = (WIDTH * 2) / 3;
        y2 = HEIGHT / 2;
    };

    p.draw = () => {
        p.background(26, 26, 46);

        if (!gameStarted) {
            // Show start screen
            p.fill(255);
            p.textSize(18);
            p.textAlign(p.CENTER, p.CENTER);
            p.text("Press 1P START", WIDTH / 2, HEIGHT / 2);
            p.textSize(12);
            p.text("2 Players - Use D-PAD to move", WIDTH / 2, HEIGHT / 2 + 30);

            if (SYSTEM.ONE_PLAYER) {
                gameStarted = true;
            }
            return;
        }

        // Handle input from arcade controls - Player 1
        if (PLAYER_1.DPAD.up) {
            y1 -= speed;
        }
        if (PLAYER_1.DPAD.down) {
            y1 += speed;
        }
        if (PLAYER_1.DPAD.left) {
            x1 -= speed;
        }
        if (PLAYER_1.DPAD.right) {
            x1 += speed;
        }

        // Handle input from arcade controls - Player 2
        if (PLAYER_2.DPAD.up) {
            y2 -= speed;
        }
        if (PLAYER_2.DPAD.down) {
            y2 += speed;
        }
        if (PLAYER_2.DPAD.left) {
            x2 -= speed;
        }
        if (PLAYER_2.DPAD.right) {
            x2 += speed;
        }

        // Keep balls in bounds
        x1 = p.constrain(x1, ballSize / 2, WIDTH - ballSize / 2);
        y1 = p.constrain(y1, ballSize / 2, HEIGHT - ballSize / 2);
        x2 = p.constrain(x2, ballSize / 2, WIDTH - ballSize / 2);
        y2 = p.constrain(y2, ballSize / 2, HEIGHT - ballSize / 2);

        // Draw Player 1 ball (blue, changes color when A/B pressed)
        if (PLAYER_1.A) {
            p.fill(255, 100, 100);
        } else if (PLAYER_1.B) {
            p.fill(100, 255, 100);
        } else {
            p.fill(100, 200, 255);
        }
        p.noStroke();
        p.ellipse(x1, y1, ballSize, ballSize);

        // Draw Player 2 ball (orange, changes color when A/B pressed)
        if (PLAYER_2.A) {
            p.fill(255, 100, 100);
        } else if (PLAYER_2.B) {
            p.fill(100, 255, 100);
        } else {
            p.fill(255, 180, 100);
        }
        p.ellipse(x2, y2, ballSize, ballSize);
    };
};

new p5(sketch, document.getElementById("sketch")!);
