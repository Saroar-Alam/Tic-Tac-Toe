let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;
let currentPlayer = "X";

const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
]

const statusEl = document.getElementById("status");
const boardEl = document.getElementById("board");
const resetBtn = document.getElementById("reset");

function createBoard() {
  boardEl.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("button");
    cell.className = "cell";
    cell.addEventListener("click", function () {
      handleClick(i);
    });
    boardEl.appendChild(cell);
  }
}

function handleClick(idex) {
  if (gameOver === true || board[idex] !== "") {
    return;
  }
  board[idex] = currentPlayer;
  boardEl.children[idex].textContent = currentPlayer;
  boardEl.children[idex].classList.add(currentPlayer);
  const winline = getWinline();
  if (winline) {
    statusEl.textContent = currentPlayer + " wins!";
    for (let i of winline) {
      boardEl.children[i].classList.add("win");
    }
    gameOver = true;
  }
  else if (!board.includes("")) {
    statusEl.textContent = "Match draw!";
    gameOver = true;
  }
  else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusEl.textContent = "Turn: " + currentPlayer;
  }
}

function getWinline() {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
      return pattern;
    }
  }
  return null;
}

function restart() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameOver = false;
  currentPlayer = "X";
  statusEl.textContent = "Turn: " + currentPlayer;
  createBoard();
}

resetBtn.addEventListener("click", restart)
createBoard();