import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const InteractivePoint = ({ 
  position, 
  title, 
  description, 
  color = '#ff6b35',
  onInteract,
  playerPosition,
  interactionDistance = 3
}) => {
  const highlightRef = useRef();
  const [isNearPlayer, setIsNearPlayer] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Check distance to player
  useEffect(() => {
    if (playerPosition && position) {
      const distance = new THREE.Vector3(...position).distanceTo(playerPosition);
      const wasNear = isNearPlayer;
      const isNear = distance < interactionDistance;
      
      setIsNearPlayer(isNear);

      if (!wasNear && isNear) {
        console.log(`🎯 Player entered range of: ${title}`);
        onInteract && onInteract({ title, description, position, type: 'proximity' });
      }
    }
  }, [playerPosition, position, interactionDistance, isNearPlayer, onInteract, title, description]);

  // Simple pulsing animation
  useFrame((state, delta) => {
    if (highlightRef.current) {
      const baseOpacity = (isNearPlayer || isHovered) ? 0.7 : 0.4;
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.15;
      highlightRef.current.material.opacity = baseOpacity + pulse;
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    console.log(`🖱️ Clicked on: ${title}`);
    onInteract && onInteract({ title, description, position, type: 'click' });
  };

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setIsHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    setIsHovered(false);
    document.body.style.cursor = 'default';
  };

  console.log(`📍 Rendering highlighted area: ${title} at position [${position.join(', ')}]`);

  return (
    <group position={position}>
      {/* Main highlighted ground area */}
      <mesh 
        ref={highlightRef}
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.01, 0]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <circleGeometry args={[2.5, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Border ring for definition */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[2.3, 2.5, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Inner ring when active */}
      {(isNearPlayer || isHovered) && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
          <ringGeometry args={[1.8, 2.1, 24]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.6}
          />
        </mesh>
      )}

      {/* Center dot */}
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.2, 12]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
};

export default InteractivePoint;