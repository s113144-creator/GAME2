const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreElem = document.getElementById('score');

// Game constants
const groundHeight = 50;
const groundY = canvas.height - groundHeight;
const gravity = 0.6;

// Player (Skateboarder)
const player = {
    x: 50,
    y: groundY,
    width: 50,
    height: 70,
    velocityY: 0,
    isJumping: false
};

// Obstacles
let obstacles = [];
const obstacleWidth = 20;
const obstacleHeight = 40;
const obstacleSpeed = 5;
let frameCount = 0;
let nextObstacleFrame = 100; // Initial delay

// Score
let score = 0;
let gameOver = false;

function drawPlayer() {
    // A simple stick figure on a board
    ctx.fillStyle = '#fff';
    // Board
    ctx.fillRect(player.x - 5, player.y - 10, player.width + 10, 10);
    // Body
    ctx.fillRect(player.x + player.width / 2 - 5, player.y - 50, 10, 40);
    // Head
    ctx.beginPath();
    ctx.arc(player.x + player.width / 2, player.y - 60, 15, 0, Math.PI * 2);
    ctx.fill();
}

function drawGround() {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, groundY, canvas.width, groundHeight);
}

function drawObstacles() {
    ctx.fillStyle = 'red';
    obstacles.forEach(obstacle => {
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });
}

function updatePlayer() {
    if (player.isJumping) {
        player.velocityY += gravity;
        player.y += player.velocityY;
    }

    // Prevent falling through the ground
    if (player.y > groundY - player.height + 10) {
        player.y = groundY - player.height + 10;
        player.velocityY = 0;
        player.isJumping = false;
    }
}

function updateObstacles() {
    frameCount++;
    if (frameCount > nextObstacleFrame) {
        obstacles.push({
            x: canvas.width,
            y: groundY - obstacleHeight,
            width: obstacleWidth,
            height: obstacleHeight
        });
        // Randomize next obstacle time
        nextObstacleFrame = frameCount + Math.floor(Math.random() * 100) + 60;
    }

    obstacles.forEach(obstacle => {
        obstacle.x -= obstacleSpeed;
    });

    // Remove off-screen obstacles
    obstacles = obstacles.filter(obstacle => obstacle.x + obstacle.width > 0);
}

function checkCollision() {
    obstacles.forEach(obstacle => {
        if (
            player.x < obstacle.x + obstacle.width &&
            player.x + player.width > obstacle.x &&
            player.y < obstacle.y + obstacle.height &&
            player.y + player.height > obstacle.y
        ) {
            gameOver = true;
        }
    });
}

function updateScore() {
    if (gameOver) return;
    score++;
    scoreElem.textContent = score;
}

function gameLoop() {
    if (gameOver) {
        ctx.fillStyle = 'white';
        ctx.font = '50px Courier New';
        ctx.textAlign = 'center';
        ctx.fillText('遊戲結束', canvas.width / 2, canvas.height / 2);
        ctx.font = '20px Courier New';
        ctx.fillText(`最終分數: ${score}`, canvas.width / 2, canvas.height / 2 + 40);
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawGround();
    drawPlayer();
    drawObstacles();

    updatePlayer();
    updateObstacles();
    checkCollision();
    updateScore();


    requestAnimationFrame(gameLoop);
}

function jump() {
    if (!player.isJumping) {
        player.isJumping = true;
        player.velocityY = -15; // Jump height
    }
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        jump();
    }
});

// Start game
gameLoop();