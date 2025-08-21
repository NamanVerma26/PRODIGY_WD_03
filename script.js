const board = document.getElementById("board");
const statusText = document.getElementById("status");
const gameDiv = document.getElementById("game");
const modeSelect = document.getElementById("mode-select");

let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];
let mode = "PVP";

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function setMode(selectedMode) {
  mode = selectedMode;
  modeSelect.style.display = "none";
  gameDiv.style.display = "block";
  restartGame();
}

function createBoard() {
  board.innerHTML = "";
  gameState.forEach((cell, index) => {
    const div = document.createElement("div");
    div.classList.add("cell");
    div.dataset.index = index;
    div.addEventListener("click", handleCellClick);
    div.textContent = cell;
    board.appendChild(div);
  });
}

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (gameState[index] !== "" || !gameActive) return;

  if (mode === "PVP") {
    makeMove(index, currentPlayer);
  } else if (mode === "PVE" && currentPlayer === "X") {
    makeMove(index, "X");
    if (gameActive) setTimeout(aiMove, 500);
  }
}

function makeMove(index, player) {
  gameState[index] = player;
  document.querySelector(`[data-index="${index}"]`).textContent = player;

  if (checkWin(player)) {
    statusText.textContent = `🎉 Player ${player} Wins!`;
    gameActive = false;
    return;
  }

  if (!gameState.includes("")) {
    statusText.textContent = "😮 It's a Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = player === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function aiMove() {
  const emptyCells = gameState
    .map((val, idx) => (val === "" ? idx : null))
    .filter(val => val !== null);
  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(randomIndex, "O");
}

function checkWin(player) {
  return winningConditions.some(condition => {
    return condition.every(index => gameState[index] === player);
  });
}

function restartGame() {
  currentPlayer = "X";
  gameActive = true;
  gameState = ["", "", "", "", "", "", "", "", ""];
  statusText.textContent = "Player X's Turn";
  createBoard();
}
