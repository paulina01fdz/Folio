import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment } from '@react-three/drei'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import type { HeroProject, LightConfig } from '@/shared/types'

const LIGHT_TARGET: [number, number, number] = [0, 1.55, 0]

function AnimatedSpot({ config }: { config: LightConfig }) {
  const light = useRef<THREE.SpotLight>(null)
  const target = useRef<THREE.Object3D>(null)
  const [initial] = useState(config)
  const initialPosition = useMemo<[number, number, number]>(() => [initial.x, initial.y, initial.z], [initial])
  const desiredColor = useMemo(() => new THREE.Color(config.color), [config.color])

  useEffect(() => {
    if (light.current && target.current) {
      light.current.target = target.current
    }
  }, [])

  useFrame((_, delta) => {
    const lamp = light.current
    if (!lamp) return
    const speed = 4

    lamp.position.x = THREE.MathUtils.damp(lamp.position.x, config.x, speed, delta)
    lamp.position.y = THREE.MathUtils.damp(lamp.position.y, config.y, speed, delta)
    lamp.position.z = THREE.MathUtils.damp(lamp.position.z, config.z, speed, delta)
    lamp.color.lerp(desiredColor, 1 - Math.exp(-speed * delta))
    lamp.intensity = THREE.MathUtils.damp(lamp.intensity, config.enabled ? config.intensity * 34 : 0, speed, delta)
    lamp.angle = THREE.MathUtils.damp(
      lamp.angle,
      THREE.MathUtils.degToRad(42 + Math.min(Math.abs(config.angle), 45) * 0.35),
      speed,
      delta,
    )

    if (target.current) {
      const radians = (config.angle * Math.PI) / 180
      target.current.position.x = THREE.MathUtils.damp(target.current.position.x, Math.sin(radians) * 0.3, speed, delta)
      target.current.position.z = THREE.MathUtils.damp(target.current.position.z, Math.cos(radians) * 0.3, speed, delta)
    }
  })

  return (
    <>
      <spotLight
        ref={light}
        position={initialPosition}
        color={initial.color}
        intensity={initial.intensity * 34}
        angle={0.6}
        penumbra={0.85}
        distance={20}
        decay={2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0006}
        shadow-normalBias={0.02}
      />
      <object3D ref={target} position={LIGHT_TARGET} />
    </>
  )
}

function AnimatedAmbient({ intensity, color }: { intensity: number; color: string }) {
  const light = useRef<THREE.AmbientLight>(null)
  const [initial] = useState({ intensity, color })
  const desired = useMemo(() => new THREE.Color(color), [color])

  useFrame((_, delta) => {
    if (!light.current) return
    light.current.intensity = THREE.MathUtils.damp(light.current.intensity, intensity, 4, delta)
    light.current.color.lerp(desired, 1 - Math.exp(-4 * delta))
  })

  return <ambientLight ref={light} intensity={initial.intensity} color={initial.color} />
}

function StudioRig({ project }: { project: HeroProject }) {
  return (
    <>
      <AnimatedAmbient intensity={project.ambient} color={project.palette[1]} />
      {project.lights.map((light) => (
        <AnimatedSpot key={light.type} config={light} />
      ))}
    </>
  )
}

function Avatar({ accent }: { accent: string }) {
  const head = useRef<THREE.Group>(null)
  const pupils = useRef<THREE.Group>(null)
  const accentColor = useMemo(() => new THREE.Color(accent), [accent])

  useFrame((state, delta) => {
    const group = head.current
    if (!group) return

    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, state.pointer.x * 0.42, 3.4, delta)
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, -state.pointer.y * 0.2, 3.4, delta)

    if (pupils.current) {
      pupils.current.position.x = THREE.MathUtils.damp(pupils.current.position.x, state.pointer.x * 0.045, 6, delta)
      pupils.current.position.y = THREE.MathUtils.damp(pupils.current.position.y, -state.pointer.y * 0.03, 6, delta)
    }
  })

  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.42, 0.78, 0.95, 48]} />
        <meshStandardMaterial color="#221b17" roughness={0.92} metalness={0.02} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 1.02, 0]} scale={[1, 0.38, 0.62]}>
        <sphereGeometry args={[0.74, 48, 32]} />
        <meshStandardMaterial color="#2a221d" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.09, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.21, 0.035, 16, 64]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.35} roughness={0.4} metalness={0.25} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 1.26, 0]}>
        <cylinderGeometry args={[0.17, 0.2, 0.34, 32]} />
        <meshPhysicalMaterial color="#d9b89a" roughness={0.5} clearcoat={0.15} clearcoatRoughness={0.6} />
      </mesh>

      <group ref={head} position={[0, 1.72, 0]}>
        <mesh castShadow receiveShadow scale={[0.86, 1, 0.94]}>
          <sphereGeometry args={[0.5, 64, 64]} />
          <meshPhysicalMaterial color="#d9b89a" roughness={0.52} clearcoat={0.12} clearcoatRoughness={0.55} sheen={0.25} sheenColor="#f3d7bd" />
        </mesh>
        <mesh castShadow position={[0, -0.36, 0.12]} scale={[0.7, 0.55, 0.7]}>
          <sphereGeometry args={[0.34, 48, 32]} />
          <meshPhysicalMaterial color="#d9b89a" roughness={0.55} clearcoat={0.1} clearcoatRoughness={0.6} />
        </mesh>

        {[-1, 1].map((side) => (
          <mesh key={`ear-${side}`} castShadow position={[side * 0.43, 0, 0]} scale={[0.55, 1, 0.7]}>
            <sphereGeometry args={[0.13, 24, 24]} />
            <meshPhysicalMaterial color="#d3b092" roughness={0.55} />
          </mesh>
        ))}

        {[-1, 1].map((side) => (
          <mesh key={`eye-${side}`} position={[side * 0.18, 0.1, 0.435]} scale={[1, 0.72, 0.45]}>
            <sphereGeometry args={[0.095, 24, 24]} />
            <meshStandardMaterial color="#f7f2ea" roughness={0.35} />
          </mesh>
        ))}

        <group ref={pupils}>
          {[-1, 1].map((side) => (
            <mesh key={`pupil-${side}`} position={[side * 0.18, 0.1, 0.472]} scale={[1, 1, 0.55]}>
              <sphereGeometry args={[0.04, 20, 20]} />
              <meshStandardMaterial color="#120e0b" roughness={0.2} />
            </mesh>
          ))}
        </group>

        {[-1, 1].map((side) => (
          <mesh key={`brow-${side}`} position={[side * 0.18, 0.25, 0.37]} rotation={[0, 0, side * -0.12]}>
            <boxGeometry args={[0.17, 0.025, 0.03]} />
            <meshStandardMaterial color="#2a1d18" roughness={0.8} />
          </mesh>
        ))}

        <mesh castShadow position={[0, -0.06, 0.48]} scale={[0.7, 1.2, 0.9]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshPhysicalMaterial color="#d2ac8d" roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.2, 0.45]} scale={[1.25, 0.4, 0.55]}>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshStandardMaterial color="#9e6b62" roughness={0.5} />
        </mesh>

        <mesh castShadow position={[0, 0.09, -0.03]} scale={[0.9, 0.98, 1]}>
          <sphereGeometry args={[0.53, 64, 48, 0, Math.PI * 2, 0, Math.PI * 0.3]} />
          <meshStandardMaterial color="#241b18" roughness={0.72} metalness={0.05} />
        </mesh>
        <mesh castShadow position={[0, -0.05, -0.2]} scale={[0.95, 1, 0.85]}>
          <sphereGeometry args={[0.42, 48, 32]} />
          <meshStandardMaterial color="#241b18" roughness={0.75} />
        </mesh>
      </group>
    </group>
  )
}

const CAMERA = { position: [0, 1.64, 4] as [number, number, number], fov: 31 }
const GL_OPTIONS = { antialias: true, alpha: true, powerPreference: 'high-performance' as const }
const DPR: [number, number] = [1, 1.75]

function CameraRig() {
  const camera = useThree((state) => state.camera)

  useLayoutEffect(() => {
    camera.lookAt(0, 1.45, 0)
    camera.updateProjectionMatrix()
  }, [camera])

  return null
}

export function AvatarScene({ project }: { project: HeroProject }) {
  return (
    <Canvas shadows dpr={DPR} camera={CAMERA} gl={GL_OPTIONS}>
      <CameraRig />
      <StudioRig project={project} />
      <Avatar accent={project.palette[2]} />
      <ContactShadows position={[0, 0.02, 0]} opacity={0.5} scale={6} blur={2.6} far={4} resolution={512} frames={1} color="#050403" />
      <Environment preset="studio" environmentIntensity={0.5} />
    </Canvas>
  )
}
