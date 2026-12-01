
/* =====================================
   COIN CASCADE - PHASE 20
   DIFFICULTY MANAGEMENT
===================================== */

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_WIDTH = 800;
const GAME_HEIGHT = 500;

// GAME VARIABLES
let score = 0;
let coinCount = 0;
let bonusScore = 0;

let playerLives = 3;
const maxLives = 3;

let timer = 60;
let gameRunning = true;
let timerInterval = null;

let invulnerableUntil = 0;

let harmfulCollisionCount = 0;
let obstacleCollisionCount = 0;

// LEVEL VARIABLES
let currentLevel = 1;
const coinsPerLevel = 10;
const maxLevel = 5;

// PHASE 20: DIFFICULTY SETTINGS
const difficultySettings = {
    1: {
        coinCount: 5,
        redBallCount: 3,
        coinSpeed: 2,
        redSpeed: 2.5,
        obstacleSpeed: 2,
        label: "EASY"
    },
    2: {
        coinCount: 6,
        redBallCount: 3,
        coinSpeed: 2.5,
        redSpeed: 3,
        obstacleSpeed: 2.3,
        label: "MEDIUM"
    },
    3: {
        coinCount: 7,
        redBallCount: 4,
        coinSpeed: 3,
        redSpeed: 3.5,
        obstacleSpeed: 2.6,
        label: "MEDIUM"
    },
    4: {
        coinCount: 8,
        redBallCount: 5,
        coinSpeed: 3.5,
        redSpeed: 4,
        obstacleSpeed: 3,
        label: "HARD"
    },
    5: {
        coinCount: 9,
        redBallCount: 6,
        coinSpeed: 4,
        redSpeed: 4.5,
        obstacleSpeed: 3.5,
        label: "VERY HARD"
    }
};

// BONUS MILESTONES
const bonusMilestones = {
    5: 25,
    10: 50
};

const awardedBonuses = new Set();

// HTML ELEMENTS
const scoreElement = document.getElementById("score");
const coinCountElement = document.getElementById("coinCount");
const timerElement = document.getElementById("timer");
const livesElement = document.getElementById("lives");
const healthBar = document.getElementById("healthBar");
const healthText = document.getElementById("healthText");
const levelElement = document.getElementById("level");
const difficultyElement = document.getElementById("difficulty");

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

// =====================================
// SCORE SYSTEM
// =====================================

function updateScoreDisplay() {
    scoreElement.textContent = score;
    coinCountElement.textContent = coinCount;
}

function calculateScore() {
    score += 10;

    if (
        bonusMilestones[coinCount] !== undefined &&
        !awardedBonuses.has(coinCount)
    ) {
        const bonus = bonusMilestones[coinCount];

        score += bonus;
        bonusScore += bonus;

        awardedBonuses.add(coinCount);

        console.log("BONUS UNLOCKED!");
        console.log("Bonus Points:", bonus);
        console.log("Total Bonus:", bonusScore);
    }

    updateScoreDisplay();

    console.log("Coins Collected:", coinCount);
    console.log("Total Score:", score);
}

// =====================================
// LEVEL PROGRESSION
// =====================================

function updateLevelDisplay() {
    if (levelElement) {
        levelElement.textContent = currentLevel;
    }
}

function checkLevelProgression() {
    const newLevel = Math.min(
        Math.floor(coinCount / coinsPerLevel) + 1,
        maxLevel
    );

    if (newLevel > currentLevel) {
        currentLevel = newLevel;

        updateLevelDisplay();
        applyDifficulty();

        console.log("LEVEL UP!");
        console.log("Current Level:", currentLevel);
    }
}

// =====================================
// PHASE 20: DIFFICULTY MANAGEMENT
// =====================================

function applyDifficulty() {
    const settings = difficultySettings[currentLevel];

    // Update difficulty label
    if (difficultyElement) {
        difficultyElement.textContent = settings.label;
    }

    // Update golden ball count
    while (coins.length < settings.coinCount) {
        coins.push(createCoin());
    }

    // Remove extra golden balls if required
    while (coins.length > settings.coinCount) {
        coins.pop();
    }

    // Update golden ball speeds
    coins.forEach(coin => {
        coin.speed = settings.coinSpeed +
            Math.random() * 0.8;
    });

    // Update red ball count
    while (harmfulObjects.length < settings.redBallCount) {
        harmfulObjects.push(createHarmfulObject());
    }

    while (harmfulObjects.length > settings.redBallCount) {
        harmfulObjects.pop();
    }

    // Update red ball speeds
    harmfulObjects.forEach(object => {
        object.speed = settings.redSpeed +
            Math.random() * 0.8;
    });

    // Update obstacle speed
    obstacles.forEach(obstacle => {
        obstacle.speed = settings.obstacleSpeed +
            Math.random() * 0.5;
    });

    console.log("DIFFICULTY UPDATED!");
    console.log("Level:", currentLevel);
    console.log("Difficulty:", settings.label);
    console.log("Golden Balls:", coins.length);
    console.log("Red Balls:", harmfulObjects.length);
}

// =====================================
// GOLDEN BALLS
// =====================================

const coins = [];

function createCoin() {
    return {
        x: Math.random() * (GAME_WIDTH - 40) + 20,
        y: Math.random() * -500,
        radius: 15,
        speed: Math.random() * 2 + 2,
        color: "#FFD700"
    };
}

function initializeCoins() {
    coins.length = 0;

    for (let i = 0; i < 5; i++) {
        coins.push(createCoin());
    }
}

// =====================================
// RED BALLS
// =====================================

const harmfulObjects = [];

function createHarmfulObject() {
    return {
        x: Math.random() * 740 + 30,
        y: Math.random() * -800 - 100,
        radius: 17,
        speed: Math.random() * 2 + 2.5,
        color: "#FF3333",
        hit: false
    };
}

function initializeHarmfulObjects() {
    harmfulObjects.length = 0;

    for (let i = 0; i < 3; i++) {
        harmfulObjects.push(createHarmfulObject());
    }
}

// =====================================
// OBSTACLES
// =====================================

const obstacles = [];

function createObstacle() {
    return {
        x: Math.random() * 650 + 50,
        y: Math.random() * -1000 - 100,
        width: 65,
        height: 20,
        speed: Math.random() * 1.5 + 2,
        color: "#FF8C42",
        hit: false
    };
}

function initializeObstacles() {
    obstacles.length = 0;

    for (let i = 0; i < 3; i++) {
        obstacles.push(createObstacle());
    }
}

// =====================================
// HEALTH DISPLAY
// =====================================

function updateHealthDisplay() {
    const healthPercentage =
        (playerLives / maxLives) * 100;

    livesElement.textContent =
        "❤️".repeat(playerLives) +
        "🖤".repeat(maxLives - playerLives);

    healthBar.style.width = healthPercentage + "%";
    healthText.textContent = healthPercentage + "%";

    if (playerLives <= 1) {
        healthBar.style.background = "#FF3333";
    } else if (playerLives === 2) {
        healthBar.style.background = "#FFA500";
    } else {
        healthBar.style.background = "#35D07F";
    }
}

// =====================================
// DAMAGE SYSTEM
// =====================================

function takeDamage() {
    const currentTime = Date.now();

    if (currentTime < invulnerableUntil) {
        return false;
    }

    if (playerLives > 0) {
        playerLives--;

        invulnerableUntil = currentTime + 1000;

        updateHealthDisplay();

        console.log("Player Hit!");
        console.log("Remaining Lives:", playerLives);

        return true;
    }

    return false;
}

// =====================================
// TIMER
// =====================================

function updateTimerDisplay() {
    timerElement.textContent = timer;

    if (timer <= 10) {
        timerElement.style.color = "#FF3333";
    } else {
        timerElement.style.color = "#FFFFFF";
    }
}

function startTimer() {
    clearInterval(timerInterval);

    updateTimerDisplay();

    timerInterval = setInterval(() => {
        if (!gameRunning) {
            clearInterval(timerInterval);
            return;
        }

        if (timer > 0) {
            timer--;
            updateTimerDisplay();
        }

        if (timer <= 0) {
            timer = 0;
            gameRunning = false;

            clearInterval(timerInterval);

            updateTimerDisplay();

            keys.left = false;
            keys.right = false;

            console.log("Game Time Completed!");
            console.log("Final Score:", score);
        }
    }, 1000);
}

// =====================================
// BACKGROUND
// =====================================

function drawBackground() {
    const gradient = ctx.createLinearGradient(
        0, 0, 0, GAME_HEIGHT
    );

    gradient.addColorStop(0, "#101B35");
    gradient.addColorStop(1, "#263F60");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
}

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

function drawGameTitle() {
    ctx.fillStyle = "#FFD54A";
    ctx.font = "bold 32px Arial";
    ctx.textAlign = "center";

    ctx.fillText("COIN CASCADE", 400, 65);

    ctx.font = "16px Arial";
    ctx.fillStyle = "#FFFFFF";

    ctx.fillText(
        "COLLECT GOLDEN BALLS • AVOID RED BALLS",
        400,
        95
    );
}

function drawGround() {
    ctx.fillStyle = "#344B63";
    ctx.fillRect(0, 460, 800, 40);

    ctx.fillStyle = "#FFD54A";
    ctx.fillRect(0, 460, 800, 4);
}

// =====================================
// PLAYER DRAWING
// =====================================

function drawPlayer() {
    if (
        Date.now() < invulnerableUntil &&
        Math.floor(Date.now() / 100) % 2 === 0
    ) {
        return;
    }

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

// =====================================
// DRAW GOLDEN BALLS
// =====================================

function drawCoins() {
    coins.forEach(coin => {
        ctx.beginPath();

        ctx.arc(
            coin.x,
            coin.y,
            coin.radius + 5,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "rgba(255, 215, 0, 0.18)";
        ctx.fill();

        ctx.beginPath();

        ctx.arc(
            coin.x,
            coin.y,
            coin.radius,
            0,
            Math.PI * 2
        );

        const gradient = ctx.createRadialGradient(
            coin.x - 5,
            coin.y - 5,
            2,
            coin.x,
            coin.y,
            coin.radius
        );

        gradient.addColorStop(0, "#FFF6A5");
        gradient.addColorStop(0.5, "#FFD700");
        gradient.addColorStop(1, "#D99A00");

        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.strokeStyle = "#FFF2A6";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "#8A5700";
        ctx.font = "bold 18px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText("$", coin.x, coin.y);
    });
}

// =====================================
// DRAW RED BALLS
// =====================================

function drawHarmfulObjects() {
    harmfulObjects.forEach(object => {
        ctx.beginPath();

        ctx.arc(
            object.x,
            object.y,
            object.radius + 4,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "rgba(255, 50, 50, 0.15)";
        ctx.fill();

        ctx.beginPath();

        ctx.arc(
            object.x,
            object.y,
            object.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = object.color;
        ctx.fill();

        ctx.strokeStyle = "#FFAAAA";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 20px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText("!", object.x, object.y);
    });
}

// =====================================
// DRAW OBSTACLES
// =====================================

function drawObstacles() {
    obstacles.forEach(obstacle => {
        ctx.fillStyle = obstacle.color;

        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.strokeStyle = "#FFD0A8";
        ctx.lineWidth = 2;

        ctx.strokeRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.strokeStyle = "#542A17";
        ctx.lineWidth = 4;

        for (let i = 10; i < obstacle.width; i += 20) {
            ctx.beginPath();

            ctx.moveTo(
                obstacle.x + i,
                obstacle.y + 2
            );

            ctx.lineTo(
                obstacle.x + i - 8,
                obstacle.y + obstacle.height - 2
            );

            ctx.stroke();
        }
    });
}

// =====================================
// PLAYER MOVEMENT
// =====================================

function updatePlayer() {
    if (keys.left) {
        player.x -= player.speed;
    }

    if (keys.right) {
        player.x += player.speed;
    }

    player.x = Math.max(0, player.x);

    player.x = Math.min(
        GAME_WIDTH - player.width,
        player.x
    );
}

// =====================================
// GOLDEN BALL MOVEMENT
// =====================================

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

// =====================================
// RED BALL MOVEMENT
// =====================================

function updateHarmfulObjects() {
    harmfulObjects.forEach(object => {
        object.y += object.speed;

        if (object.y - object.radius > 460) {
            object.y = -object.radius;

            object.x = Math.random() *
                (GAME_WIDTH - 40) + 20;

            object.hit = false;
        }
    });
}

// =====================================
// OBSTACLE MOVEMENT
// =====================================

function updateObstacles() {
    obstacles.forEach(obstacle => {
        obstacle.y += obstacle.speed;

        if (obstacle.y > 460) {
            obstacle.y = -obstacle.height;

            obstacle.x = Math.random() *
                (GAME_WIDTH - obstacle.width);

            obstacle.hit = false;
        }
    });
}

// =====================================
// GOLDEN BALL COLLECTION
// =====================================

function collectGoldenBall(coin) {
    coinCount++;

    calculateScore();

    checkLevelProgression();

    console.log("Golden Ball Collected!");

    coin.y = -coin.radius;

    coin.x = Math.random() *
        (GAME_WIDTH - 40) + 20;
}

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
            collectGoldenBall(coin);
        }
    });
}

// =====================================
// COLLISION DETECTION
// =====================================

function checkRectangleCollision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function checkCircleCollision(player, object) {
    const closestX = Math.max(
        player.x,
        Math.min(
            object.x,
            player.x + player.width
        )
    );

    const closestY = Math.max(
        player.y,
        Math.min(
            object.y,
            player.y + player.height
        )
    );

    const dx = object.x - closestX;
    const dy = object.y - closestY;

    return (
        dx * dx + dy * dy <=
        object.radius * object.radius
    );
}

// =====================================
// RED BALL COLLISION
// =====================================

function checkHarmfulCollision() {
    harmfulObjects.forEach(object => {
        const collided = checkCircleCollision(
            player,
            object
        );

        if (collided && !object.hit) {
            object.hit = true;

            harmfulCollisionCount++;

            console.log(
                "Red Ball Collision:",
                harmfulCollisionCount
            );

            takeDamage();
        }

        if (!collided) {
            object.hit = false;
        }
    });
}

// =====================================
// OBSTACLE COLLISION
// =====================================

function checkObstacleCollision() {
    obstacles.forEach(obstacle => {
        const collided = checkRectangleCollision(
            player,
            obstacle
        );

        if (collided && !obstacle.hit) {
            obstacle.hit = true;

            obstacleCollisionCount++;

            console.log(
                "Obstacle Collision:",
                obstacleCollisionCount
            );

            takeDamage();
        }

        if (!collided) {
            obstacle.hit = false;
        }
    });
}

// =====================================
// RENDER GAME
// =====================================

function renderGame() {
    drawBackground();
    drawStars();
    drawGameTitle();
    drawGround();

    drawCoins();
    drawHarmfulObjects();
    drawObstacles();

    drawPlayer();
}

// =====================================
// GAME LOOP
// =====================================

function gameLoop() {
    if (gameRunning) {
        updatePlayer();
        updateCoins();
        updateHarmfulObjects();
        updateObstacles();

        checkCoinCollision();
        checkHarmfulCollision();
        checkObstacleCollision();
    }

    renderGame();

    requestAnimationFrame(gameLoop);
}

// =====================================
// KEYBOARD CONTROLS
// =====================================

document.addEventListener("keydown", event => {
    if (!gameRunning) return;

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

// =====================================
// INITIALIZE GAME
// =====================================

initializeCoins();
initializeHarmfulObjects();
initializeObstacles();

updateScoreDisplay();
updateHealthDisplay();
updateTimerDisplay();
updateLevelDisplay();
applyDifficulty();

gameLoop();
startTimer();

console.log(
    "Phase 20: Difficulty Management Initialized!"
);
