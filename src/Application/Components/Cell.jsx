import { useEffect, useRef } from "react";

import "./Cell.css";

export function Cell({
  id,                       // ID
  enabled,                  // Whether the cell is clickable
  boardState,               // 0 for empty, 1 for player 1, 2 for player 2
  onCellClick,              // Callback for when the cell is clicked
  addCellRef,               // Function to add the cell's ref to the parent component
  removeCellRef,            // Function to remove the cell's ref from the parent component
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
