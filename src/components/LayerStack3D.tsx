import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useStudioEnvironment } from '../hooks/useStudioEnvironment'

interface LayerDef {
  color: string
  opacity: number
  metalness: number
  roughness: number
  transmission?: number
}

const LAYERS: LayerDef[] = [
  { color: '#93C5FD', opacity: 0.55, metalness: 0.1, roughness: 0.15, transmission: 0.6 }, // hard-coat
  { color: '#BFDBFE', opacity: 0.75, metalness: 0.0, roughness: 0.05, transmission: 0.85 }, // PMMA micro-lens array
  { color: '#EFF6FF', opacity: 0.9, metalness: 0.05, roughness: 0.08, transmission: 0.7 }, // aluminosilicate glass
  { color: '#60A5FA', opacity: 0.7, metalness: 0.0, roughness: 0.3, transmission: 0.5 }, // shatter-guard film
  { color: '#3B82F6', opacity: 0.85, metalness: 0.2, roughness: 0.4 }, // silicone adhesive
]

function ExplodedStack({ exploded, hovered, setHovered }: { exploded: boolean; hovered: number | null; setHovered: (i: number | null) => void }) {
  const group = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.15
  })

  const gap = exploded ? 0.55 : 0.09

  return (
    <group ref={group}>
      {LAYERS.map((layer, i) => {
        const yPos = (i - 2) * gap
        const isHovered = hovered === i
        return (
          <group key={i} position={[0, yPos, 0]}>
            <RoundedBox
              args={[3.4, 0.08, 5.4]}
              radius={0.06}
              smoothness={4}
              onPointerOver={() => setHovered(i)}
              onPointerOut={() => setHovered(null)}
              scale={isHovered ? 1.03 : 1}
            >
              <meshPhysicalMaterial
                color={layer.color}
                transparent
                opacity={isHovered ? Math.min(layer.opacity + 0.15, 1) : layer.opacity}
                metalness={layer.metalness}
                roughness={layer.roughness}
                transmission={layer.transmission ?? 0}
                thickness={0.3}
                clearcoat={0.6}
                emissive={isHovered ? '#3B82F6' : '#000000'}
                emissiveIntensity={isHovered ? 0.15 : 0}
              />
            </RoundedBox>
          </group>
        )
      })}
    </group>
  )
}

function Scene({ exploded, hovered, setHovered }: { exploded: boolean; hovered: number | null; setHovered: (i: number | null) => void }) {
  useStudioEnvironment()
  return (
    <>
      <hemisphereLight color="#EFF6FF" groundColor="#0A1F44" intensity={0.65} />
      <ambientLight intensity={0.4} />
      <spotLight position={[6, 8, 6]} angle={0.4} penumbra={1} intensity={2.2} color="#EFF6FF" />
      <spotLight position={[-6, -4, 4]} angle={0.4} penumbra={1} intensity={1.1} color="#3B82F6" />
      <pointLight position={[4, -3, 3]} intensity={0.5} color="#60A5FA" />
      <ExplodedStack exploded={exploded} hovered={hovered} setHovered={setHovered} />
      <ContactShadows position={[0, -2.2, 0]} opacity={0.4} scale={10} blur={2.4} far={4} color="#0A1F44" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.6} />
    </>
  )
}

export default function LayerStack3D({ className = '' }: { className?: string }) {
  const [exploded, setExploded] = useState(true)
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <div className={`relative ${className}`}>
      <Canvas shadows camera={{ position: [4, 2.5, 6], fov: 40 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <Scene exploded={exploded} hovered={hovered} setHovered={setHovered} />
        </Suspense>
      </Canvas>
      <button
        onClick={() => setExploded((v) => !v)}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-navy-900/90 px-5 py-2.5 text-sm font-medium text-white shadow-soft backdrop-blur transition hover:bg-navy-800"
      >
        {exploded ? 'Compress layers' : 'Explode layers'}
      </button>
    </div>
  )
}
