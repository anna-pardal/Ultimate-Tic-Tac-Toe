import { Cell } from "./Cell";

export function SubBoard(props) {
  const components = [];

  for (let i = 0; i < 9; i++) {
    let cellId = props.boardId * 9 + i;

    components.push(
      <Cell
        key={cellId}
        id={cellId}
        state={props.board[i]}
        enabled={props.enabled}
        boardState={props.state}
        onCellClick={props.onChildClick}
        addCellRef={props.addCellRef}
        removeCellRef={props.removeCellRef}
      />
    );
  }

  const gridPlacements = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  return (
    <div className="grid-base sub-grid" style={{gridArea: gridPlacements[props.boardId]}}>
      {components}
    </div>
  );
}
