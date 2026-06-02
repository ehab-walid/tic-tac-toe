function Gameboard() {
  const rows = 3;
  const columns = 3;
  const board = [];

  const createBoard = () => {
    for (let i = 0; i < rows; i++) {
      board[i] = [];
      for (let j = 0; j < columns; j++) {
        board[i].push(Cell());
      }
    }
    return board;
  };

  createBoard();

  const getBoard = () => board;

  const printBoard = () => {
    const board_with_values = board.map((rows) =>
      rows.map((cell) => cell.getValue()),
    );
    console.log(board_with_values);
  };

  const addMove = (column, row, player) => {
    if (column < 0 || column > 2 || row < 0 || row > 2) {
      return -1;
    }
    if (board[row][column].getValue() === 0) {
      board[row][column].addToken(player);
      return 1;
    } else {
      return 0;
    }
  };
  const checkBoard = () => {
    // Helper to safely get the value
    const getVal = (r, c) => board[r][c].getValue();

    // Helper to check 3 specific cells for a win
    const isWinningLine = (r1, c1, r2, c2, r3, c3) => {
      const firstVal = getVal(r1, c1);

      // 1. Check if the value is NOT 0 (not empty)
      // 2. Check if it matches the other two cells
      return (
        firstVal !== 0 &&
        firstVal === getVal(r2, c2) &&
        firstVal === getVal(r3, c3)
      );
    };

    // Check Rows
    if (isWinningLine(0, 0, 0, 1, 0, 2)) return true;
    if (isWinningLine(1, 0, 1, 1, 1, 2)) return true;
    if (isWinningLine(2, 0, 2, 1, 2, 2)) return true;

    // Check Columns
    if (isWinningLine(0, 0, 1, 0, 2, 0)) return true;
    if (isWinningLine(0, 1, 1, 1, 2, 1)) return true;
    if (isWinningLine(0, 2, 1, 2, 2, 2)) return true;

    // Check Diagonals
    if (isWinningLine(0, 0, 1, 1, 2, 2)) return true;
    if (isWinningLine(0, 2, 1, 1, 2, 0)) return true;

    return false;
  };

  const isFull = () => {
    return board.every((row) => row.every((cell) => cell.getValue() != 0));
  };

  const resetBoard = () => {
    createBoard();
  };

  return { getBoard, printBoard, addMove, checkBoard, resetBoard, isFull };
}

function Cell() {
  let value = 0;

  const addToken = (player) => {
    value = player;
  };

  const getValue = () => {
    return value;
  };

  return { getValue, addToken };
}

function GameController() {
  let playerOneName = "player 1";
  let playerTwoName = "player 2";

  let board = Gameboard();

  const players = [
    { name: playerOneName, token: 1 },
    { name: playerTwoName, token: 2 },
  ];

  let activePlayer = players[0];
  let gameActive = true;

  let winner = false;
  let tie = false;

  const getWinner = () => winner;

  const getActivePlayer = () => activePlayer;
  const displayCurrPlayer = () => {
    console.log(activePlayer["name"] + "'s turn");
  };

  const switchPlayer = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const displayWinner = () => {
    console.log(activePlayer.name + " wins!");
  };

  const resetGame = () => {
    board.resetBoard();
    activePlayer = players[0];
    winner = false;
    tie = false;
  }

  const playRound = (col, row) => {
    // board.printBoard();
    // displayCurrPlayer();

    // let row, col;
    const moveResult = board.addMove(col, row, activePlayer.token);
    if (moveResult === 0) {
      console.log("Cell unavailable!");
    } else {
      console.log("Please enter a value between 0 and 2");
    }

    if (board.checkBoard()) {
      winner = true;
    } else if (board.isFull()) {
      tie = true;
    } else {
      switchPlayer();
    }
  };

  return {
    playRound,
    getActivePlayer,
    getBoard: board.getBoard,
    getWinner,
    resetGame,
  };
}

function DomController() {
  const controller = GameController();
  const game_area = document.querySelector(".game-area");
  const board = controller.getBoard();
  const current_player = document.querySelector(".current-player");
  const result_area = document.querySelector(".result");

  const updateScreen = () => {
    current_player.textContent =
      "Current Player: " + controller.getActivePlayer().name;
    game_area.replaceChildren();
    board.forEach((row, index_r) => {
      row.forEach((col, index_c) => {
        const cell = document.createElement("button");
        cell.classList.add("cell");
        cell.dataset.column = index_c;
        cell.dataset.row = index_r;
        cell.textContent = col.getValue();
        game_area.appendChild(cell);
      });
    });

    if (controller.getWinner()) {
      result_area.textContent = controller.getActivePlayer().name + " wins!";
    }

    const clickHandler = (e) => {
      const selectedCol = e.target.dataset.column;
      const selectedRow = e.target.dataset.row;
      console.log("clicked");
      controller.playRound(selectedCol, selectedRow);
      updateScreen();
    };
    if (!controller.getWinner()) {
      const cells = document.querySelectorAll(".cell");
      cells.forEach((cell) => {
        cell.addEventListener("click", clickHandler);
      });
    }
  };

  const reset_button = document.querySelector(".reset");
  reset_button.addEventListener("click", () => {
    controller.resetGame();
    updateScreen();
  });

  updateScreen();
}

DomController();
