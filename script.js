const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restart");

let playerLeft = 180;
let score = 0;
let gameInterval;
let asteroidInterval;
let speed = 2;

// Player movement
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && playerLeft > 0) {
    playerLeft -= 20;
  } else if (e.key === "ArrowRight" && playerLeft < 360) {
    playerLeft += 20;
  }
  player.style.left = playerLeft + "px";
});

// Create asteroid
function createAsteroid() {
  const asteroid = document.createElement("div");
  asteroid.classList.add("asteroid");
  asteroid.style.left = Math.random() * 360 + "px";
  game.appendChild(asteroid);

  let top = 0;

  const fall = setInterval(() => {
    if (!asteroid.parentElement) {
      clearInterval(fall);
      return;
    }

    top += speed;
    asteroid.style.top = top + "px";

    // Collision detection
    const asteroidRect = asteroid.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();

    if (
      asteroidRect.bottom > playerRect.top &&
      asteroidRect.left < playerRect.right &&
      asteroidRect.right > playerRect.left
    ) {
      endGame();
    }

    // Remove asteroid if it goes off screen
    if (top > 500) {
      asteroid.remove();
      score++;
      scoreDisplay.textContent = "Score: " + score;

      // Increase difficulty
      if (score % 5 === 0) {
        speed += 1;
      }
    }
  }, 20);
}

function startGame() {
  score = 0;
  speed = 2;
  scoreDisplay.textContent = "Score: 0";
  restartBtn.style.display = "none";

  gameInterval = setInterval(createAsteroid, 1000);
}

function endGame() {
  clearInterval(gameInterval);
  clearInterval(asteroidInterval);
  document.querySelectorAll('.asteroid').forEach(a => a.remove());
  restartBtn.style.display = "block";
  alert("Game Over! Your score: " + score);
}

function restartGame() {
  document.querySelectorAll('.asteroid').forEach(a => a.remove());
  startGame();
}

startGame();
