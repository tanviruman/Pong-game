const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

// Paddle and ball settings
const paddleWidth = 16;
const paddleHeight = 80;
const ballSize = 16;
const paddleSpeed = 6;
const aiSpeed = 4;

// Left paddle (player)
let playerY = HEIGHT / 2 - paddleHeight / 2;
// Right paddle (AI)
let aiY = HEIGHT / 2 - paddleHeight / 2;

// Ball
let ballX = WIDTH / 2 - ballSize / 2;
let ballY = HEIGHT / 2 - ballSize / 2;
let ballVX = 5;
let ballVY = 3;

// Score
let playerScore = 0;
let aiScore = 0;

// Mouse control
canvas.addEventListener('mousemove', function(e) {
  const rect = canvas.getBoundingClientRect();
  let mouseY = e.clientY - rect.top;
  playerY = mouseY - paddleHeight / 2;
  // Clamp paddle within bounds
  if (playerY < 0) playerY = 0;
  if (playerY > HEIGHT - paddleHeight) playerY = HEIGHT - paddleHeight;
});

// Draw everything
function draw() {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  // Draw paddles
  ctx.fillStyle = "#fff";
  ctx.fillRect(8, playerY, paddleWidth, paddleHeight); // Left
  ctx.fillRect(WIDTH - paddleWidth - 8, aiY, paddleWidth, paddleHeight); // Right

  // Draw ball
  ctx.fillRect(ballX, ballY, ballSize, ballSize);

  // Draw score
  ctx.font = "32px Arial";
  ctx.fillText(playerScore, WIDTH / 4, 40);
  ctx.fillText(aiScore, WIDTH * 3 / 4, 40);
}

// Update game state
function update() {
  // Ball movement
  ballX += ballVX;
  ballY += ballVY;

  // Wall collision
  if (ballY <= 0 || ballY + ballSize >= HEIGHT) {
    ballVY = -ballVY;
  }

  // Left paddle collision
  if (
    ballX <= 8 + paddleWidth &&
    ballY + ballSize >= playerY &&
    ballY <= playerY + paddleHeight
  ) {
    ballVX = Math.abs(ballVX);
    // Add some "spin"
    let hitPoint = (ballY + ballSize / 2) - (playerY + paddleHeight / 2);
    ballVY += hitPoint * 0.2;
  }

  // Right paddle collision
  if (
    ballX + ballSize >= WIDTH - paddleWidth - 8 &&
    ballY + ballSize >= aiY &&
    ballY <= aiY + paddleHeight
  ) {
    ballVX = -Math.abs(ballVX);
    // Add some "spin"
    let hitPoint = (ballY + ballSize / 2) - (aiY + paddleHeight / 2);
    ballVY += hitPoint * 0.2;
  }

  // Score check
  if (ballX < 0) {
    aiScore++;
    resetBall();
  } else if (ballX + ballSize > WIDTH) {
    playerScore++;
    resetBall();
  }

  // AI movement
  let aiCenter = aiY + paddleHeight / 2;
  if (aiCenter < ballY + ballSize / 2 - 8) {
    aiY += aiSpeed;
  } else if (aiCenter > ballY + ballSize / 2 + 8) {
    aiY -= aiSpeed;
  }
  // Clamp AI paddle within bounds
  if (aiY < 0) aiY = 0;
  if (aiY > HEIGHT - paddleHeight) aiY = HEIGHT - paddleHeight;
}

// Reset ball position after score
function resetBall() {
  ballX = WIDTH / 2 - ballSize / 2;
  ballY = HEIGHT / 2 - ballSize / 2;
  // Randomize ball direction
  ballVX = (Math.random() > 0.5 ? 1 : -1) * (4 + Math.random() * 2);
  ballVY = (Math.random() > 0.5 ? 1 : -1) * (2 + Math.random() * 2);
}

// Main loop
function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

// Start game
loop();