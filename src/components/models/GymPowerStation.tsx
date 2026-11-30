import * as THREE from "three";
import { finishes, useParts } from "@/components/kit/codeModel";

type GymPowerStationProps = {
  color?: string;
};

export default function GymPowerStation({ color = "rgb(255, 69, 0)" }: GymPowerStationProps) {
  const f = useParts(() => finishes(color), [color]);

  const g = useParts(() => {
    const box = new THREE.BoxGeometry(1, 1, 1);
    const cylinder = new THREE.CylinderGeometry(1, 1, 1, 32);
    const torus = new THREE.TorusGeometry(1, 0.2, 16, 32);

    return { box, cylinder, torus };
  }, []);

  return (
    <group name="gym-power-station">
      {/* Heavy Main Frame Structure */}
      <group name="part-frame">
        {/* 4 Main Steel Upright Posts */}
        {[-0.9, 0.9].map((x) =>
          [-0.7, 0.7].map((z) => (
            <group key={`upright-${x}-${z}`} position={[x, 1.8, z]}>
              <mesh name="post" geometry={g.box} material={f.trim} scale={[0.12, 3.6, 0.12]} />
              {/* Corner reinforcement plates */}
              <mesh name="plate-bottom" geometry={g.box} material={f.paint} position={[0, -1.75, 0]} scale={[0.22, 0.1, 0.22]} />
              <mesh name="plate-top" geometry={g.box} material={f.paint} position={[0, 1.75, 0]} scale={[0.22, 0.1, 0.22]} />
            </group>
          ))
        )}

        {/* Floor Base Stabilizers */}
        {[-0.9, 0.9].map((x) => (
          <mesh key={`base-bar-${x}`} geometry={g.box} material={f.trim} position={[x, 0.05, 0]} scale={[0.14, 0.1, 1.8]} />
        ))}
        {[-0.7, 0.7].map((z) => (
          <mesh key={`cross-base-${z}`} geometry={g.box} material={f.paint} position={[0, 0.05, z]} scale={[2.0, 0.1, 0.14]} />
        ))}

        {/* Top Connecting Beams */}
        {[-0.7, 0.7].map((z) => (
          <mesh key={`top-beam-${z}`} geometry={g.box} material={f.paint} position={[0, 3.55, z]} scale={[2.0, 0.12, 0.14]} />
        ))}
        {[-0.9, 0.9].map((x) => (
          <mesh key={`top-side-beam-${x}`} geometry={g.box} material={f.trim} position={[x, 3.55, 0]} scale={[0.14, 0.12, 1.6]} />
        ))}

        {/* Multi-Grip Pull-Up Bar System */}
        <mesh name="pullup-bar-main" geometry={g.cylinder} material={f.chrome} position={[0, 3.6, 0.7]} rotation-z={Math.PI / 2} scale={[0.022, 1.7, 0.022]} />
        {[-0.35, 0.35].map((x) => (
          <group key={`pullup-grip-${x}`} position={[x, 3.6, 0.55]}>
            <mesh geometry={g.cylinder} material={f.rubber} rotation-x={Math.PI / 2} scale={[0.024, 0.3, 0.024]} />
          </group>
        ))}

        {/* Brand Name Plate */}
        <mesh name="brand-plate" geometry={g.box} material={f.paint} position={[0, 3.4, 0.7]} scale={[0.8, 0.18, 0.02]} />
      </group>

      {/* Workout Adjustable Bench */}
      <group name="part-bench">
        {/* Bench Main Frame Rail */}
        <mesh name="bench-rail" geometry={g.box} material={f.trim} position={[0, 0.35, 0.1]} scale={[0.1, 0.1, 1.4]} />
        {/* Bench Front & Rear Feet */}
        <mesh name="bench-front-leg" geometry={g.box} material={f.trim} position={[0, 0.18, 0.75]} scale={[0.5, 0.36, 0.08]} />
        <mesh name="bench-rear-leg" geometry={g.box} material={f.trim} position={[0, 0.18, -0.55]} scale={[0.4, 0.36, 0.08]} />

        {/* Bench Seat Cushion */}
        <mesh name="bench-seat" geometry={g.box} material={f.rubber} position={[0, 0.45, -0.4]} scale={[0.34, 0.08, 0.35]} />
        {/* Bench Backrest Cushion (Slightly Inclined) */}
        <mesh name="bench-backrest" geometry={g.box} material={f.rubber} position={[0, 0.62, 0.25]} rotation-x={-0.25} scale={[0.34, 0.08, 0.9]} />
        {/* Red Accent Stitching / Trim */}
        <mesh name="bench-trim" geometry={g.box} material={f.paint} position={[0, 0.57, 0.25]} rotation-x={-0.25} scale={[0.35, 0.02, 0.91]} />

        {/* Bench Adjustment Incline Arm */}
        <mesh name="bench-incline-arm" geometry={g.cylinder} material={f.chrome} position={[0, 0.48, 0.2]} rotation-x={0.4} scale={[0.015, 0.45, 0.015]} />
      </group>

      {/* Olympic Barbell & Weight Plates */}
      <group name="part-barbell">
        {/* J-Cup Hooks holding the barbell on front posts */}
        {[-0.9, 0.9].map((x) => (
          <group key={`jcup-${x}`} position={[x, 1.5, 0.7]}>
            <mesh name="jcup-base" geometry={g.box} material={f.paint} scale={[0.14, 0.18, 0.16]} />
            <mesh name="jcup-lip" geometry={g.box} material={f.alloy} position={[0, 0.08, 0.08]} scale={[0.13, 0.08, 0.04]} />
          </group>
        ))}

        {/* Olympic Barbell Bar (Chrome) */}
        <mesh name="barbell-shaft" geometry={g.cylinder} material={f.chrome} position={[0, 1.62, 0.7]} rotation-z={Math.PI / 2} scale={[0.02, 2.2, 0.02]} />
        {[-0.7, 0.7].map((x) => (
          <mesh key={`knurl-${x}`} geometry={g.cylinder} material={f.alloy} position={[x, 1.62, 0.7]} rotation-z={Math.PI / 2} scale={[0.022, 0.35, 0.022]} />
        ))}
        {/* Barbell Sleeves */}
        {[-1.0, 1.0].map((x) => (
          <mesh key={`sleeve-${x}`} geometry={g.cylinder} material={f.chrome} position={[x * 1.15, 1.62, 0.7]} rotation-z={Math.PI / 2} scale={[0.038, 0.45, 0.038]} />
        ))}

        {/* Heavy Olympic Bumper Weight Plates (Red/Black) */}
        {[-1.0, 1.0].map((side) => (
          <group key={`plates-${side}`} position={[side * 1.22, 1.62, 0.7]}>
            {/* 45lb Bumper Plate 1 (Primary Color / Red) */}
            <mesh geometry={g.cylinder} material={f.paint} rotation-z={Math.PI / 2} position={[side * 0.02, 0, 0]} scale={[0.38, 0.05, 0.38]} />
            {/* 45lb Bumper Plate 2 (Black Rubber) */}
            <mesh geometry={g.cylinder} material={f.rubber} rotation-z={Math.PI / 2} position={[side * 0.08, 0, 0]} scale={[0.38, 0.05, 0.38]} />
            {/* 25lb Bumper Plate (Secondary) */}
            <mesh geometry={g.cylinder} material={f.alloy} rotation-z={Math.PI / 2} position={[side * 0.14, 0, 0]} scale={[0.3, 0.04, 0.3]} />
            {/* Spring Barbell Collar Clip */}
            <mesh geometry={g.torus} material={f.chrome} rotation-y={Math.PI / 2} position={[side * 0.18, 0, 0]} scale={[0.04, 0.04, 0.04]} />
          </group>
        ))}
      </group>

      {/* Dual Weight Stacks & Cable Pulleys */}
      <group name="part-cables">
        {/* Left & Right Weight Stack Enclosures (at rear posts) */}
        {[-0.9, 0.9].map((x) => (
          <group key={`weight-stack-${x}`} position={[x, 1.6, -0.7]}>
            {/* Guide Rods */}
            {[-0.1, 0.1].map((dx) => (
              <mesh key={`guide-${dx}`} geometry={g.cylinder} material={f.chrome} position={[dx, 0, 0]} scale={[0.012, 2.8, 0.012]} />
            ))}
            {/* Weight Plate Stack (12 Stacked Metal Plates) */}
            {Array.from({ length: 12 }).map((_, i) => (
              <mesh key={`stack-plate-${i}`} geometry={g.box} material={f.alloy} position={[0, -1.1 + i * 0.12, 0]} scale={[0.32, 0.09, 0.18]} />
            ))}
            {/* Selector Pin Key */}
            <mesh geometry={g.cylinder} material={f.paint} position={[0, -0.26, 0.1]} rotation-x={Math.PI / 2} scale={[0.015, 0.12, 0.015]} />
          </group>
        ))}

        {/* High Pulley Wheels & Cables */}
        {[-0.9, 0.9].map((x) => (
          <group key={`top-pulley-${x}`} position={[x, 3.5, -0.7]}>
            <mesh geometry={g.cylinder} material={f.trim} rotation-x={Math.PI / 2} scale={[0.08, 0.03, 0.08]} />
            <mesh geometry={g.cylinder} material={f.chrome} position={[0, 0, 0]} rotation-x={Math.PI / 2} scale={[0.02, 0.04, 0.02]} />
          </group>
        ))}

        {/* Cable Lines */}
        {[-0.9, 0.9].map((x) => (
          <mesh key={`cable-line-${x}`} geometry={g.cylinder} material={f.alloy} position={[x, 2.3, -0.7]} scale={[0.005, 2.4, 0.005]} />
        ))}
      </group>

      {/* Side Storage Pegs & Extra Dumbbells */}
      <group name="part-weights">
        {/* Weight Plate Storage Horns on back posts */}
        {[-0.9, 0.9].map((x) =>
          [0.8, 1.5, 2.2].map((y, idx) => (
            <group key={`horn-${x}-${y}`} position={[x, y, -0.7]}>
              <mesh geometry={g.cylinder} material={f.chrome} position={[x * 0.12, 0, 0]} rotation-z={Math.PI / 2} scale={[0.02, 0.25, 0.02]} />
              {/* Storage Bumper Plates */}
              <mesh geometry={g.cylinder} material={idx % 2 === 0 ? f.paint : f.rubber} position={[x * 0.2, 0, 0]} rotation-z={Math.PI / 2} scale={[0.26 + idx * 0.04, 0.04, 0.26 + idx * 0.04]} />
            </group>
          ))
        )}

        {/* Dumbbells resting on the floor nearby */}
        <group position={[-1.3, 0.12, 0.3]} rotation-y={0.3}>
          <mesh name="db1-handle" geometry={g.cylinder} material={f.chrome} rotation-z={Math.PI / 2} scale={[0.018, 0.22, 0.018]} />
          {[-0.12, 0.12].map((dx) => (
            <mesh key={`db1-head-${dx}`} geometry={g.cylinder} material={f.rubber} position={[dx, 0, 0]} rotation-z={Math.PI / 2} scale={[0.1, 0.06, 0.1]} />
          ))}
        </group>
        <group position={[1.3, 0.12, 0.2]} rotation-y={-0.4}>
          <mesh name="db2-handle" geometry={g.cylinder} material={f.chrome} rotation-z={Math.PI / 2} scale={[0.018, 0.22, 0.018]} />
          {[-0.12, 0.12].map((dx) => (
            <mesh key={`db2-head-${dx}`} geometry={g.cylinder} material={f.paint} position={[dx, 0, 0]} rotation-z={Math.PI / 2} scale={[0.12, 0.07, 0.12]} />
          ))}
        </group>
      </group>
    </group>
  );
}
