
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const startButton = document.getElementById("startButton");

// Game variables
let score = 0;
let time = 60;
let gameStarted = false;

// Player
const player = {
    x: 350,
    y: 430,
    width: 100,
    height: 25,
    speed: 7
};

// Draw player
function drawPlayer() {
    ctx.fillStyle = "#ffd54a";

    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );
}

// Draw background
function drawBackground() {
    ctx.fillStyle = "#26364d";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Game loop
function gameLoop() {
    drawBackground();
    drawPlayer();

    requestAnimationFrame(gameLoop);
}

// Start button
startButton.addEventListener("click", () => {
    gameStarted = true;
    startButton.textContent = "Game Running";
});

// Keyboard controls
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        player.x -= player.speed;
    }

    if (event.key === "ArrowRight") {
        player.x += player.speed;
    }

    // Keep player inside canvas
    player.x = Math.max(
        0,
        Math.min(canvas.width - player.width, player.x)
    );
});

// Start rendering
gameLoop();
