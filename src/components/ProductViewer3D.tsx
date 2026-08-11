import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Float, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useStudioEnvironment } from '../hooks/useStudioEnvironment'

function ProtectorAssembly() {
  const group = useRef<THREE.Group>(null)
  const lens = useRef<THREE.Mesh>(null)
  const pointer = useThree((state) => state.pointer)

  useFrame((state, delta) => {
    if (group.current) {
      const scrollTilt = Math.min(window.scrollY / 1400, 1) * 0.22
      const idleDrift = Math.sin(state.clock.elapsedTime * 0.25) * 0.04
      const targetY = pointer.x * 0.45 + idleDrift
      const targetX = -pointer.y * 0.22 + scrollTilt - 0.05
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, delta * 2.2)
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, delta * 2.2)
    }
    if (lens.current) {
      const material = lens.current.material as THREE.MeshPhysicalMaterial
      material.iridescence = 0.55 + Math.sin(state.clock.elapsedTime * 0.6) * 0.15
    }
  })

  return (
    <group ref={group} rotation={[-0.05, 0.35, 0]}>
      {/* Phone body — dimmed, sits behind the protector so the product stays the hero */}
      <RoundedBox args={[2.2, 4.6, 0.2]} radius={0.28} smoothness={8} position={[0, 0, -0.1]}>
        <meshPhysicalMaterial color="#132548" metalness={0.6} roughness={0.45} clearcoat={0.4} />
      </RoundedBox>
      <RoundedBox args={[2.0, 4.4, 0.03]} radius={0.22} smoothness={8} position={[0, 0, 0.005]}>
        <meshPhysicalMaterial color="#030a18" metalness={0.15} roughness={0.5} />
      </RoundedBox>

      {/* The screen protector itself — lifted slightly off the screen, the real hero */}
      <Float speed={1.8} rotationIntensity={0.06} floatIntensity={0.35}>
        <group position={[0.08, 0.15, 0.42]} rotation={[0.05, -0.08, 0.03]}>
          <RoundedBox args={[2.08, 4.5, 0.045]} radius={0.24} smoothness={8}>
            <meshPhysicalMaterial
              color="#cfe1fb"
              transmission={0.8}
              thickness={0.5}
              roughness={0.06}
              ior={1.5}
              clearcoat={1}
              clearcoatRoughness={0.08}
              transparent
              opacity={0.65}
            />
          </RoundedBox>

          {/* Magnification lens layer — the optical centerpiece */}
          <mesh ref={lens} position={[0, -1.15, 0.04]}>
            <cylinderGeometry args={[0.72, 0.72, 0.055, 72]} />
            <meshPhysicalMaterial
              color="#93c5fd"
              transmission={0.75}
              thickness={0.9}
              roughness={0.03}
              ior={1.52}
              iridescence={0.75}
              iridescenceIOR={1.3}
              clearcoat={1}
              emissive="#3B82F6"
              emissiveIntensity={0.12}
              transparent
              opacity={0.95}
            />
          </mesh>
          {/* Thin bright rim so the lens reads clearly even head-on */}
          <mesh position={[0, -1.15, 0.045]}>
            <torusGeometry args={[0.72, 0.014, 16, 72]} />
            <meshBasicMaterial color="#EFF6FF" transparent opacity={0.8} />
          </mesh>
        </group>
      </Float>

      {/* Camera bump accent for realism */}
      <mesh position={[-0.65, 1.75, -0.24]}>
        <boxGeometry args={[0.85, 0.85, 0.05]} />
        <meshPhysicalMaterial color="#3B82F6" metalness={0.9} roughness={0.3} />
      </mesh>
    </group>
  )
}

function Scene() {
  useStudioEnvironment()
  return (
    <>
      <hemisphereLight color="#EFF6FF" groundColor="#0A1F44" intensity={0.6} />
      <ambientLight intensity={0.35} />
      <spotLight position={[5, 8, 5]} angle={0.35} penumbra={1} intensity={2.4} color="#EFF6FF" castShadow />
      <spotLight position={[-6, -3, 4]} angle={0.4} penumbra={1} intensity={1.3} color="#3B82F6" />
      <pointLight position={[3, -2, -4]} intensity={0.6} color="#60A5FA" />
      <pointLight position={[-4, 4, -3]} intensity={0.5} color="#EFF6FF" />
      <ProtectorAssembly />
      <ContactShadows position={[0, -2.6, 0]} opacity={0.5} scale={10} blur={2.6} far={4} color="#0A1F44" />
    </>
  )
}

export default function ProductViewer3D({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        shadows
        camera={{ position: [0, 0, 7.2], fov: 38 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
