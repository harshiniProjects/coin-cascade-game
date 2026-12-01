
// =====================================
// PHASE 04 - GAME BACKGROUND DESIGN
// =====================================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_WIDTH = 800;
const GAME_HEIGHT = 500;

canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;

// Background
function drawBackground() {

    const gradient = ctx.createLinearGradient(
        0, 0, 0, GAME_HEIGHT
    );

    gradient.addColorStop(0, "#101B35");
    gradient.addColorStop(1, "#263F60");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
}

// Decorative stars
function drawStars() {

    const stars = [
        [80, 100], [180, 160], [300, 90],
        [450, 140], [600, 80], [720, 170],
        [130, 280], [550, 250], [680, 330]
    ];

    ctx.fillStyle = "#FFFFFF";

    stars.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Game title
function drawGameTitle() {

    ctx.fillStyle = "#FFD54A";
    ctx.font = "bold 38px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "COIN CASCADE",
        GAME_WIDTH / 2,
        65
    );

    ctx.font = "16px Arial";
    ctx.fillStyle = "#D5E2F5";

    ctx.fillText(
        "COLLECT COINS • AVOID HAZARDS",
        GAME_WIDTH / 2,
        95
    );
}

// Ground platform
function drawGround() {

    ctx.fillStyle = "#344B63";

    ctx.fillRect(
        0, 460, GAME_WIDTH, 40
    );

    ctx.fillStyle = "#FFD54A";

    ctx.fillRect(
        0, 460, GAME_WIDTH, 4
    );
}

// Render everything
function renderGame() {

    drawBackground();
    drawStars();
    drawGameTitle();
    drawGround();
}

// Start game rendering
renderGame();

console.log("Phase 04: Background loaded successfully!");
