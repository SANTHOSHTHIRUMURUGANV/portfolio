import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, useCursor } from '@react-three/drei'
import * as THREE from 'three'
import { useGameStore } from '../../store/gameStore'

export default function VaultLobby() {
  const [hovered, setHovered] = useState(false)
  const { unlockSection, setObjective, addXp, unlockedSections } = useGameStore()
  
  useCursor(hovered, 'pointer', 'auto')

  const crystalRef = useRef()

  useFrame((state) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.y += 0.01
      // Pulsing effect
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1
      crystalRef.current.scale.set(scale, scale, scale)
    }
  })

  const handleCrystalClick = () => {
    if (!unlockedSections.includes('hall_of_knowledge')) {
      unlockSection('hall_of_knowledge')
      addXp(50)
      setObjective('Explore the Hall of Knowledge to discover Skills and Education.')
    }
  }

  return (
    <group>
      {/* Stone Pedestal */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[1, 1.2, 1, 8]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
      </mesh>

      {/* Profile Text */}
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5} position={[0, 2, -2]}>
        <Text
          font="https://fonts.gstatic.com/s/cinzel/v19/8vIJ7ww63mVu7gtR-zHDs-E.woff"
          fontSize={0.4}
          color="#00ffcc"
          anchorX="center"
          anchorY="middle"
          maxWidth={4}
          textAlign="center"
        >
          SANTHOSH THIRUMURUGAN V
        </Text>
        <Text
          position={[0, -0.6, 0]}
          fontSize={0.15}
          color="#e0e0e0"
          anchorX="center"
          anchorY="middle"
          maxWidth={3.5}
          textAlign="center"
        >
          Aspiring AI Engineer with a strong foundation in Data Science, skilled in Python, SQL, and Power BI. Experienced in building AI-driven solutions through projects and internships, with a focus on solving real-world problems using data and intelligent systems.
        </Text>
      </Float>

      {/* Interactive Crystal Key */}
      <group 
        position={[0, 1, 0]} 
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={handleCrystalClick}
      >
        <mesh ref={crystalRef}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial 
            color="#00ffcc" 
            emissive="#00ffcc" 
            emissiveIntensity={hovered ? 5 : 2} 
            toneMapped={false} 
            wireframe={false}
          />
        </mesh>
        <pointLight position={[0, 0, 0]} color="#00ffcc" intensity={hovered ? 2 : 1} distance={3} />
      </group>
      
      {/* Floor */}
      <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#050505" roughness={1} metalness={0} />
      </mesh>
    </group>
  )
}
