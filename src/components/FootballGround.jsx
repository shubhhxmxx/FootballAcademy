import React from 'react';
import * as THREE from 'three';

const FootballGround = () => {
  console.log('🏟️ Rendering Football Ground (no center sphere)');

  return (
    <group>
      {/* Main ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 35]} />
        <meshLambertMaterial color="#4a9d4a" />
      </mesh>

      {/* Center circle outline only - no filled sphere */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[9.15, 9.25, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Center dot - small */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[0.3, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Field boundaries */}
      {/* Top line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 17.5]}>
        <planeGeometry args={[50, 0.2]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Bottom line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -17.5]}>
        <planeGeometry args={[50, 0.2]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Left line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25, 0.02, 0]}>
        <planeGeometry args={[0.2, 35]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Right line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[25, 0.02, 0]}>
        <planeGeometry args={[0.2, 35]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Halfway line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[0.2, 35]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
};

export default FootballGround;