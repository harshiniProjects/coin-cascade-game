
/* =====================================
   COIN CASCADE - PHASE 10
   Multiple Coins + Collision Detection
===================================== */

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_WIDTH = 800;
const GAME_HEIGHT = 500;

// GAME VARIABLES
let coinCount = 0;

// PLAYER
const player = {
    x: 350,
    y: 405,
    width: 100,
    height: 35,
    speed: 6,
    color: "#FFD54A"
};

// KEYBOARD
const keys = {
    left: false,
    right: false
};

// COIN ARRAY
const coins = [];

// HTML ELEMENTS
const coinCountElement = document.getElementById("coinCount");

// CREATE COIN
function createCoin() {

    return {
        x: Math.random() * 740 + 30,
        y: Math.random() * -500,
        radius: 15,
        speed: Math.random() * 2 + 2,
        color: "#FFD700"
    };

}

// INITIALIZE COINS
function initializeCoins() {

    for (let i = 0; i < 5; i++) {
        coins.push(createCoin());
    }

}

// BACKGROUND
function drawBackground() {

    const gradient = ctx.createLinearGradient(
        0, 0, 0, GAME_HEIGHT
    );

    gradient.addColorStop(0, "#101B35");
    gradient.addColorStop(1, "#263F60");

    ctx.fillStyle = gradient;

    ctx.fillRect(
        0, 0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

}

// STARS
function drawStars() {

    const stars = [
        [80, 100],
        [180, 160],
        [300, 90],
        [450, 140],
        [600, 80],
        [720, 170],
        [130, 280],
        [550, 250],
        [680, 330]
    ];

    ctx.fillStyle = "#FFFFFF";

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

    ctx.fillText(
        "COIN CASCADE",
        400,
        65
    );

    ctx.font = "16px Arial";

    ctx.fillStyle = "#FFFFFF";

    ctx.fillText(
        "COLLECT COINS • AVOID HAZARDS",
        400,
        95
    );

}

// GROUND
function drawGround() {

    ctx.fillStyle = "#344B63";

    ctx.fillRect(
        0, 460,
        800, 40
    );

    ctx.fillStyle = "#FFD54A";

    ctx.fillRect(
        0, 460,
        800, 4
    );

}

// DRAW PLAYER
function drawPlayer() {

    ctx.fillStyle = player.color;

    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );

    ctx.strokeStyle = "#FFFFFF";

    ctx.lineWidth = 3;

    ctx.strokeRect(
        player.x,
        player.y,
        player.width,
        player.height
    );

    ctx.fillStyle = "#D99A00";

    ctx.fillRect(
        player.x + 10,
        player.y + 8,
        player.width - 20,
        5
    );

}

// DRAW COINS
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

        ctx.fillText(
            "$",
            coin.x,
            coin.y
        );

    });

}

// UPDATE PLAYER
function updatePlayer() {

    if (keys.left) {
        player.x -= player.speed;
    }

    if (keys.right) {
        player.x += player.speed;
    }

    // LEFT BOUNDARY
    player.x = Math.max(0, player.x);

    // RIGHT BOUNDARY
    player.x = Math.min(
        GAME_WIDTH - player.width,
        player.x
    );

}

// UPDATE COINS
function updateCoins() {

    coins.forEach(coin => {

        coin.y += coin.speed;

        if (coin.y - coin.radius > GAME_HEIGHT - 40) {

            coin.y = -coin.radius;

            coin.x = Math.random() *
                (GAME_WIDTH - 40) + 20;

        }

    });

}

// COLLISION DETECTION
function checkCoinCollision() {

    coins.forEach(coin => {

        const closestX = Math.max(
            player.x,
            Math.min(
                coin.x,
                player.x + player.width
            )
        );

        const closestY = Math.max(
            player.y,
            Math.min(
                coin.y,
                player.y + player.height
            )
        );

        const dx = coin.x - closestX;

        const dy = coin.y - closestY;

        const distance = Math.sqrt(
            dx * dx + dy * dy
        );

        if (distance <= coin.radius) {

            // INCREASE COIN COUNT
            coinCount++;

            // UPDATE HTML
            coinCountElement.textContent = coinCount;

            // RESPAWN COIN
            coin.y = -coin.radius;

            coin.x = Math.random() *
                (GAME_WIDTH - 40) + 20;

            console.log(
                "Coin collected!",
                coinCount
            );

        }

    });

}

// RENDER GAME
function renderGame() {

    drawBackground();

    drawStars();

    drawGameTitle();

    drawGround();

    drawCoins();

    drawPlayer();

}

// GAME LOOP
function gameLoop() {

    updatePlayer();

    updateCoins();

    checkCoinCollision();

    renderGame();

    requestAnimationFrame(gameLoop);

}

// KEYBOARD EVENTS
document.addEventListener("keydown", event => {

    if (event.key === "ArrowLeft") {
        keys.left = true;
        event.preventDefault();
    }

    if (event.key === "ArrowRight") {
        keys.right = true;
        event.preventDefault();
    }

});

document.addEventListener("keyup", event => {

    if (event.key === "ArrowLeft") {
        keys.left = false;
    }

    if (event.key === "ArrowRight") {
        keys.right = false;
    }

});

// START GAME
initializeCoins();

gameLoop();

console.log("Coin Cascade Phase 10 loaded successfully!");
