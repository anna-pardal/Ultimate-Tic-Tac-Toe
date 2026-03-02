import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import { useRef } from "react";

export function useSpinningAnimation(objRef, state) {
  const objDatRef = useRef({ init: false, scale: 0.0, speed: 0.5 });

  useFrame((_, delta) => {
    if (objRef.current) {
      if (!objRef.current.visible) return;

      if (!objDatRef.current.init) {
        objDatRef.current.init = true;
        objRef.current.scale.set(0, 0, 0);
      } else {
        objRef.current.rotation.x += delta * objDatRef.current.speed;
        objRef.current.rotation.z += delta * objDatRef.current.speed;

        const desiredScale = state > 0 ? 1.0 : 0.0;

        objDatRef.current.scale = MathUtils.damp(
          objDatRef.current.scale,
          desiredScale,
          3.5,
          delta
        );

        objRef.current.scale.set(
          objDatRef.current.scale,
          objDatRef.current.scale,
          objDatRef.current.scale
        );

        if (objDatRef.current.timer > 0.0) {
          objDatRef.current.timer -= delta;
        }
      }
    }
  });
}
