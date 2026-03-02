import { AppState } from "../../State/AppState";

import "./InputMenu.css";
import React from "react";
import { NameInput } from "./NameInput";

export function NameMenu({
  changeAppState,
  playerSettings,
  setPlayerSettings,
}) {
  const handleSub = (event) => {
    event.preventDefault();

    let shuffledSettings = playerSettings
      .map((value) => ({ value, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ value }) => value);

    setPlayerSettings(shuffledSettings);

    changeAppState(AppState.IN_GAME);
  };

  let components = [];

  for (let i = 0; i < 2; i++) {
    const setName = (name) => {
      let newPlayerSettings = [[...playerSettings[0]], [...playerSettings[1]]];
      newPlayerSettings[i][0] = name;
      setPlayerSettings(newPlayerSettings);
    };

    const setIsCpu = () => {
      let newPlayerSettings = [[...playerSettings[0]], [...playerSettings[1]]];

      if (playerSettings[i][1] === true) {
        newPlayerSettings[0][1] = false;
        newPlayerSettings[1][1] = false;
      } else {
        newPlayerSettings[i][1] = true;
        newPlayerSettings[1 - i][1] = false;
      }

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
