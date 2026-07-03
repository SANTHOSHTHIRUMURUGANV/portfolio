import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, useCursor } from '@react-three/drei'
import * as THREE from 'three'
import { useGameStore } from '../../store/gameStore'

export default function HallOfKnowledge() {
  const [hovered, setHovered] = useState(false)
  const { unlockSection, setObjective, addXp, unlockedSections } = useGameStore()
  
  useCursor(hovered, 'pointer', 'auto')
  const runeRef = useRef()

  useFrame((state) => {
    if (runeRef.current) {
      runeRef.current.rotation.y -= 0.005
    }
  })

  const handleRuneClick = () => {
    if (!unlockedSections.includes('forge')) {
      unlockSection('forge')
      addXp(100)
      setObjective('Venture into The Forge to inspect Projects and Experience.')
    }
  }

  const skills = ['Python', 'SQL', 'Power BI', 'Machine Learning', 'Data Science', 'Problem Solving']

  return (
    <group>
      {/* Title */}
      <Text
        position={[0, 4, -3]}
        font="https://fonts.gstatic.com/s/cinzel/v19/8vIJ7ww63mVu7gtR-zHDs-E.woff"
        fontSize={0.8}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        HALL OF KNOWLEDGE
      </Text>

      {/* Floating Skill Runes */}
      {skills.map((skill, index) => {
        const angle = (index / skills.length) * Math.PI * 2
        const radius = 3
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        return (
          <Float key={skill} speed={2} rotationIntensity={0.2} floatIntensity={0.5} position={[x, 1 + Math.random(), z]}>
            <mesh>
              <boxGeometry args={[1, 1.2, 0.2]} />
              <meshStandardMaterial color="#222" roughness={0.7} />
            </mesh>
            <Text
              position={[0, 0, 0.11]}
              fontSize={0.15}
              color="#00ffcc"
              anchorX="center"
              anchorY="middle"
            >
              {skill}
            </Text>
          </Float>
        )
      })}

      {/* Education Info */}
      <Float speed={1.5} position={[0, 2, 0]}>
        <group>
          <mesh>
            <planeGeometry args={[5, 2]} />
            <meshStandardMaterial color="#0a0a0a" transparent opacity={0.8} />
          </mesh>
          <Text position={[0, 0.6, 0.01]} fontSize={0.2} color="#00ffcc">
            EDUCATION
          </Text>
          <Text position={[0, 0.2, 0.01]} fontSize={0.15} color="#fff">
            B.Tech in Artificial Intelligence and Data Science
          </Text>
          <Text position={[0, -0.1, 0.01]} fontSize={0.12} color="#aaa">
            SNS College of Engineering (2023 - 2027)
          </Text>
        </group>
      </Float>

      {/* Key to next level */}
      <group 
        position={[0, 0, 3]} 
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={handleRuneClick}
      >
        <Float speed={3} floatIntensity={2}>
          <mesh ref={runeRef}>
            <torusKnotGeometry args={[0.3, 0.1, 100, 16]} />
            <meshStandardMaterial 
              color="#ff00cc" 
              emissive="#ff00cc" 
              emissiveIntensity={hovered ? 3 : 1} 
              toneMapped={false} 
            />
          </mesh>
        </Float>
        <pointLight position={[0, 0, 0]} color="#ff00cc" intensity={hovered ? 2 : 1} distance={4} />
      </group>
    </group>
  )
}
