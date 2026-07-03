import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, useCursor } from '@react-three/drei'
import * as THREE from 'three'
import { useGameStore } from '../../store/gameStore'

export default function TrophyRoom() {
  const [hoveredTrophy, setHoveredTrophy] = useState(null)
  const { setObjective, addXp } = useGameStore()
  
  useCursor(hoveredTrophy !== null, 'pointer', 'auto')

  const certifications = [
    { name: 'Deloitte Data Analytics', desc: 'Job Simulation: Hands-on data analysis', color: '#ffd700', pos: [-3, 1, 0] },
    { name: 'Azure AI Fundamentals', desc: 'Basics of AI and Azure services', color: '#00a8e8', pos: [-1.5, 1.5, -2] },
    { name: 'Power Platform', desc: 'Business applications and automation', color: '#8a2be2', pos: [0, 2, -3] },
    { name: 'HP Data Science & Analytics', desc: 'Core data analysis skills', color: '#ff4500', pos: [1.5, 1.5, -2] },
    { name: 'Databricks GenAI Fundamentals', desc: 'Generative AI concepts', color: '#32cd32', pos: [3, 1, 0] }
  ]

  const handleFinish = () => {
    addXp(500)
    setObjective('Congratulations Explorer! You have unlocked all secrets of The Time Vault. Feel free to connect via LinkedIn or view the full Resume.')
  }

  return (
    <group>
      {/* Title */}
      <Text
        position={[0, 5, -5]}
        font="https://fonts.gstatic.com/s/cinzel/v19/8vIJ7ww63mVu7gtR-zHDs-E.woff"
        fontSize={1.2}
        color="#ffd700"
        anchorX="center"
        anchorY="middle"
      >
        TROPHY ROOM
      </Text>

      {/* Trophies (Certifications) */}
      {certifications.map((cert, i) => (
        <group 
          key={cert.name} 
          position={cert.pos}
          onPointerOver={() => setHoveredTrophy(i)}
          onPointerOut={() => setHoveredTrophy(null)}
          onClick={() => {
            addXp(20)
            if (i === 2) handleFinish() // Randomly assign one to finish or just button
          }}
        >
          <Float speed={2} floatIntensity={0.5}>
            {/* Pedestal */}
            <mesh position={[0, -1, 0]}>
              <cylinderGeometry args={[0.3, 0.4, 1, 8]} />
              <meshStandardMaterial color="#111" />
            </mesh>
            {/* Medal/Crystal */}
            <mesh position={[0, 0, 0]}>
              <octahedronGeometry args={[0.4, 0]} />
              <meshStandardMaterial 
                color={cert.color} 
                emissive={cert.color}
                emissiveIntensity={hoveredTrophy === i ? 3 : 1}
              />
            </mesh>
          </Float>
          <Text position={[0, -1.8, 0]} fontSize={0.15} color="#fff">
            {cert.name}
          </Text>
          {hoveredTrophy === i && (
            <Text position={[0, -2.1, 0]} fontSize={0.1} color={cert.color}>
              {cert.desc}
            </Text>
          )}
        </group>
      ))}

      {/* Final Portal / Resume Download */}
      <group position={[0, -0.5, 4]} onClick={handleFinish}>
        <Float speed={2}>
          <mesh>
            <torusGeometry args={[1.5, 0.1, 16, 100]} />
            <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={2} />
          </mesh>
          <mesh>
            <circleGeometry args={[1.4, 32]} />
            <meshBasicMaterial color="#00ffcc" transparent opacity={0.3} />
          </mesh>
        </Float>
        <Text position={[0, 0, 0.1]} fontSize={0.2} color="#fff">
          ENTER PORTAL
        </Text>
        <Text position={[0, -0.3, 0.1]} fontSize={0.15} color="#aaa">
          (Connect & Resume)
        </Text>
      </group>
    </group>
  )
}
