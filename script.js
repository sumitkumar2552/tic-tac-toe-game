const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const xScoreEl = document.getElementById("xScore");
const oScoreEl = document.getElementById("oScore");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let xScore = 0;
let oScore = 0;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});

function handleClick(e) {
    const index = e.target.dataset.index;

    if (!gameActive || board[index] !== "") return;

    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    checkResult();
}

function checkResult() {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            gameActive = false;
            statusText.textContent = `Player ${currentPlayer} wins!`;
            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");

            if (currentPlayer === "X") {
                xScore++;
                xScoreEl.textContent = xScore;
            } else {
                oScore++;
                oScoreEl.textContent = oScore;
            }
            return;
        }
    }

    if (!board.includes("")) {
        gameActive = false;
        statusText.textContent = "It's a tie!";
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "X";
    statusText.textContent = "Player X's turn";
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("win");
    });
}
