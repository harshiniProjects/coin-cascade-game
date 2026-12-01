
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_WIDTH = 800;
const GAME_HEIGHT = 500;

canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;

// PLAYER OBJECT
const player = {
    x: 350,
    y: 405,
    width: 100,
    height: 35,
    color: "#FFD54A"
};


// =====================================
// PHASE 08 - COIN FALLING ANIMATION
// =====================================

// Coin object
const coin = {
    x: 400,
    y: 150,
    radius: 15,
    color: "#FFD700",
    borderColor: "#FFF2A6",
    speed: 3
};


// =====================================
// PHASE 09 - MULTIPLE COIN GENERATION
// =====================================

// Coin collection
const coins = [];

// Create coin
function createCoin() {

    return {
        x: Math.random() * (GAME_WIDTH - 40) + 20,
        y: Math.random() * -500,
        radius: 15,
        speed: Math.random() * 2 + 2,
        color: "#FFD700"
    };

}

// Generate 5 coins
function initializeCoins() {

    coins.length = 0;

    for (let i = 0; i < 5; i++) {
        coins.push(createCoin());
    }

}

// Update all coins
function updateCoins() {

    coins.forEach(coin => {

        coin.y += coin.speed;

        if (coin.y - coin.radius > 460) {

            coin.y = -coin.radius;

            coin.x = Math.random() *
                (GAME_WIDTH - 40) + 20;

        }

    });

}

// Draw all coins
function drawCoins() {

    coins.forEach(coin => {

        ctx.beginPath();

        ctx.arc(
            coin.x,
            coin.y,
            coin.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = coin.color;
        ctx.fill();

        ctx.strokeStyle = "#FFF2A6";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "#A66B00";
        ctx.font = "bold 18px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText("$", coin.x, coin.y);

    });

}

// Initialize coins
initializeCoins();

console.log("Phase 09: Multiple coins generated!");

// BACKGROUND
function drawBackground() {
    const gradient = ctx.createLinearGradient(
        0, 0, 0, GAME_HEIGHT
    );

    gradient.addColorStop(0, "#101B35");
    gradient.addColorStop(1, "#263F60");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
}

// STARS
function drawStars() {
    const stars = [
        [80, 100], [180, 160], [300, 90],
        [450, 140], [600, 80], [720, 170],
        [130, 280], [550, 250], [680, 330]
    ];

    ctx.fillStyle = "white";

    stars.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
    });
}

// GAME TITLE
function drawGameTitle() {
    ctx.fillStyle = "#FFD54A";
    ctx.font = "bold 32px Arial";
    ctx.textAlign = "center";

    ctx.fillText("COIN CASCADE", 400, 65);

    ctx.font = "16px Arial";
    ctx.fillStyle = "#FFFFFF";

    ctx.fillText(
        "COLLECT COINS • AVOID HAZARDS",
        400, 95
    );
}

// GROUND
function drawGround() {
    ctx.fillStyle = "#344B63";
    ctx.fillRect(0, 460, 800, 40);

    ctx.fillStyle = "#FFD54A";
    ctx.fillRect(0, 460, 800, 4);
}

// PLAYER BASKET
function drawPlayer() {

    // Basket body
    ctx.fillStyle = player.color;

    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );

    // White outline
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 3;

    ctx.strokeRect(
        player.x,
        player.y,
        player.width,
        player.height
    );

    // Basket decoration
    ctx.fillStyle = "#D99A00";

    ctx.fillRect(
        player.x + 10,
        player.y + 8,
        player.width - 20,
        5
    );
}

// GAME RENDERING
function renderGame() {

    drawBackground();
    drawStars();
    drawGameTitle();
    drawGround();
    drawPlayer();
    drawCoins();
}

// =====================================
// PHASE 06 - PLAYER MOVEMENT CONTROLS
// =====================================

// Keyboard controls
const keys = {
    left: false,
    right: false
};

// Detect key press
document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowLeft") {
        keys.left = true;
        event.preventDefault();
    }

    if (event.key === "ArrowRight") {
        keys.right = true;
        event.preventDefault();
    }

});

// Detect key release
document.addEventListener("keyup", (event) => {

    if (event.key === "ArrowLeft") {
        keys.left = false;
    }

    if (event.key === "ArrowRight") {
        keys.right = false;
    }

});

// Update player position
function updatePlayer() {

    if (keys.left) {
        player.x -= 6;
    }

    if (keys.right) {
        player.x += 6;
    }

    // Left boundary
    if (player.x < 0) {
        player.x = 0;
    }

    // Right boundary
    if (player.x + player.width > GAME_WIDTH) {
        player.x = GAME_WIDTH - player.width;
    }

}

// Game animation loop
function gameLoop() {

    updatePlayer();
    updateCoins();
    renderGame();

    requestAnimationFrame(gameLoop);

}

// Start game
gameLoop();

console.log("Phase 06: Player movement enabled!");
