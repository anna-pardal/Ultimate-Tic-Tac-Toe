import "./InputMenu.css";

import React from "react";

export function NameInput({ id, name, setName, cpu, setIsCpu }) {
  const getPlayerInputName = () => {
    return `p${id + 1}Name`;
  };

  const getPlayerCheckName = () => {
    return `p${id + 1}IsCpu`;
  };


  return (
    <div className="name-entry" style={{ gridArea: `B${id + 1}` }}>
      <label htmlFor={getPlayerInputName()}>Nome Jogador {id + 1}</label>
      <input
        name={getPlayerInputName()}
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <div className="name-entry-cpu-container">
        <div className="name-entry-cpu">
          <label htmlFor={getPlayerCheckName()}>CPU?</label>
          <input
            name={getPlayerCheckName()}
            checked={cpu}
            onChange={() => setIsCpu()}
            type="checkbox"
          ></input>
        </div>
      </div>
    </div>
  );
}
