import { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows, Float } from '@react-three/drei'
import LobbyLayout from './components/LobbyLayout'
import CarModel from './components/3d/CarModel'

function App() {
  return (
    <div className="app-container">
      {/* 3D Background */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
        <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} color="#ffaa00" />
          <directionalLight position={[-10, 10, -5]} intensity={0.5} color="#00ffcc" />
          
          <Suspense fallback={null}>
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
              <group rotation={[0, -Math.PI / 4, 0]} position={[0, -1, -2]}>
                <CarModel />
              </group>
            </Float>
            <Environment preset="city" />
            <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2} far={4} color="#000000" />
          </Suspense>
        </Canvas>
      </div>

      {/* 2D UI Overlay */}
      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%' }}>
        <LobbyLayout />
      </div>
    </div>
  )
}

export default App
