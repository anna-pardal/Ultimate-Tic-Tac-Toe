import { GameWinner } from "./GameWinner";

// Creates the initial game state
export function createGameState() {
  let state = {};

  state.turnId = 0;

  state.currentPlayer = 1;
  state.currentSubBoard = Math.floor(Math.random() * 9);
  state.prevSubBoard = null;

  state.board = new Array(9 * 9);         // Game Board
  state.boardProgress = new Array(9);     // Progress of each sub-board

  state.wonSubBoards = [0, 0];

  state.board.fill(GameWinner.NONE);
  state.boardProgress.fill(GameWinner.NONE);

  state.winner = GameWinner.NONE;

  return state;
}

export function advanceGameState(oldState, cellId) {
  const boardIdx = Math.floor(cellId / 9);
  const cellIdx = cellId % 9;

  if (
    oldState.board[cellId] !== GameWinner.NONE ||
    oldState.boardProgress[boardIdx] !== GameWinner.NONE
  ){
    return null;
  }

  let newState = copyGameState(oldState);

  newState.board[cellId] = newState.currentPlayer;

  for (let i = 0; i < 9; i++) {
    newState.boardProgress[i] = getBoardWinner(
      getSubBoard(newState, i)
    );
  }

  newState.wonSubBoards = [
    newState.boardProgress.filter((w) => w === GameWinner.P1).length,
    newState.boardProgress.filter((w) => w === GameWinner.P2).length,
  ];

  let supposedWinner = getBoardWinner(newState.boardProgress);

  if (supposedWinner === GameWinner.DRAW) {
    if (newState.wonSubBoards[0] > newState.wonSubBoards[1]) {
      supposedWinner = GameWinner.P1;
    } else if (newState.wonSubBoards[1] > newState.wonSubBoards[0]) {
      supposedWinner = GameWinner.P2;
    }
  }

  newState.winner = supposedWinner;

  newState.turnId = oldState.turnId + 1;
  newState.currentPlayer = getOppositePlayer(oldState.currentPlayer);
  newState.currentSubBoard =
    newState.boardProgress[cellIdx] === GameWinner.NONE ? cellIdx : -1;

  return newState;
}


function copyGameState(oldState) {
  let copiedState = { ...oldState };

  copiedState.board = [...oldState.board];
  copiedState.boardProgress = [...oldState.boardProgress];
  copiedState.wonSubBoards = [...oldState.wonSubBoards];
  
  return copiedState;
}

function getBoardWinner(board) {
  for (let winner = GameWinner.P1; winner < GameWinner.DRAW; winner++) {
    //Lines
    for (let i = 0; i < 9; i += 3) {
      if (board.slice(i, i + 3).filter((w) => w === winner).length === 3) {
        return winner;
      }
    }

    //Columns
    for (let i = 0; i < 3; i++) {
      if (
        board[i] === winner &&
        board[i + 3] === winner &&
        board[i + 6] === winner
      ) {
        return winner;
      }
    }

    if (board[0] === winner && board[4] === winner && board[8] === winner) {
      return winner;
    }

    if (board[2] === winner && board[4] === winner && board[6] === winner) {
      return winner;
    }
  }

  if (isBoardFull(board)) {
    return GameWinner.DRAW;
  }

  return GameWinner.NONE;
}

function isBoardFull(board) {
  return board.filter((w) => w === GameWinner.NONE).length === 0;
}


function getSubBoard(gameState, subBoardIdx){
  return gameState.board.slice(subBoardIdx * 9, subBoardIdx * 9 + 9);
}


function getOppositePlayer(playerId){
  
  if(playerId === GameWinner.P1)
    return GameWinner.P2;

  if(playerId === GameWinner.P2)
    return GameWinner.P1;

  return GameWinner.INVALID;
}

export function handleCpu(gameState) {

  let cell;

  while (true) {
    if(gameState.currentSubBoard < 0)
    {
      cell = Math.floor(Math.random() * gameState.board.length);
    }
    else
    {
      cell = gameState.currentSubBoard * 9 + Math.floor(Math.random() * 9); 
    }

    if(advanceGameState(gameState, cell) !== null){
      break;
    }
  }

  return cell;
}