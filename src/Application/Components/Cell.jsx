import React, { useEffect, useRef } from "react";

import "./Cell.css";

export function Cell({
  id,
  enabled,
  boardState,
  onCellClick,
  addCellRef,
  removeCellRef,
}) {
  const cellRef = useRef();

  let cellClass;

  switch (boardState) {
    case 1:
      cellClass = "cell-base cell-p1";
      break;
    case 2:
      cellClass = "cell-base cell-p2";
      break;
    default:
      cellClass = "cell-base cell-normal";
      break;
  }

  useEffect(() => {
    addCellRef(cellRef);

    return () => {
      removeCellRef(cellRef);
    };
  }, [addCellRef, removeCellRef]);

  const wrappedClick = () => {
    onCellClick(id);
  };

  return (
    <button
      type="button"
      ref={cellRef}
      className={cellClass}
      disabled={!enabled}
      onClick={wrappedClick}
    ></button>
  );
}
