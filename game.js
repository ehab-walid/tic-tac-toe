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

  const isWon = () => winner;
  const isTie = () => tie;

  const setNames = (playerOneName, playerTwoName) => {
    players[0].name = playerOneName;
    players[1].name = playerTwoName;
  };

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
    setNames("player 1", "player 2");
  };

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
    isWon,
    isTie,
    resetGame,
    setNames,
  };
}

function DomController() {
  const controller = GameController();
  const game_area = document.querySelector(".game-area");
  const current_player = document.querySelector(".current-player");
  const result_area = document.querySelector(".result");
  const start_btn = document.querySelector(".start");
  const start_modal = document.getElementById("start-modal");
  const close_btn = document.getElementById("close-btn");
  const name_form = document.getElementById("name-form");

  const player_one_mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>close</title><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" /></svg>`;
  const player_two_mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>circle-outline</title><path d="M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" /></svg>`;
  game_area.addEventListener("click", (e) => {
    if (controller.isWon() || controller.isTie()) return;
    if (e.target.classList.contains("cell")) {
      const selectedCol = parseInt(e.target.dataset.column, 10);
      const selectedRow = parseInt(e.target.dataset.row, 10);
      controller.playRound(selectedCol, selectedRow);
      updateScreen();
    }
  });

  const updateScreen = () => {
    const board = controller.getBoard();
    current_player.textContent =
      "Current Player: " + controller.getActivePlayer().name;
    game_area.replaceChildren();
    board.forEach((row, index_r) => {
      row.forEach((col, index_c) => {
        const cell = document.createElement("button");
        cell.classList.add("cell");
        cell.dataset.column = index_c;
        cell.dataset.row = index_r;
        console.log(col.getValue())
        if (col.getValue() === 1) {
            cell.innerHTML = player_one_mark;
        } else if (col.getValue() === 2){
            cell.innerHTML = player_two_mark;
        } 
        game_area.appendChild(cell);
      });
    });

    if (controller.isWon()) {
      result_area.textContent = controller.getActivePlayer().name + " wins!";
    } else if (controller.isTie()) {
      result_area.textContent = "It's a tie!";
    } else {
      result_area.textContent = "";
    }
  };

  const reset_button = document.querySelector(".reset");
  reset_button.addEventListener("click", () => {
    controller.resetGame();
    updateScreen();
  });

  start_btn.addEventListener("click", () => {
    start_modal.showModal();
  });

  close_btn.addEventListener("click", () => {
    start_modal.close();
  });

  name_form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(e.target);

    const playerOneName = data.get("player_one");
    const playerTwoName = data.get("player_two");

    controller.setNames(playerOneName, playerTwoName);

    start_modal.close();
    updateScreen();
  });

  updateScreen();
}

DomController();
