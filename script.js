const holes = document.querySelectorAll(".hole");
const scoreBoard = document.getElementById("score");
const highScoreBoard = document.getElementById("highScore");
const timeLeft = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const difficultySelect = document.getElementById("difficulty");
const overlay = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");

let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let time = 30;
let gameTimer;
let gameRunning = false;

highScoreBoard.textContent = highScore;

// 🎵 Sonidos
const hitSound = new Audio("sounds/hit.mp3");
const popSound = new Audio("sounds/pop.mp3");
const gameOverSound = new Audio("sounds/gameover.mp3");

// 🐹 Crear topos en los agujeros
holes.forEach(hole => {
  const mole = document.createElement("div");
  mole.classList.add("mole");
  hole.appendChild(mole);

  const hitMole = () => {
    if (mole.classList.contains("up")) {
      score++;
      scoreBoard.textContent = score;
      hitSound.currentTime = 0;
      hitSound.play();
      mole.classList.remove("up");
    }
  };

  // ✅ Soporte PC + móvil
  mole.addEventListener("click", hitMole);
  mole.addEventListener("touchstart", hitMole);
});

function randomHole() {
  const index = Math.floor(Math.random() * holes.length);
  return holes[index].querySelector(".mole");
}

function peep() {
  const mole = randomHole();
  mole.classList.add("up");
  popSound.currentTime = 0;
  popSound.play();

  setTimeout(() => {
    mole.classList.remove("up");
    if (gameRunning) peep();
  }, Math.random() * difficultySelect.value + 400);
}

function startGame() {
  if (gameRunning) return;
  gameRunning = true;

  score = 0;
  time = 30;
  scoreBoard.textContent = score;
  timeLeft.textContent = time;
  overlay.classList.add("hidden");
  startBtn.disabled = true;

  peep();

  gameTimer = setInterval(() => {
    time--;
    timeLeft.textContent = time;
    if (time <= 0) endGame();
  }, 1000);
}

function endGame() {
  clearInterval(gameTimer);
  gameRunning = false;
  startBtn.disabled = false;

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
    highScoreBoard.textContent = highScore;
  }

  finalScore.textContent = score;
  overlay.classList.remove("hidden");
  gameOverSound.play();
}

function restartGame() {
  overlay.classList.add("hidden");
  startGame();
}

startBtn.addEventListener("click", startGame);
