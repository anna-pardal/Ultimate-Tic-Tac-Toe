import { View } from "@react-three/drei";
import { Cell3D } from "./Cell3D";

export function CellView3D({ state, cellRef }) {
  return (
    <View track={cellRef}>
      <Cell3D state={state}></Cell3D>
    </View>
  );
}
