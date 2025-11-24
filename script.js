const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gameOverScreen = document.getElementById("gameOverScreen");
const restartBtn = document.getElementById("restartBtn");
const finalScoreText = document.getElementById("finalScore");

// ==== GAMBAR ====
const bird = new Image();
bird.src = "flappybird.png";

const bg = new Image();
bg.src = "flappybirdbg.png";

const pipeNorth = new Image();
pipeNorth.src = "toppipe.png";

const pipeSouth = new Image();
pipeSouth.src = "bottompipe.png";

// ==== SUARA ====
const fly = new Audio("sfx_wing.wav");
const scor = new Audio("sfx_point.wav");
const hit = new Audio("sfx_hit.wav");
const die = new Audio("sfx_die.wav");
const swoosh = new Audio("sfx_swooshing.wav");
const bgm = new Audio("bgm_mario.mp3");
bgm.loop = true;
bgm.volume = 0.4;
bgm.play();

// ==== VARIABEL ====
let gap = 150;
let bX = 50;
let bY = 150;
let gravity = 2.7;
let score = 0;
let gameOver = false;

// ==== POSISI PIPA ====
let pipe = [];
pipe[0] = { x: canvas.width, y: 0, passed: false };

// ==== EVENT ====
document.addEventListener("keydown", moveUp);
canvas.addEventListener("click", moveUp);

function moveUp() {
  if (!gameOver) {
    bY -= 30;
    fly.play();
  }
}

// ==== TOMBOL RESTART ====
restartBtn.addEventListener("click", restartGame);

function restartGame() {
  gameOver = false;
  gameOverScreen.style.display = "none";
  bX = 50;
  bY = 150;
  gravity = 2.7;
  score = 0;
  pipe = [{ x: canvas.width, y: 0, passed: false }];
  bgm.currentTime = 0;
  bgm.play();
  draw();
}

// ==== DRAW FUNCTION ====
function draw() {
  if (gameOver) return;

  ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);

  for (let i = 0; i < pipe.length; i++) {

    const pipeWidth = 125;
    const pipeHeight = 678;
    const constant = pipeHeight + gap;

    // generate random y hanya sekali
    if (pipe[i].y === 0 && !pipe[i].initialized) {
      pipe[i].y = Math.floor(Math.random() * pipeHeight) - pipeHeight;
      pipe[i].initialized = true;
    }

    ctx.drawImage(pipeNorth, pipe[i].x, pipe[i].y, pipeWidth, pipeHeight);
    ctx.drawImage(pipeSouth, pipe[i].x, pipe[i].y + constant, pipeWidth, pipeHeight);

    pipe[i].x -= 2;

    // generate pipa baru
    if (pipe[i].x === 200) {
      pipe.push({ x: canvas.width, y: 0, passed: false });
    }

    // collision
    if (
      (bX + 34 >= pipe[i].x &&
        bX <= pipe[i].x + pipeWidth &&
        (bY <= pipe[i].y + pipeHeight || bY + 24 >= pipe[i].y + constant)) ||
      bY + 24 >= canvas.height - 80
    ) {
      hit.play();
      die.play();
      endGame();
      return;
    }

    // SCORE FIX
    if (!pipe[i].passed && pipe[i].x + pipeWidth < bX) {
      score++;
      pipe[i].passed = true;
      scor.play();
    }
  }

  ctx.drawImage(bird, bX, bY, 42, 29);
  bY += gravity;

  ctx.fillStyle = "#ffffff";
  ctx.font = "24px Arial";
  ctx.fillText("Score : " + score, 10, canvas.height - 20);

  requestAnimationFrame(draw);
}

function endGame() {
  gameOver = true;
  bgm.pause();
  finalScoreText.textContent = "Skor Akhir: " + score;
  gameOverScreen.style.display = "block";
}

draw();
