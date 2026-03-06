// Hent elementer fra HTML
const dodger = document.getElementById("dodger");
const movementSound = document.getElementById("movementSound");
const gameoverSound = document.getElementById("gameoverSound");

// Opret et objekt man kan fange
const coin = document.createElement("div");
coin.id = "coin";
document.getElementById("game").appendChild(coin);

// Startposition af coin tilfældigt
coin.style.bottom = `${Math.floor(Math.random() * 360)}px`;
coin.style.left = `${Math.floor(Math.random() * 360)}px`;

// Event listener til piletaster
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") moveDodgerLeft();
  if (e.key === "ArrowRight") moveDodgerRight();
  if (e.key === "ArrowUp") moveDodgerUp();
  if (e.key === "ArrowDown") moveDodgerDown();
});

// Funktioner til lyd
function playSoundOnMovement() {
  movementSound.currentTime = 0;
  movementSound.play();
}

function playGameOverSound() {
  gameoverSound.currentTime = 0;
  gameoverSound.play();
}

// Funktion til at tjekke collision med coin
function checkCoinCollision() {
  const dodgerRect = dodger.getBoundingClientRect();
  const coinRect = coin.getBoundingClientRect();

  if (
    dodgerRect.left < coinRect.right &&
    dodgerRect.right > coinRect.left &&
    dodgerRect.top < coinRect.bottom &&
    dodgerRect.bottom > coinRect.top
  ) {
    // Coin "fanget"
    coin.style.bottom = `${Math.floor(Math.random() * 360)}px`;
    coin.style.left = `${Math.floor(Math.random() * 360)}px`;
    playSoundOnMovement(); // kan også lave en separat coin-lyd
  }
}

// Flyt venstre
function moveDodgerLeft() {
  const left = parseInt(dodger.style.left.replace("px", ""), 10);

  if (left > 0) {
    dodger.style.left = `${left - 1}px`;
    playSoundOnMovement();
  } else {
    playGameOverSound();
  }
  checkCoinCollision();
}

// Flyt højre
function moveDodgerRight() {
  const left = parseInt(dodger.style.left.replace("px", ""), 10);

  if (left < 360) {
    dodger.style.left = `${left + 1}px`;
    playSoundOnMovement();
  } else {
    playGameOverSound();
  }
  checkCoinCollision();
}

// Flyt op
function moveDodgerUp() {
  const bottom = parseInt(dodger.style.bottom.replace("px", ""), 10);

  if (bottom < 360) {
    dodger.style.bottom = `${bottom + 1}px`;
    playSoundOnMovement();
  } else {
    playGameOverSound();
  }
  checkCoinCollision();
}

// Flyt ned
function moveDodgerDown() {
  const bottom = parseInt(dodger.style.bottom.replace("px", ""), 10);

  if (bottom > 0) {
    dodger.style.bottom = `${bottom - 1}px`;
    playSoundOnMovement();
  } else {
    playGameOverSound();
  }
  checkCoinCollision();
}