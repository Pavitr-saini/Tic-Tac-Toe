let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let msgCont = document.querySelector(".msg-cont");
let winMes = document.querySelector("#win-mes");
let newGame = document.querySelector("#newgame");
let turnTurnLabel = document.querySelector("#current-turn");
let scoreOEl = document.querySelector("#score-o");
let scoreXEl = document.querySelector("#score-x");

let turnO = true;
let count = 0; // To track draw
let scoreO = 0;
let scoreX = 0;

const winPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

const resetGame = () => {
    turnO = true;
    count = 0;
    turnTurnLabel.innerText = "O";
    turnTurnLabel.style.color = "var(--color-o)";
    enableBox();
    msgCont.classList.add("hide");
    boxes.forEach(box => {
        box.classList.remove("win");
        box.style.color = "";
    });
};

const disableBox = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enableBox = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "var(--color-o)";
            turnO = false;
            turnTurnLabel.innerText = "X";
            turnTurnLabel.style.color = "var(--color-x)";
        } else {
            box.innerText = "X";
            box.style.color = "var(--color-x)";
            turnO = true;
            turnTurnLabel.innerText = "O";
            turnTurnLabel.style.color = "var(--color-o)";
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if (count === 9 && !isWinner) {
            gameDraw();
        }
    });
});

const gameDraw = () => {
    winMes.innerText = `Game was a Draw.`;
    winMes.style.color = "white"; // white for draw
    msgCont.classList.remove("hide");
    disableBox();
};

const updateScore = (winner) => {
    if (winner === "O") {
        scoreO++;
        scoreOEl.innerText = scoreO;
    } else if (winner === "X") {
        scoreX++;
        scoreXEl.innerText = scoreX;
    }
};

const showWinner = (winner, pattern) => {
    winMes.innerText = `Congratulations, Winner is ${winner}`;
    winMes.style.color = "var(--color-win)"; // Green for win
    
    // Highlight winning boxes
    pattern.forEach(index => {
        boxes[index].classList.add("win");
    });

    updateScore(winner);
    msgCont.classList.remove("hide");
    disableBox();
};

const checkWinner = () => {
    for (let pattern of winPattern) {
        let position1 = boxes[pattern[0]].innerText;
        let position2 = boxes[pattern[1]].innerText;
        let position3 = boxes[pattern[2]].innerText;

        if (position1 != "" && position2 != "" && position3 != "") {
            if (position1 === position2 && position2 === position3) {
                showWinner(position1, pattern);
                return true;
            }
        }
    }
    return false;
};

newGame.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);