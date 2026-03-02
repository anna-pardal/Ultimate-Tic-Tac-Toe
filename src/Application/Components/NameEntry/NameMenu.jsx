import { AppState } from "../../State/AppState";
import { NameInput } from "./NameInput";

import "./InputMenu.css";

export function NameMenu({
  changeAppState,
  playerSettings,
  setPlayerSettings,
}) {

  const handleSub = (event) => {

    // Prevents the page from refreshing on submit
    event.preventDefault();           

    // Shuffles the player settings to randomize who goes first
    let shuffledSettings = playerSettings
      .map((value) => ({ value, sort: Math.random() }))       // Creates an array with the player and a sort key
      .sort((a, b) => a.sort - b.sort)                        // Sorts the array based on the sort key
      .map(({ value }) => value);                             // Creates an players array with the new order 

    // Updates the players with the new order
    setPlayerSettings(shuffledSettings);

    // Changes the app state to in game
    changeAppState(AppState.IN_GAME);
  };

  let components = [];

  // Creates the name input components for each player
  for (let i = 0; i < 2; i++) {

    // Function to update the name of the player
    const setName = (name) => {
      let newPlayerSettings = [[...playerSettings[0]], [...playerSettings[1]]];
      newPlayerSettings[i][0] = name;
      setPlayerSettings(newPlayerSettings);
    };

    // Function to update the CPU status of the player (Only one player can be CPU)
    const setIsCpu = () => {
      const clickedIsCpu = playerSettings[i][1];
      const newPlayerSettings = playerSettings.map(([name], index) => {
    
        // When unselecting a player's CPU checkbox, all players become non-CPU
        if (clickedIsCpu) {
          return [name, false];
        }

        // When selecting a player's CPU checkbox, only that player becomes CPU 
        return [name, index === i];
      });

      setPlayerSettings(newPlayerSettings);
    };

    components.push(
      <NameInput
        key={i}
        id={i}
        name={playerSettings[i][0]}
        cpu={playerSettings[i][1]}
        setName={setName}
        setIsCpu={setIsCpu}
      />
    );
  }

  return (
    <form className="name-menu-container" onSubmit={handleSub}>
      <h1 className="name-menu-title">Ultimate Tic Tac Toe</h1>
      {components}
      <div className="name-menu-submit-container">
        <input
          type="submit"
          className="name-menu-submit"
          value="Começar Jogo!"
        />
      </div>
    </form>
  );
}
