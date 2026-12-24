import { Suspense } from "react";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import { prefersReducedMotion } from "../../lib/motion";
import Computer from "./Computer";

// Transparent canvas with a shadow-only floor, so the desk stands directly on the page.
const ContactExperience = ({ active }) => {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 3.4, 8.6], fov: 45 }}
    >
      <ambientLight intensity={0.7} color="#fff4e6" />
      <directionalLight position={[5, 5, 3]} intensity={2.2} color="#ffe3c4" />
      <directionalLight
        position={[5, 9, 1]}
        castShadow
        intensity={2.5}
        color="#ffe3c4"
        shadow-mapSize={[1024, 1024]}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!prefersReducedMotion()}
        autoRotateSpeed={0.6}
        minAzimuthAngle={-Math.PI / 5}
        maxAzimuthAngle={Math.PI / 5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.2}
      />

      <mesh receiveShadow position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial color="#5a2500" opacity={0.3} />
      </mesh>

      <Suspense fallback={null}>
        <group scale={0.03} position={[0, -1.49, -2]}>
          <Computer />
        </group>
      </Suspense>
    </Canvas>
  );
};

export default ContactExperience;
