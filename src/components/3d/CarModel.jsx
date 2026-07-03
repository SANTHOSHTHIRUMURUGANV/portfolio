import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function CarModel() {
  const groupRef = useRef()

  // Slowly rotate the car on its pedestal
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005
    }
  })

  // Colors based on the Free Fire theme
  const bodyColor = '#1a1d27'
  const neonAccent = '#ffaa00'
  const tireColor = '#0a0a0a'
  const glassColor = '#00ffcc'

  return (
    <group ref={groupRef}>
      {/* Main Body (Chassis) */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.5, 0.3, 3]} />
        <meshStandardMaterial color={bodyColor} metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Cabin (Top) */}
      <mesh position={[0, 0.8, -0.2]}>
        <boxGeometry args={[1.2, 0.5, 1.5]} />
        <meshStandardMaterial color={bodyColor} metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Windshield */}
      <mesh position={[0, 0.8, 0.55]} rotation={[0.2, 0, 0]}>
        <planeGeometry args={[1, 0.5]} />
        <meshStandardMaterial color={glassColor} emissive={glassColor} emissiveIntensity={0.5} side={2} />
      </mesh>

      {/* Side Windows */}
      <mesh position={[0.61, 0.8, -0.2]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.2, 0.4]} />
        <meshStandardMaterial color={glassColor} emissive={glassColor} emissiveIntensity={0.2} side={2} />
      </mesh>
      <mesh position={[-0.61, 0.8, -0.2]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.2, 0.4]} />
        <meshStandardMaterial color={glassColor} emissive={glassColor} emissiveIntensity={0.2} side={2} />
      </mesh>

      {/* Neon Underglow */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[1.4, 0.1, 2.8]} />
        <meshStandardMaterial color={neonAccent} emissive={neonAccent} emissiveIntensity={2} />
      </mesh>
      <pointLight position={[0, 0.1, 0]} color={neonAccent} intensity={2} distance={3} />

      {/* Wheels */}
      {/* Front Left */}
      <group position={[0.9, 0.3, 1]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color={tireColor} roughness={0.9} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 0.22, 16]} />
          <meshStandardMaterial color={neonAccent} emissive={neonAccent} emissiveIntensity={1} />
        </mesh>
      </group>
      
      {/* Front Right */}
      <group position={[-0.9, 0.3, 1]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color={tireColor} roughness={0.9} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 0.22, 16]} />
          <meshStandardMaterial color={neonAccent} emissive={neonAccent} emissiveIntensity={1} />
        </mesh>
      </group>

      {/* Back Left */}
      <group position={[0.9, 0.3, -1]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.35, 0.25, 16]} />
          <meshStandardMaterial color={tireColor} roughness={0.9} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 0.27, 16]} />
          <meshStandardMaterial color={neonAccent} emissive={neonAccent} emissiveIntensity={1} />
        </mesh>
      </group>
      
      {/* Back Right */}
      <group position={[-0.9, 0.3, -1]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.35, 0.25, 16]} />
          <meshStandardMaterial color={tireColor} roughness={0.9} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 0.27, 16]} />
          <meshStandardMaterial color={neonAccent} emissive={neonAccent} emissiveIntensity={1} />
        </mesh>
      </group>

      {/* Headlights */}
      <mesh position={[0.5, 0.45, 1.51]}>
        <boxGeometry args={[0.3, 0.1, 0.05]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={5} />
      </mesh>
      <mesh position={[-0.5, 0.45, 1.51]}>
        <boxGeometry args={[0.3, 0.1, 0.05]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={5} />
      </mesh>
      
      {/* Taillights */}
      <mesh position={[0.5, 0.45, -1.51]}>
        <boxGeometry args={[0.3, 0.1, 0.05]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} />
      </mesh>
      <mesh position={[-0.5, 0.45, -1.51]}>
        <boxGeometry args={[0.3, 0.1, 0.05]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} />
      </mesh>
      
      {/* Spoiler */}
      <mesh position={[0, 1, -1.4]}>
        <boxGeometry args={[1.4, 0.05, 0.4]} />
        <meshStandardMaterial color={bodyColor} metalness={0.8} />
      </mesh>
      <mesh position={[0.5, 0.75, -1.4]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[0.05, 0.5, 0.2]} />
        <meshStandardMaterial color={neonAccent} emissive={neonAccent} emissiveIntensity={1} />
      </mesh>
      <mesh position={[-0.5, 0.75, -1.4]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[0.05, 0.5, 0.2]} />
        <meshStandardMaterial color={neonAccent} emissive={neonAccent} emissiveIntensity={1} />
      </mesh>
    </group>
  )
}
