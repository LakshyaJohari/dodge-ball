// --- DOM Elements ---
const player = document.getElementById('player');
const predator = document.getElementById('predator');
const scoreElement = document.getElementById('score');
const gameOverScreen = document.getElementById('game-over');

// --- Game Variables ---
let score = 0;
let isGameOver = false;

// Player Physics
let playerX = 50; // Horizontal position
let playerY = 0;  // Vertical position (0 is bottom)
let isJumping = false;
let jumpVelocity = 0;
const gravity = 0.8;

// Predator Physics
let predatorX = 800; // Start at the far right
let predatorSpeed = 5; // Starting speed

// Input handling
let moveLeft = false;
let moveRight = false;

// --- Event Listeners ---
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') moveRight = true;
    if (e.key === 'ArrowLeft') moveLeft = true;
    if (e.key === ' ' || e.key === 'ArrowUp') jump();
    if (e.key === 'Enter' && isGameOver) resetGame();
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowRight') moveRight = false;
    if (e.key === 'ArrowLeft') moveLeft = false;
});

// --- Core Game Functions ---


function jump() {
    if (!isJumping && !isGameOver) {
        isJumping = true;
        jumpVelocity = 15; // Initial jump force
    }
}

function updatePlayer() {
    // Horizontal Movement
    if (moveRight && playerX < 750) playerX += 5; // 750 is container width - player width
    if (moveLeft && playerX > 0) playerX -= 5;

    // Jumping & Gravity Logic
    if (isJumping) {
        playerY += jumpVelocity;
        jumpVelocity -= gravity; // Apply gravity

        if (playerY <= 0) { // Hit the ground
            playerY = 0;
            isJumping = false;
            jumpVelocity = 0;
        }
    }

    // Apply styles
    player.style.left = playerX + 'px';
    player.style.bottom = playerY + 'px';
}

function updatePredator() {
    predatorX -= predatorSpeed;

    // Reset predator if it goes off screen
    if (predatorX < -40) {
        predatorX = 800;
        score++;
        scoreElement.innerText = 'Score: ' + score;
        
        // Increase Difficulty
        predatorSpeed += 0.5; 
        
        // --- NEW CODE: Update Color based on new speed ---
        updatePredatorVisuals(predatorSpeed);
    }

    predator.style.left = predatorX + 'px';
}

function checkCollision() {
    // Get the bounding rectangles to see if they overlap
    const playerRect = player.getBoundingClientRect();
    const predatorRect = predator.getBoundingClientRect();

    if (
        playerRect.right > predatorRect.left &&
        playerRect.left < predatorRect.right &&
        playerRect.bottom > predatorRect.top &&
        playerRect.top < predatorRect.bottom
    ) {
        endGame();
    }
}

function endGame() {
    isGameOver = true;
    gameOverScreen.classList.remove('hidden');
}

function resetGame() {
    isGameOver = false;
    gameOverScreen.classList.add('hidden');
    score = 0;
    predatorSpeed = 5;
    playerX = 50;
    predatorX = 800;
    scoreElement.innerText = 'Score: 0';
    
    // --- NEW CODE: Reset color to Green ---
    updatePredatorVisuals(predatorSpeed); 
    
    gameLoop(); 
}


// --- The Game Loop ---
function gameLoop() {
    if (isGameOver) return;

    updatePlayer();
    updatePredator();
    checkCollision();

    requestAnimationFrame(gameLoop); // Calls this function again for the next frame
}
function updatePredatorVisuals(speed) {
    let color = '#32cd32'; // Default Green
    let glow = '0 0 5px #32cd32';

    if (speed >= 7 && speed < 9) {
        color = '#ffd700'; // Gold/Yellow
        glow = '0 0 10px #ffd700';
    } else if (speed >= 9 && speed < 12) {
        color = '#ff8c00'; // Dark Orange
        glow = '0 0 15px #ff8c00';
    } else if (speed >= 12 && speed < 15) {
        color = '#ff0000'; // Red
        glow = '0 0 20px #ff0000';
    } else if (speed >= 15) {
        color = '#800080'; // Purple (Extreme)
        glow = '0 0 25px #800080';
    }

    predator.style.backgroundColor = color;
    predator.style.boxShadow = glow;
}
// Start the game
gameLoop();