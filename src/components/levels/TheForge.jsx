import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, useCursor } from '@react-three/drei'
import * as THREE from 'three'
import { useGameStore } from '../../store/gameStore'

export default function TheForge() {
  const [hoveredProject, setHoveredProject] = useState(null)
  const { unlockSection, setObjective, addXp, unlockedSections } = useGameStore()
  
  useCursor(hoveredProject !== null, 'pointer', 'auto')

  const projects = [
    { name: 'MED_AI', desc: 'AI-based healthcare analysis system', color: '#ff3366', pos: [-3, 1, 0] },
    { name: 'TrustMirror', desc: 'Data-driven transparency platform', color: '#33ccff', pos: [-1, 1, 2] },
    { name: 'EcoPulse', desc: 'Environmental monitoring solution', color: '#33ff33', pos: [1, 1, 2] },
    { name: 'DR.MECH', desc: 'Predictive maintenance system for fault detection', color: '#ffcc00', pos: [3, 1, 0] }
  ]

  const handleUnlockTrophyRoom = () => {
    if (!unlockedSections.includes('trophy_room')) {
      unlockSection('trophy_room')
      addXp(150)
      setObjective('Enter the Trophy Room to view Certifications and Achievements.')
    }
  }

  return (
    <group>
      {/* Title */}
      <Text
        position={[0, 4, -4]}
        font="https://fonts.gstatic.com/s/cinzel/v19/8vIJ7ww63mVu7gtR-zHDs-E.woff"
        fontSize={1}
        color="#ff5500"
        anchorX="center"
        anchorY="middle"
      >
        THE FORGE
      </Text>

      {/* Experience Display */}
      <Float speed={1} position={[0, 2, -2]}>
        <mesh>
          <boxGeometry args={[6, 2, 0.5]} />
          <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
        </mesh>
        <Text position={[0, 0.6, 0.26]} fontSize={0.25} color="#ffaa00">
          EXPERIENCE
        </Text>
        <Text position={[0, 0.2, 0.26]} fontSize={0.15} color="#fff">
          Data Analyst (Power BI Intern)
        </Text>
        <Text position={[0, 0, 0.26]} fontSize={0.12} color="#aaa">
          Spotify music data dashboards, translated raw data into visual stories (June - July 2025)
        </Text>
        
        <Text position={[0, -0.3, 0.26]} fontSize={0.15} color="#fff">
          Full Stack Developer (Intern)
        </Text>
        <Text position={[0, -0.5, 0.26]} fontSize={0.12} color="#aaa">
          Responsive web apps using HTML/CSS/JS, optimized app performance (July - August 2024)
        </Text>
      </Float>

      {/* Project Artifacts */}
      {projects.map((proj, i) => (
        <group 
          key={proj.name} 
          position={proj.pos}
          onPointerOver={() => setHoveredProject(i)}
          onPointerOut={() => setHoveredProject(null)}
          onClick={() => {
            // Can open a modal here in HUD in a full app
            addXp(10)
          }}
        >
          <Float speed={3 + i} floatIntensity={1.5}>
            <mesh>
              <icosahedronGeometry args={[0.5, 1]} />
              <meshStandardMaterial 
                color={proj.color} 
                emissive={proj.color}
                emissiveIntensity={hoveredProject === i ? 2 : 0.5}
                wireframe={hoveredProject === i}
              />
            </mesh>
          </Float>
          <Text position={[0, -1, 0]} fontSize={0.2} color="#fff">
            {proj.name}
          </Text>
          {hoveredProject === i && (
            <Text position={[0, -1.3, 0]} fontSize={0.12} color={proj.color}>
              {proj.desc}
            </Text>
          )}
        </group>
      ))}

      {/* Forge Fire / Next Key */}
      <group position={[0, 0, 4]} onClick={handleUnlockTrophyRoom}>
        <Float speed={4} floatIntensity={2}>
          <mesh>
            <dodecahedronGeometry args={[0.4, 0]} />
            <meshStandardMaterial color="#ff5500" emissive="#ff5500" emissiveIntensity={3} />
          </mesh>
        </Float>
        <pointLight position={[0, 0, 0]} color="#ff5500" intensity={2} distance={6} />
      </group>
    </group>
  )
}
