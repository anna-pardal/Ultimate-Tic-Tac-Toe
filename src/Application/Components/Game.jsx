import React, { useEffect, useState, useRef, useCallback } from "react";

import { SubBoard } from "./SubBoard";
import {
  advanceGameState,
  createGameState,
  handleCpu,
} from "../State/GameState";
import { Timer } from "./Timer";

import { AppState } from "../State/AppState";

import { GameWinner } from "../State/GameWinner";

import "./Game.css";

import { Canvas } from "@react-three/fiber";
import { Cell3D } from "./3D/Cell3D";
import { Board3D } from "./3D/Board3D";

export function Game({ changeAppState, setWinner, names, cpus }) {
  const [gameState, setGameState] = useState(createGameState());
  const cellRefs = useRef([]);
  const containerRef = useRef();

  const handleGameStateChange = useCallback(
    (newState) => {
      if (newState !== null) {
        setGameState(newState);

        if (newState.winner !== GameWinner.NONE) {
          changeAppState(AppState.GAME_OVER);
          setWinner(newState.winner);
        }
      }
    },
    [changeAppState, setWinner]
  );

  function onClick(id) {
    if (cpus[gameState.currentPlayer - 1]) return;

    let newState = advanceGameState(gameState, id);

    handleGameStateChange(newState);
  }

  useEffect(() => {
    if (cpus[gameState.currentPlayer - 1]) {
      setTimeout(() => {
        const newGameState = advanceGameState(gameState, handleCpu(gameState));
        handleGameStateChange(newGameState);
      }, 3000);
    }
  }, [gameState, cpus, handleGameStateChange]);

  function onTimeUp() {
    setWinner(gameState.currentPlayer === 1 ? 2 : 1);
    changeAppState(AppState.GAME_OVER);
  }

  function addCellRef(cellRef) {
    cellRefs.current.push(cellRef);
  }

  function removeCellRef(cellRef) {
    cellRefs.current.splice(cellRefs.current.indexOf(cellRef), 1);
  }

  function renderSubBoards() {
    const subBoards = [];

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
      <div
        className="game-cell-icon"
        style={{ display: "flex", flexDirection: "row" }}
      >
        <div style={{ width: "50%" }} className="icon-container">
          <Canvas>
            <Cell3D state={gameState.currentPlayer} />
          </Canvas>
        </div>
        <h1 style={{ width: "50%" }}>{name}</h1>
      </div>

      <div className="grid-base main-grid">{renderSubBoards()}</div>
      {cellRefs.current.length > 0 && (
        <Board3D board={gameState.board} cells={cellRefs} />
      )}

      <Timer
        currentPlayer={gameState.currentPlayer}
        initialTime={99}
        onTimerDone={onTimeUp}
      />
    </div>
  );
}
