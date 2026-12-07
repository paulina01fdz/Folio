import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei'
import { useMemo } from 'react'
import { useProjectStore } from '@/entities/project/model/store'
import type { LightConfig } from '@/shared/types'

function kelvinToColor(temp: number) {
  const t = temp / 100
  const r = t <= 66 ? 255 : Math.min(255, 329.698727446 * Math.pow(t - 60, -0.1332047592))
  const g = t <= 66 ? Math.min(255, 99.4708025861 * Math.log(t) - 161.1195681661) : Math.min(255, 288.1221695283 * Math.pow(t - 60, -0.0755148492))
  const b = t >= 66 ? 255 : t <= 19 ? 0 : Math.min(255, 138.5177312231 * Math.log(t - 10) - 305.0447927307)
  return `rgb(${r|0}, ${g|0}, ${b|0})`
}

function SceneLight({ light }: { light: LightConfig }) {
  const color = useMemo(() => light.color || kelvinToColor(light.temperature), [light.color, light.temperature])
  if (!light.enabled) return null
  return (
    <group position={[light.x, light.y, light.z]} rotation={[0, (light.angle * Math.PI) / 180, 0]}>
      <spotLight color={color} intensity={light.intensity * 30} angle={0.55} penumbra={0.7} castShadow />
      <mesh>
        <sphereGeometry args={[0.12, 20, 20]} />
        <meshStandardMaterial emissive={color} emissiveIntensity={2} color={color} />
      </mesh>
    </group>
  )
}

function Subject() {
  return (
    <group position={[0, 1, 0]}>
      <mesh castShadow position={[0, 0.45, 0]}>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshStandardMaterial color="#d8c1aa" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh castShadow position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.35, 0.45, 1.2, 48]} />
        <meshStandardMaterial color="#2a241f" roughness={0.8} />
      </mesh>
    </group>
  )
}

export function LightingSimulator() {
  const lights = useProjectStore((s) => s.project.lights)
  return (
    <div className="panel h-[420px] overflow-hidden rounded-3xl md:h-[560px]">
      <Canvas shadows camera={{ position: [4.5, 3.5, 5.5], fov: 42 }}>
        <color attach="background" args={['#14110f']} />
        <ambientLight intensity={0.18} />
        {lights.map((l) => <SceneLight key={l.id} light={l} />)}
        <Subject />
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[12, 12]} />
          <meshStandardMaterial color="#171310" roughness={0.95} />
        </mesh>
        <ContactShadows position={[0, 0.01, 0]} opacity={0.45} scale={10} blur={2.2} far={4} />
        <Environment preset="studio" />
        <OrbitControls enablePan={false} minDistance={4} maxDistance={9} target={[0, 1, 0]} />
      </Canvas>
    </div>
  )
}
