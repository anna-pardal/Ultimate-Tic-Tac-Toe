import { Canvas } from "@react-three/fiber";
import { CellView3D } from "./CellView3D";

export function Board3D({ board, cells }) {
  return (
    <Canvas
      style={{
        pointerEvents: "none",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1,
      }}
    >
      {board.map((state, idx) => (
        <CellView3D key={idx} state={state} cellRef={cells.current[idx]} />
      ))}
    </Canvas>
  );
}
