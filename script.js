const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let dino = { x: 50, y: 150, width: 40, height: 40, vy: 0, gravity: 1.5, jumpPower: -15, isJumping: false };
let obstacles = [];
let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let gameOver = false;

document.getElementById("highScore").textContent = highScore;

function drawDino() {
  ctx.fillStyle = "#4CAF50";
  ctx.fillRect(dino.x, dino.y, dino.width, dino.height);
}

function drawObstacle(ob) {
  ctx.fillStyle = "#FF5722";
  ctx.fillRect(ob.x, ob.y, ob.width, ob.height);
}

function spawnObstacle() {
  const height = 30 + Math.random() * 30;
  obstacles.push({ x: canvas.width, y: canvas.height - height, width: 20, height });
}

function update() {
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Dino physics
  dino.vy += dino.gravity;
  dino.y += dino.vy;
  if (dino.y > 150) {
    dino.y = 150;
    dino.vy = 0;
    dino.isJumping = false;
  }

  drawDino();

  // Obstacles
  obstacles.forEach((ob, i) => {
    ob.x -= 6;
    drawObstacle(ob);

    // Collision
    if (
      dino.x < ob.x + ob.width &&
      dino.x + dino.width > ob.x &&
      dino.y < ob.y + ob.height &&
      dino.y + dino.height > ob.y
    ) {
      gameOver = true;
      alert("遊戲結束！你的分數是：" + score);
      if (score > highScore) {
        localStorage.setItem("highScore", score);
      }
      location.reload();
    }

    // Remove off-screen
    if (ob.x + ob.width < 0) {
      obstacles.splice(i, 1);
      score++;
      document.getElementById("score").textContent = score;
      if (score > highScore) {
        document.getElementById("highScore").textContent = score;
      }
    }
  });

  requestAnimationFrame(update);
}

setInterval(spawnObstacle, 1500);
update();

// Controls
function jump() {
  if (!dino.isJumping) {
    dino.vy = dino.jumpPower;
    dino.isJumping = true;
  }
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") jump();
});

canvas.addEventListener("click", jump);
canvas.addEventListener("touchstart", jump);
