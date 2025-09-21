function Gameboard() {
    let board = ['','','','','','','','',''];

    function getBoard() {
        return board;
    }

    function setCell(index, marker) {
        board[index] = marker;
    }

    function reset() {
        board = ['','','','','','','','',''];
    }
    return { getBoard, setCell, reset };
}

function Player(marker) {
    return { marker };
}

function GameController() {
    const myBoard = Gameboard();
    const player1 = Player('X');
    const player2 = Player('O');
    let currentPlayer = player1;
    let gameOver = false;

    function switchPlayer() {
       currentPlayer = (currentPlayer === player1) ? player2 : player1;
    }

    function playTurn(index) {
        if (gameOver) return;

        if(!myBoard.getBoard()[index]) {
            myBoard.setCell(index, currentPlayer.marker);
            if(checkWin()) {
                gameOver = true;
                return "Player " + currentPlayer.marker + " wins!";
            } else if (checkTie()) {
                gameOver = true;
                return "It's a tie!";
            } else {
                switchPlayer();
            }
        }
    }

    function checkWin() {
        const board = myBoard.getBoard();
        const winningCombo = [
            [0,1,2], [3,4,5], [6,7,8],
            [0,3,6], [1,4,7], [2,5,8],
            [0,4,8], [2,4,6]
        ]

        for(let i = 0; i < winningCombo.length; i++) {
            const [a,b,c] = winningCombo[i];
            if(board[a] && board[a] === board[b] && board[a] === board[c]) {
                return true;
            }
        }
        return false;
    }

    function checkTie() {
        return myBoard.getBoard().every(cell => cell !== '');
    }

    function resetGame() {
        myBoard.reset();
        currentPlayer = player1;
        gameOver = false;
    }

    function getBoard() {
        return myBoard.getBoard();
    }

    return { playTurn, resetGame, getBoard };
}

function DisplayController() {
    const cells = document.querySelectorAll('.cell');
    const game = GameController();
    const message = document.getElementById('message');
    const resetBtn = document.getElementById('reset');

    function render() {
        const board = game.getBoard();
        for(let i = 0; i < board.length; i++) {
            cells[i].textContent = board[i];
        }
    }

    function addListeners() {
        cells.forEach((cell, index) => {
            cell.addEventListener('click', () => {
                const result = game.playTurn(index);
                render();
                if (result) {
                    message.textContent = result;
                }
            });
        });

        resetBtn.addEventListener('click', () => {
            game.resetGame();
            render();
            message.textContent = '';
        });
    }

    function init() {
        addListeners();
        render();
    }

    init();
}

window.onload = () => {
    DisplayController();  // run after the page is ready
};