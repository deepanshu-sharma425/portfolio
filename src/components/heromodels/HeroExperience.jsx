import React, { Suspense } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useMediaQuery } from 'react-responsive';

import { Modell } from './Optimized-room'; // or your Room model
// If you have a Particles component, import it here:
// import Particles from './Particles';

const HeroExperience = () => {
  const isTablet = useMediaQuery({ query: '(max-width: 1024px)' });
  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });

  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={0.2} color="#1a1a40" />

      {/* Camera Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={!isTablet}
        maxDistance={20}
        minDistance={5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 5}
      />

      <Suspense fallback={null}>

        <spotLight
          position={[2, 5, 6]}
          angle={0.15}
          penumbra={0.2}
          intensity={100}
          color="white"
        />
        <spotLight
          position={[4, 5, 4]}
          angle={0.3}
          penumbra={0.5}
          intensity={40}
          color="#4cc9f0"
        />
        <spotLight
          position={[-3, 5, 5]}
          angle={0.4}
          penumbra={1}
          intensity={60}
          color="#9d4edd"
        />
        <primitive
          object={new THREE.RectAreaLight("#a259ff", 8, 3, 2)}
          position={[1, 3, 4]}
          rotation={[-Math.PI / 4, Math.PI / 4, 0]}
          intensity={15}
        />
        <pointLight position={[0, 1, 0]} intensity={10} color="#7209b7" />
        <pointLight position={[1, 2, -2]} intensity={10} color="#0d00a4" />
        <group
          scale={isMobile ? 0.5 : 1}
          position={[0, -3.5, 0]}
          rotation={[0, -Math.PI / 4, 0]} // -45 degrees in radians
        >
          <Modell />
        </group>
      </Suspense>
    </Canvas>
  );
};

export default HeroExperience;
