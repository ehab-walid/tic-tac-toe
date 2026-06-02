const prompt = require('prompt-sync')({sigint: true});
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

  const getBoard = () => {
    return board;
  };

  const printBoard = () => {
    const board_with_values = board.map((rows) =>
      rows.map((cell) => cell.getValue()),
    );
    console.log(board_with_values);
  };

  const addMove = (column, row, player) => {
    if (board[row][column].getValue() === 0) {
      board[row][column].addToken(player);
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
    // The missing diagonal (Top-Right to Bottom-Left)
    if (isWinningLine(0, 2, 1, 1, 2, 0)) return true;

    return false;
  };

  const resetBoard = () => {
    createBoard();
  };

  return { getBoard, printBoard, addMove, checkBoard, resetBoard };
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

  const displayCurrPlayer = () => {
    console.log(activePlayer["name"] + "'s turn");
  };

  const switchPlayer = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const displayWinner = () => {
    console.log(activePlayer.name + " wins!");
  };

  const playRound = () => {
    let row = prompt("Enter row number: ");
    let col = prompt("Enter column number: ");
    while (board.addMove(col, row, activePlayer.token) === 0) {
      console.log("Cell unavailable!");
      row = prompt("Enter row number: ");
      col = prompt("Enter column number: ");
    }
    if (board.checkBoard()) {
      displayWinner();
      board.resetBoard();
    }
    board.printBoard();
    switchPlayer();
    displayCurrPlayer();
    playRound();
  };

  board.printBoard();
  displayCurrPlayer();
  playRound();
  //   board.addMove(1, 2, controller.activePlayer.token);

  return { displayCurrPlayer, activePlayer };
}

const controller = GameController();
