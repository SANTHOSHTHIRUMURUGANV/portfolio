import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { CameraControls, Environment, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import { useGameStore } from '../store/gameStore'

import VaultLobby from './levels/VaultLobby'
import HallOfKnowledge from './levels/HallOfKnowledge'
import TheForge from './levels/TheForge'
import TrophyRoom from './levels/TrophyRoom'

export default function Experience() {
  const cameraControlsRef = useRef()
  const { hasStarted, unlockedSections } = useGameStore()

  // Camera animation on start
  useEffect(() => {
    if (hasStarted && cameraControlsRef.current) {
      cameraControlsRef.current.setLookAt(
        0, 1.5, 4, // position
        0, 1, 0, // target
        true // animate
      )
    }
  }, [hasStarted])

  return (
    <>
      <color attach="background" args={['#020202']} />
      
      {/* Fog for atmospheric depth */}
      <fog attach="fog" args={['#020202', 2, 20]} />

      <CameraControls 
        ref={cameraControlsRef} 
        maxPolarAngle={Math.PI / 2 + 0.1}
        minDistance={1}
        maxDistance={10}
        smoothTime={0.4}
      />

      {/* Global Lighting */}
      <ambientLight intensity={0.1} />
      <directionalLight position={[5, 5, -5]} intensity={0.5} color="#00ffcc" />
      
      {/* Levels */}
      <group position={[0, 0, 0]}>
        <VaultLobby />
      </group>

      {unlockedSections.includes('hall_of_knowledge') && (
        <group position={[-10, 0, -10]}>
          <HallOfKnowledge />
        </group>
      )}

      {unlockedSections.includes('forge') && (
        <group position={[10, 0, -10]}>
          <TheForge />
        </group>
      )}

      {unlockedSections.includes('trophy_room') && (
        <group position={[0, 0, -20]}>
          <TrophyRoom />
        </group>
      )}

      {/* Environmental Effects */}
      <Sparkles count={200} scale={12} size={1} speed={0.2} opacity={0.2} color="#00ffcc" />

      {/* Post Processing for the premium Dark Fantasy look */}
      <EffectComposer disableNormalPass multisampling={4}>
        <Bloom 
          luminanceThreshold={1} 
          mipmapBlur 
          intensity={1.5} 
        />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  )
}
