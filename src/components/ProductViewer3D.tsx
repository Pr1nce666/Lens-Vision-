import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, RoundedBox, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useStudioEnvironment } from '../hooks/useStudioEnvironment'

interface PhoneModelProps {
  autoRotate: boolean
}

function PhoneModel({ autoRotate }: PhoneModelProps) {
  const group = useRef<THREE.Group>(null)
  const lens = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (autoRotate && group.current) {
      group.current.rotation.y += delta * 0.35
    }
    if (lens.current) {
      const material = lens.current.material as THREE.MeshPhysicalMaterial
      material.iridescence = 0.6 + Math.sin(state.clock.elapsedTime * 0.6) * 0.15
    }
  })

  return (
    <group ref={group}>
      {/* Phone body */}
      <RoundedBox args={[2.2, 4.6, 0.22]} radius={0.28} smoothness={8}>
        <meshPhysicalMaterial
          color="#123B66"
          metalness={0.7}
          roughness={0.3}
          clearcoat={1}
          clearcoatRoughness={0.2}
        />
      </RoundedBox>

      {/* Screen */}
      <RoundedBox args={[2.02, 4.42, 0.03]} radius={0.22} smoothness={8} position={[0, 0, 0.115]}>
        <meshPhysicalMaterial color="#040d1a" metalness={0.2} roughness={0.4} />
      </RoundedBox>

      {/* Magnification lens layer — the star of the show */}
      <mesh ref={lens} position={[0, -1.1, 0.145]}>
        <cylinderGeometry args={[0.62, 0.62, 0.045, 64]} />
        <meshPhysicalMaterial
          color="#bfe3ff"
          transmission={0.92}
          thickness={0.6}
          roughness={0.04}
          ior={1.5}
          iridescence={0.6}
          iridescenceIOR={1.3}
          clearcoat={1}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Camera bump accent */}
      <mesh position={[-0.65, 1.75, -0.14]}>
        <boxGeometry args={[0.85, 0.85, 0.05]} />
        <meshPhysicalMaterial color="#1D6FB8" metalness={0.9} roughness={0.3} />
      </mesh>
    </group>
  )
}

function Scene({ autoRotate }: { autoRotate: boolean }) {
  useStudioEnvironment()
  return (
    <>
      <hemisphereLight color="#EAF4FF" groundColor="#0B2545" intensity={0.6} />
      <ambientLight intensity={0.35} />
      <spotLight position={[5, 8, 5]} angle={0.35} penumbra={1} intensity={2.2} color="#EAF4FF" castShadow />
      <spotLight position={[-6, -3, 4]} angle={0.4} penumbra={1} intensity={1.3} color="#1D6FB8" />
      <pointLight position={[3, -2, -4]} intensity={0.6} color="#4B9FE3" />
      <pointLight position={[-4, 4, -3]} intensity={0.5} color="#EAF4FF" />
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
        <PhoneModel autoRotate={autoRotate} />
      </Float>
      <ContactShadows position={[0, -2.6, 0]} opacity={0.55} scale={10} blur={2.6} far={4} color="#0B2545" />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={autoRotate}
        autoRotateSpeed={2.2}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.7}
      />
    </>
  )
}

export default function ProductViewer3D({ className = '' }: { className?: string }) {
  const [autoRotate, setAutoRotate] = useState(true)

  return (
    <div
      className={`relative ${className}`}
      onPointerDown={() => setAutoRotate(false)}
      onPointerUp={() => setAutoRotate(true)}
      onPointerLeave={() => setAutoRotate(true)}
    >
      <Canvas
        shadows
        camera={{ position: [0, 0, 7.2], fov: 38 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene autoRotate={autoRotate} />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-medium tracking-wide text-white/60 sm:bottom-5">
        Drag to rotate
      </div>
    </div>
  )
}
