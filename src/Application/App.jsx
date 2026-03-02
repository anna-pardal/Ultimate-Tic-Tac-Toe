import { useState } from "react";
import { Game } from "./Components/Game";
import { AppState } from "./State/AppState";
import { GameWinner } from "./State/GameWinner";
import { NameMenu } from "./Components/NameEntry/NameMenu";
import { GameOverDisplay } from "./Components/GameOverDisplay";

function App() {

  // Creates the app state and a function to update it
  const [state, setState] = useState(AppState.NAME_ENTRY);
  const [winner, setWinner] = useState(GameWinner.NONE);

  const [playerSettings, setPlayerSettings] = useState([
    ["", false],
    ["", false],
  ]);
  
  const names = playerSettings.map(([name]) => name);
  const cpus = playerSettings.map(([_, cpu]) => cpu);

  let component = null;

  switch (state) {
    case AppState.NAME_ENTRY:
      component = (
        <NameMenu
          changeAppState={setState}
          playerSettings={playerSettings}
          setPlayerSettings={setPlayerSettings}
        />
      );
      break;
    case AppState.IN_GAME:
      component = (
        <Game
          changeAppState={setState}
          setWinner={setWinner}
          names={names}
          cpus={cpus}
        />
      );
      break;
    case AppState.GAME_OVER:
      component = (
        <GameOverDisplay
          names={names}
          winner={winner}
          changeAppState={setState}
        ></GameOverDisplay>
      );
      break;
    default:
      component = <p>Invalid state.</p>;
      break;
  }

  return component;
}

export default App;
