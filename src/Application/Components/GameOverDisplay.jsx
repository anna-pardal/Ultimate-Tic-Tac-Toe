import { GameWinner } from "../State/GameWinner";
import { AppState } from "../State/AppState";

import "./GameOverDisplay.css";

export function GameOverDisplay({ names, winner, changeAppState }) {
  let component;

  const onClick = () => {
    changeAppState(AppState.NAME_ENTRY);
  };

  if (winner === GameWinner.DRAW) {
    component = (
      <div>
        <p>Que pena...</p>
        <p className="game-over-emph">Ninguém Ganhou!</p>
      </div>
    );
  } else {
    component = (
      <div>
        <p>Que pena, {names[1 - (winner - 1)]}...</p>
        <p className="game-over-emph">{names[winner - 1]} ganhou!</p>
      </div>
    );
  }
  
  return (
    <div className="game-over-container">
      {component}
      <button onClick={onClick}>Voltar a Jogar</button>
    </div>
  );
}
