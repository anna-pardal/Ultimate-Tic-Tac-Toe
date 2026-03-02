import React, { useState, useEffect } from "react";

import "./Timer.css";

export function Timer({initialTime, currentPlayer, onTimerDone }) {
  const [state, setState] = useState([initialTime, initialTime]);

  const playerId = currentPlayer - 1;

  useEffect(() => {
    const intId = setInterval(() => {

      if (state[playerId] > 0) {
        let newState = [...state];

        newState[playerId] = state[playerId] - 1;

        if (newState[playerId] === 0) {
          onTimerDone();
        }

        setState(newState);
      }
    }, 1000);

    return () => clearInterval(intId);
  }, [initialTime, onTimerDone, playerId, state]);

  return (
    <div className="game-timer">
      <div className="timer">
        <h1 className="timer-paragraph">TEMPO RESTANTE</h1>
        <h2 className="timer-paragraph">{state[playerId]}</h2>
      </div>
    </div>
  );
}
