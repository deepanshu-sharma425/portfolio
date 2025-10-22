import React from 'react'
import { Modell } from './Optimized-room'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useMediaQuery } from 'react-responsive'

const HeroExperience = () => {
  const istablet = useMediaQuery({ query: '(max-width: 1024px)' });
  const ismobile = useMediaQuery({ query: '(max-width: 768px)' });

  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
      <ambientLight intensity={0.2} color="#1a1a1a" />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      {/* Wrap your model inside the group to apply transforms */}
      <group
        scale={ismobile ? 0.7 : 1}
        position={[0, -3.5, 0]}
        rotation={[0, Math.PI / 4, 0]}
      >
        <Modell />
      </group>

      <OrbitControls
        enablePan={false}
        enableZoom={!istablet}
        maxDistance={20}
        minDistance={5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 5}
      />
    </Canvas>
  );
};

export default HeroExperience;
