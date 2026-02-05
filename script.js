let timerInterval;
let time = 0;
let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;

function startGame() {
  // Reset timer
clearInterval(timerInterval);
time = 0;
document.getElementById("timer").textContent = "Time: 0s";

// Start timer
timerInterval = setInterval(() => {
  time++;
  document.getElementById("timer").textContent = `Time: ${time}s`;
}, 1000);

  const board = document.getElementById("game-board");
  board.innerHTML = "";
  document.getElementById("game-message").textContent = "";

  const symbols = ["🍎","🍌","🍒","🍇","🍉","🍋","🥝","🍑"];
  cards = [...symbols, ...symbols]; // duplicate for pairs
  cards.sort(() => 0.5 - Math.random()); // shuffle

  cards.forEach((symbol) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.textContent = this.dataset.symbol;
  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  lockBoard = true;

  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    resetTurn();
    checkWin();
  } else {
    setTimeout(() => {
      firstCard.textContent = "";
      secondCard.textContent = "";
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 1000);
  }
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function checkWin() {
  if ([...document.querySelectorAll(".card")].every(card => card.classList.contains("flipped"))) {
    document.getElementById("game-message").textContent = "🎉 You matched all cards! 🎉";
  }
}

  function checkWin() {
  if ([...document.querySelectorAll(".card")].every(card => card.classList.contains("flipped"))) {
    document.getElementById("game-message").textContent = `🎉 You matched all cards in ${time} seconds! 🎉`;
    clearInterval(timerInterval); // stop timer
  }
}


// Start the game automatically
startGame();
