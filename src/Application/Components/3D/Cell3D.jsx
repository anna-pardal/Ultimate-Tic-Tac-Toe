import { useRef } from "react";
import { Box, Icosahedron } from "@react-three/drei";
import { useSpinningAnimation } from "./SpinningAnimation";

export function Cell3D({ state }) {
  const objRef = useRef(null);
  useSpinningAnimation(objRef, state);
  let obj;

  if (state === 1) {
    obj = (
      <Box ref={objRef} position={[0, 0, 3.25]} visible={state !== 0}>
        <meshStandardMaterial color={"red"} />
      </Box>
    );
  } else {
    obj = (
      <Icosahedron ref={objRef} position={[0, 0, 3]} visible={state !== 0}>
        <meshStandardMaterial color={"blue"} />
      </Icosahedron>
    );
  }

  return [
    <directionalLight color={0xffffff} intensity={0.5} position={[0, -3, 5]} />,
    obj,
  ];
}
