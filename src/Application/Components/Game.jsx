import { useEffect, useState, useRef, useCallback } from "react";
import { Canvas } from "@react-three/fiber";

import { GameWinner } from "../State/GameWinner";
import { AppState } from "../State/AppState";
import { Board3D } from "./3D/Board3D";
import { SubBoard } from "./SubBoard";
import { Cell3D } from "./3D/Cell3D";
import { Timer } from "./Timer";
import {
  createGameState,
  advanceGameState,
  handleCpu,
} from "../State/GameState";

import "./Game.css";

export function Game({ 
  changeAppState, setWinner, names, cpus 
}) {

  const [gameState, setGameState] = useState(createGameState());
  const containerRef = useRef();
  const cellRefs = useRef([]);

  function onClick(id) {

    // If the current player is a CPU, ignore clicks
    if (cpus[gameState.currentPlayer - 1]) return;

    // Advances the game state based on the clicked cell and updates the game state
    let newState = advanceGameState(gameState, id);

    // If the move is valid, update the game state and check for a winner
    handleGameStateChange(newState);
  }

  // useCallback to memoize the handleGameStateChange function and prevent unnecessary re-renders
  const handleGameStateChange = useCallback(
    (newState) => {
      if (newState !== null) {
        setGameState(newState);

        // If there is a winner, change the app state to game over and set the winner
        if (newState.winner !== GameWinner.NONE) {
          changeAppState(AppState.GAME_OVER);
          setWinner(newState.winner);
        }
      }
    },

    // Dependencies for the useCallback hook (If this change, the function will be recreated)
    [changeAppState, setWinner]
  );

  // useEffect executes whenever the game state changes
  useEffect(() => {

    // If the current player is a CPU
    if (cpus[gameState.currentPlayer - 1]) {

      // Waits 3 seconds and then makes the CPU move
      setTimeout(() => {

        // Advances the game state based on the CPU's move and updates the game state
        const newGameState = advanceGameState(gameState, handleCpu(gameState));
        handleGameStateChange(newGameState);

      }, 3000);
    }
  }, [gameState, cpus, handleGameStateChange]);

  function onTimeUp() {
    // When a player's timer runs out, the other player wins
    setWinner(gameState.currentPlayer === 1 ? 2 : 1);
    changeAppState(AppState.GAME_OVER);
  }

  // Functions to add and remove cell refs for the 3D board
  function addCellRef(cellRef) {
    cellRefs.current.push(cellRef);
  }

  // Function to remove a cell ref from the cellRefs array
  function removeCellRef(cellRef) {
    cellRefs.current.splice(cellRefs.current.indexOf(cellRef), 1);
  }

  function renderSubBoards() {
    const subBoards = [];

    // Creates the 9 sub-board components and passes the necessary props to them
    for (let i = 0; i < 9; i++) {
      subBoards.push(
        <SubBoard
          key={i}
          boardId={i}
          state={gameState.boardProgress[i]}
          board={gameState.board.slice(i * 9, i * 9 + 9)}
          enabled={
            gameState.currentSubBoard === i ||
            (gameState.currentSubBoard === -1 &&
              gameState.boardProgress[i] === 0)
          }
          onChildClick={onClick}
          addCellRef={addCellRef}
          removeCellRef={removeCellRef}
        />
      );
    }

    return subBoards;
  }

  let name = names[gameState.currentPlayer - 1];

  if (cpus[gameState.currentPlayer - 1]) {
    name += " (CPU)";
  }

  return (
    <div ref={containerRef} className="game-container">
      <div className="game-cell-icon" style={{ display: "flex", flexDirection: "row" }}>
        <div style={{ width: "50%" }} className="icon-container">
          <Canvas>
            <Cell3D state={gameState.currentPlayer} />
          </Canvas>
        </div>
        <h1 style={{ width: "50%" }}>{name}</h1>
      </div>

      <div className="grid-base main-grid">{renderSubBoards()}</div>
      {cellRefs.current.length > 0 && ( <Board3D board={gameState.board} cells={cellRefs} />)}

      <Timer
        currentPlayer={gameState.currentPlayer}
        initialTime={99}
        onTimerDone={onTimeUp}
      />
    </div>
  );
}
