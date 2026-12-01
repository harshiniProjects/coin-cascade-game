
// =================================
// PHASE 03 - CANVAS INITIALIZATION
// =================================

// Get Canvas Element
const canvas = document.getElementById("gameCanvas");

// Get 2D Drawing Context
const ctx = canvas.getContext("2d");

// Canvas dimensions
const GAME_WIDTH = 800;
const GAME_HEIGHT = 500;

// Set canvas size
canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;

// Background color
const backgroundColor = "#17243A";

// Initialize Canvas
function initializeCanvas() {

    ctx.fillStyle = backgroundColor;

    ctx.fillRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    console.log("Canvas initialized successfully!");
}

// Draw game title
function drawGameTitle() {

    ctx.fillStyle = "#FFD54A";

    ctx.font = "bold 32px Arial";

    ctx.textAlign = "center";

    ctx.fillText(
        "COIN CASCADE",
        GAME_WIDTH / 2,
        60
    );
}

// Draw ground
function drawGround() {

    ctx.fillStyle = "#354B63";

    ctx.fillRect(
        0,
        460,
        GAME_WIDTH,
        40
    );
}

// Render scene
function renderGame() {

    initializeCanvas();

    drawGameTitle();

    drawGround();
}

// Start rendering
renderGame();
