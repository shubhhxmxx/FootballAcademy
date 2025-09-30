import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useFrame } from "@react-three/fiber";
import { useFBX } from "@react-three/drei";
import * as THREE from 'three';

const Player = ({ onPositionChange }) => {
  console.log('🎮 PLAYER COMPONENT LOADING');
  
  const playerRef = useRef();
  const mixerRef = useRef();
  const actionsRef = useRef({});
  const isSetupRef = useRef(false);
  
  const [currentAnim, setCurrentAnim] = useState('idle');
  const [keysPressed, setKeysPressed] = useState({
    w: false, s: false, a: false, d: false
  });

  // Load models
  const playerModel = useFBX(import.meta.env.BASE_URL + 'models/player.fbx');
  const dribbleModel = useFBX(import.meta.env.BASE_URL + 'models/Dribble.fbx');

  // Setup animations when models load
  useEffect(() => {
    if (!playerModel || !dribbleModel || !playerRef.current || isSetupRef.current) return;

    console.log('🎬 SETTING UP ANIMATIONS');
    isSetupRef.current = true;

    // Create mixer for the player
    const mixer = new THREE.AnimationMixer(playerRef.current);
    mixerRef.current = mixer;

    // Setup idle animation from player model
    if (playerModel.animations && playerModel.animations.length > 0) {
      const idleClip = playerModel.animations[0];
      const idleAction = mixer.clipAction(idleClip);
      idleAction.setLoop(THREE.LoopRepeat);
      actionsRef.current.idle = idleAction;
    }

    // Find a valid animation from dribble model
    let runningClip = null;
    for (let i = 0; i < dribbleModel.animations.length; i++) {
      const clip = dribbleModel.animations[i];
      if (clip.duration > 0 && clip.tracks.length > 0) {
        runningClip = clip;
        break;
      }
    }

    if (runningClip) {
      try {
        const runningAction = mixer.clipAction(runningClip);
        runningAction.setLoop(THREE.LoopRepeat);
        actionsRef.current.running = runningAction;
        console.log('✅ DRIBBLE ANIMATION APPLIED');
      } catch (error) {
        console.error('❌ Error applying dribble animation:', error);
        actionsRef.current.running = actionsRef.current.idle;
      }
    } else {
      // Fallback to sped-up idle
      if (playerModel.animations.length > 1) {
        const runningAction = mixer.clipAction(playerModel.animations[1]);
        runningAction.setLoop(THREE.LoopRepeat);
        actionsRef.current.running = runningAction;
      } else {
        const fastIdleClip = playerModel.animations[0].clone();
        fastIdleClip.name = 'fast_idle';
        const runningAction = mixer.clipAction(fastIdleClip);
        runningAction.setLoop(THREE.LoopRepeat);
        runningAction.setEffectiveTimeScale(2.5);
        actionsRef.current.running = runningAction;
      }
    }

    // Start with idle animation
    if (actionsRef.current.idle) {
      actionsRef.current.idle.play();
    }

  }, [playerModel, dribbleModel]);

  // Handle animation transitions
  useEffect(() => {
    if (!actionsRef.current.idle || !actionsRef.current.running) return;

    const current = actionsRef.current[currentAnim];
    const other = actionsRef.current[currentAnim === 'idle' ? 'running' : 'idle'];

    if (current && other && current !== other) {
      other.fadeOut(0.3);
      current.reset().fadeIn(0.3).play();
    } else if (current) {
      current.reset().play();
    }
  }, [currentAnim]);

  // Keyboard handling
  const handleKeyDown = useCallback((e) => {
    const key = e.key.toLowerCase();
    if (['w', 's', 'a', 'd'].includes(key)) {
      e.preventDefault();
      setKeysPressed(prev => ({ ...prev, [key]: true }));
    }
  }, []);

  const handleKeyUp = useCallback((e) => {
    const key = e.key.toLowerCase();
    if (['w', 's', 'a', 'd'].includes(key)) {
      e.preventDefault();
      setKeysPressed(prev => ({ ...prev, [key]: false }));
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  // Animation loop with position tracking
  useFrame((state, delta) => {
    if (!playerRef.current || !mixerRef.current) return;

    // Update animations
    mixerRef.current.update(delta);

    // Movement calculation
    const moveForward = keysPressed.w ? 1 : (keysPressed.s ? -1 : 0);
    const moveRight = keysPressed.d ? 1 : (keysPressed.a ? -1 : 0);
    const isMoving = moveForward !== 0 || moveRight !== 0;

    // Animation switching
    const targetAnim = isMoving ? 'running' : 'idle';
    if (currentAnim !== targetAnim) {
      setCurrentAnim(targetAnim);
    }

    // Movement with proper directions
    if (isMoving) {
      const speed = 5;
      
      // Calculate movement direction
      const direction = new THREE.Vector3(moveRight, 0, -moveForward);
      direction.normalize();
      
      // Apply movement
      const movement = direction.multiplyScalar(speed * delta);
      playerRef.current.position.add(movement);

      // Rotation - face movement direction
      if (direction.length() > 0) {
        const targetRotation = Math.atan2(direction.x, direction.z);
        playerRef.current.rotation.y = THREE.MathUtils.lerp(
          playerRef.current.rotation.y,
          targetRotation,
          10 * delta
        );
      }
    }

    // Update parent component with player position
    if (onPositionChange) {
      onPositionChange(playerRef.current.position.clone());
    }

    // Camera system - third person camera
    const cameraDistance = 8;
    const cameraHeight = 3;
    
    // Camera position behind and above the player
    const cameraOffset = new THREE.Vector3(0, cameraHeight, cameraDistance);
    const targetCameraPosition = playerRef.current.position.clone().add(cameraOffset);
    
    // Smooth camera movement
    state.camera.position.lerp(targetCameraPosition, 0.1);
    
    // Always look at the player
    state.camera.lookAt(
      playerRef.current.position.x,
      playerRef.current.position.y + 1,
      playerRef.current.position.z
    );
  });

  if (!playerModel || !dribbleModel) {
    return null;
  }

  return (
    <primitive 
      ref={playerRef}
      object={playerModel} 
      scale={0.01}
      castShadow
    />
  );
};

export default Player;