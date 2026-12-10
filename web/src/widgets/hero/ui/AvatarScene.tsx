import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import type { HeroProject } from '@/shared/types'

const CAMERA = { position: [0, 0.25, 4.1] as [number, number, number], fov: 28 }
const GL_OPTIONS = { antialias: true, alpha: true, powerPreference: 'low-power' as const }
const DPR: [number, number] = [1, 1.25]
const LOOK_AT = new THREE.Vector3(0, 0.2, 0)

function CameraRig() {
  const camera = useThree((state) => state.camera)

  useLayoutEffect(() => {
    camera.lookAt(LOOK_AT)
    camera.updateProjectionMatrix()
  }, [camera])

  return null
}

/** Entorno de reflejos procedural ligero (PMREM en memoria, sin HDRI externo). */
function StudioEnvironment() {
  const { gl, scene } = useThree()
  const envTargetRef = useRef<THREE.WebGLRenderTarget | null>(null)

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)

    const envScene = new THREE.Scene()
    envScene.background = new THREE.Color(0x14171d)

    const keyPanel = new THREE.Mesh(
      new THREE.BoxGeometry(5, 3.2, 0.2),
      new THREE.MeshBasicMaterial({ color: 0xffe0bc }),
    )
    keyPanel.position.set(3.4, 3.1, 2.4)
    envScene.add(keyPanel)

    const fillPanel = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 2.4, 0.2),
      new THREE.MeshBasicMaterial({ color: 0xc8d8ea }),
    )
    fillPanel.position.set(-3.6, 2.1, 2.8)
    envScene.add(fillPanel)

    const rimPanel = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 5.6, 0.2),
      new THREE.MeshBasicMaterial({ color: 0xe8dccf }),
    )
    rimPanel.position.set(-1.6, 3.8, -3.4)
    envScene.add(rimPanel)

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshBasicMaterial({ color: 0x101318 }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -0.5
    envScene.add(floor)

    const target = pmrem.fromScene(envScene, 0.04)
    envTargetRef.current = target
    scene.environment = target.texture

    envScene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose()
        ;(object.material as THREE.Material).dispose()
      }
    })
    pmrem.dispose()

    return () => {
      scene.environment = null
      if (envTargetRef.current) {
        envTargetRef.current.dispose()
        envTargetRef.current = null
      }
    }
  }, [gl, scene])

  return null
}

/** Iluminación de retrato editorial (chiaroscuro, solo Key proyecta sombra). */
function StudioRig() {
  const keyRef = useRef<THREE.SpotLight>(null)
  const fillRef = useRef<THREE.SpotLight>(null)
  const rimRef = useRef<THREE.SpotLight>(null)
  const keyTarget = useRef<THREE.Object3D>(null)
  const fillTarget = useRef<THREE.Object3D>(null)
  const rimTarget = useRef<THREE.Object3D>(null)

  useEffect(() => {
    if (keyRef.current && keyTarget.current) keyRef.current.target = keyTarget.current
    if (fillRef.current && fillTarget.current) fillRef.current.target = fillTarget.current
    if (rimRef.current && rimTarget.current) rimRef.current.target = rimTarget.current
  }, [])

  return (
    <>
      <ambientLight intensity={0.1} color="#d7dde6" />
      <hemisphereLight args={['#aebccc', '#0a0c10', 0.16]} />

      {/* Key lateral suave (única con sombra) */}
      <spotLight
        ref={keyRef}
        position={[2.9, 3.0, 3.2]}
        color="#ffe1c2"
        intensity={58}
        angle={0.48}
        penumbra={0.9}
        distance={18}
        decay={2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.00045}
        shadow-normalBias={0.02}
      />
      <object3D ref={keyTarget} position={[0, 0.25, 0]} />

      {/* Fill fría/neutra sutil */}
      <spotLight
        ref={fillRef}
        position={[-3.2, 1.9, 2.8]}
        color="#cfe0f5"
        intensity={11}
        angle={0.72}
        penumbra={1}
        distance={16}
        decay={2}
      />
      <object3D ref={fillTarget} position={[0, 0.15, 0]} />

      {/* Rim suave para separar cabello/hombros */}
      <spotLight
        ref={rimRef}
        position={[-1.6, 3.2, -3.0]}
        color="#f2e4d4"
        intensity={28}
        angle={0.4}
        penumbra={0.65}
        distance={16}
        decay={2}
      />
      <object3D ref={rimTarget} position={[0, 0.35, 0]} />
    </>
  )
}

function configurePortraitMaterials(root: THREE.Object3D) {
  root.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return
    object.castShadow = true
    object.receiveShadow = true

    const materials = Array.isArray(object.material) ? object.material : [object.material]
    for (const mat of materials) {
      if (!mat) continue
      const name = (mat.name || '').toLowerCase()
      const isHair = name.includes('hair') || name.includes('scalp') || name.includes('brow') || name.includes('lash')
      const isSkin = name.includes('skin') || name.includes('face') || name.includes('head') || name.includes('body') || name.includes('ear') || name.includes('neck')
      const isEye = name.includes('eye') || name.includes('cornea') || name.includes('iris')

      if ('envMapIntensity' in mat) {
        ;(mat as THREE.MeshStandardMaterial).envMapIntensity = 0.75
      }

      if (isSkin && mat instanceof THREE.MeshPhysicalMaterial) {
        mat.roughness = Math.min(Math.max(mat.roughness, 0.42), 0.62)
        mat.metalness = 0
        mat.clearcoat = Math.max(mat.clearcoat, 0.06)
        mat.clearcoatRoughness = Math.max(mat.clearcoatRoughness, 0.45)
        mat.sheen = Math.max(mat.sheen ?? 0, 0.12)
        if (!mat.sheenColor) mat.sheenColor = new THREE.Color('#f2d8c6')
      } else if (isSkin && mat instanceof THREE.MeshStandardMaterial) {
        mat.roughness = Math.min(Math.max(mat.roughness, 0.45), 0.65)
        mat.metalness = 0
      }

      if (isHair && mat instanceof THREE.MeshStandardMaterial) {
        // Alpha limpio para cabello: evita artefactos de ordenamiento.
        mat.transparent = false
        if (mat.alphaMap || (mat.map && (mat as any).alphaTest === 0)) {
          mat.alphaTest = 0.38
        } else if (mat.opacity < 1) {
          mat.alphaTest = 0.38
          mat.opacity = 1
        }
        mat.depthWrite = true
        mat.side = THREE.DoubleSide
        mat.roughness = Math.min(Math.max(mat.roughness, 0.55), 0.85)
        mat.metalness = 0
      }

      if (isEye && mat instanceof THREE.MeshStandardMaterial) {
        mat.roughness = Math.min(mat.roughness, 0.12)
        mat.envMapIntensity = 1.1
      }

      mat.needsUpdate = true
    }
  })
}

/** Fallback temporal: busto humano estilizado (reconocible como persona), hasta cargar el GLB real. */
function SculpturalBustFallback() {
  const root = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)

  const skin = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#d8b89a', roughness: 0.58, metalness: 0.02, clearcoat: 0.08, clearcoatRoughness: 0.6, sheen: 0.16, sheenColor: new THREE.Color('#f2d8c2') }),
    [],
  )
  const skinDark = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#cfa98c', roughness: 0.62, metalness: 0.02 }),
    [],
  )
  const hair = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2a211d', roughness: 0.78, metalness: 0.04 }),
    [],
  )
  const cloth = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#1e1d1f', roughness: 0.9, metalness: 0.03 }),
    [],
  )
  const eyeWhite = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f2ece7', roughness: 0.35 }), [])
  const eyeDark = useMemo(() => new THREE.MeshStandardMaterial({ color: '#14110f', roughness: 0.25 }), [])
  const lip = useMemo(() => new THREE.MeshStandardMaterial({ color: '#a06f68', roughness: 0.55 }), [])

  useEffect(() => {
    return () => {
      skin.dispose(); skinDark.dispose(); hair.dispose(); cloth.dispose(); eyeWhite.dispose(); eyeDark.dispose(); lip.dispose()
    }
  }, [skin, skinDark, hair, cloth, eyeWhite, eyeDark, lip])

  useFrame((state) => {
    const g = root.current
    const h = head.current
    if (!g) return
    const t = state.clock.elapsedTime
    g.rotation.y = Math.sin(t * 0.28) * 0.16
    g.position.y = Math.sin(t * 0.8) * 0.006
    if (h) {
      h.rotation.y = Math.sin(t * 0.35) * 0.06
      h.rotation.x = Math.sin(t * 0.5) * 0.015
    }
  })

  const torsoProfile = useMemo(() => [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.58, 0.0),
    new THREE.Vector2(0.54, 0.06),
    new THREE.Vector2(0.42, 0.2),
    new THREE.Vector2(0.33, 0.56),
    new THREE.Vector2(0.28, 0.82),
    new THREE.Vector2(0.18, 0.98),
    new THREE.Vector2(0.0, 1.0),
  ], [])

  return (
    <group ref={root} position={[0, -0.72, 0]}>
      {/* Hombros / torso */}
      <mesh castShadow receiveShadow position={[0, 0.0, 0]} material={cloth}>
        <latheGeometry args={[torsoProfile, 56]} />
      </mesh>
      <mesh castShadow receiveShadow position={[-0.38, 0.86, 0.02]} rotation={[0, 0, 0.2]} scale={[1.2, 0.55, 0.85]} material={cloth}>
        <boxGeometry args={[0.42, 0.22, 0.34]} />
      </mesh>
      <mesh castShadow receiveShadow position={[0.38, 0.86, 0.02]} rotation={[0, 0, -0.2]} scale={[1.2, 0.55, 0.85]} material={cloth}>
        <boxGeometry args={[0.42, 0.22, 0.34]} />
      </mesh>

      {/* Cuello */}
      <mesh castShadow receiveShadow position={[0, 1.12, 0.02]} material={skinDark}>
        <cylinderGeometry args={[0.12, 0.17, 0.28, 28]} />
      </mesh>

      {/* Cabeza humana */}
      <group ref={head} position={[0, 1.5, 0.03]}>
        <mesh castShadow receiveShadow scale={[0.84, 1.02, 0.92]} material={skin}>
          <sphereGeometry args={[0.42, 48, 48]} />
        </mesh>
        {/* Mandíbula */}
        <mesh castShadow receiveShadow position={[0, -0.2, 0.08]} scale={[0.78, 0.68, 0.84]} material={skinDark}>
          <sphereGeometry args={[0.31, 36, 28]} />
        </mesh>
        {/* Mentón */}
        <mesh castShadow position={[0, -0.33, 0.16]} scale={[0.7, 0.55, 0.7]} material={skin}>
          <boxGeometry args={[0.2, 0.18, 0.2]} />
        </mesh>
        {/* Pómulos */}
        <mesh castShadow position={[-0.24, -0.05, 0.2]} scale={[0.7, 0.6, 0.5]} material={skin}>
          <sphereGeometry args={[0.16, 20, 20]} />
        </mesh>
        <mesh castShadow position={[0.24, -0.05, 0.2]} scale={[0.7, 0.6, 0.5]} material={skin}>
          <sphereGeometry args={[0.16, 20, 20]} />
        </mesh>
        {/* Nariz */}
        <mesh castShadow position={[0, -0.03, 0.4]} scale={[0.55, 1.1, 0.9]} material={skinDark}>
          <boxGeometry args={[0.09, 0.18, 0.14]} />
        </mesh>
        <mesh castShadow position={[0, -0.14, 0.44]} scale={[1, 0.5, 0.8]} material={skinDark}>
          <boxGeometry args={[0.12, 0.08, 0.1]} />
        </mesh>
        {/* Labios */}
        <mesh position={[0, -0.24, 0.36]} scale={[1.4, 0.35, 0.6]} material={lip}>
          <boxGeometry args={[0.11, 0.07, 0.08]} />
        </mesh>
        {/* Ojos */}
        {[-1, 1].map((side) => (
          <mesh key={`eye-${side}`} position={[side * 0.14, 0.07, 0.36]} scale={[1, 0.7, 0.45]} material={eyeWhite}>
            <sphereGeometry args={[0.055, 16, 16]} />
          </mesh>
        ))}
        {[-1, 1].map((side) => (
          <mesh key={`pupil-${side}`} position={[side * 0.14, 0.07, 0.385]} material={eyeDark}>
            <sphereGeometry args={[0.028, 14, 14]} />
          </mesh>
        ))}
        {/* Cejas */}
        {[-1, 1].map((side) => (
          <mesh key={`brow-${side}`} position={[side * 0.15, 0.16, 0.35]} rotation={[0, 0, side * -0.12]} material={hair}>
            <boxGeometry args={[0.14, 0.02, 0.04]} />
          </mesh>
        ))}
        {/* Cabello */}
        <mesh castShadow position={[0, 0.1, -0.02]} scale={[0.9, 0.95, 0.96]} material={hair}>
          <sphereGeometry args={[0.44, 36, 28, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        </mesh>
        <mesh castShadow position={[0, -0.02, -0.18]} scale={[0.96, 1.02, 0.82]} material={hair}>
          <sphereGeometry args={[0.36, 28, 24]} />
        </mesh>
        {/* Orejas */}
        {[-1, 1].map((side) => (
          <mesh key={`ear-${side}`} castShadow position={[side * 0.39, -0.02, 0.0]} scale={[0.35, 1, 0.7]} material={skinDark}>
            <boxGeometry args={[0.08, 0.18, 0.12]} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function PortraitSubject() {
  const [gltfScene, setGltfScene] = useState<THREE.Group | null>(null)
  const [failed, setFailed] = useState(false)
  const group = useRef<THREE.Group>(null)

  useEffect(() => {
    let cancelled = false
    const loader = new GLTFLoader()
    const draco = new DRACOLoader()
    draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/')
    loader.setDRACOLoader(draco)
    loader.setMeshoptDecoder(MeshoptDecoder)

    loader.load(
      '/models/portrait-subject.glb',
      (gltf) => {
        if (cancelled) {
          gltf.scene.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              object.geometry.dispose()
              const mat = object.material
              if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
              else mat.dispose()
            }
          })
          draco.dispose()
          return
        }

        const root = gltf.scene
        configurePortraitMaterials(root)

        // Centrar y normalizar escala al encuadre del visor.
        const box = new THREE.Box3().setFromObject(root)
        const size = new THREE.Vector3()
        const center = new THREE.Vector3()
        box.getSize(size)
        box.getCenter(center)
        root.position.sub(center)

        const maxDim = Math.max(size.x, size.y, size.z) || 1
        const targetSize = 1.85
        const scale = targetSize / maxDim
        root.scale.setScalar(scale)

        // Ajuste vertical fino para bustos/retratos.
        const scaledBox = new THREE.Box3().setFromObject(root)
        const scaledCenter = new THREE.Vector3()
        scaledBox.getCenter(scaledCenter)
        root.position.y -= scaledCenter.y - 0.05

        setGltfScene(root)
        draco.dispose()
      },
      undefined,
      () => {
        if (!cancelled) {
          setFailed(true)
          draco.dispose()
        }
      },
    )

    return () => {
      cancelled = true
      draco.dispose()
      setGltfScene((prev) => {
        if (prev) {
          prev.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              object.geometry.dispose()
              const mat = object.material
              if (Array.isArray(mat)) {
                for (const m of mat) {
                  disposeMaterialTextures(m)
                  m.dispose()
                }
              } else {
                disposeMaterialTextures(mat)
                mat.dispose()
              }
            }
          })
        }
        return null
      })
    }
  }, [])

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    // Movimiento sutil editorial (sin drift brusco).
    g.rotation.y = Math.sin(t * 0.22) * 0.16
    g.position.y = Math.sin(t * 0.7) * 0.006
  })

  if (!failed && gltfScene) {
    return (
      <group ref={group} position={[0, -0.1, 0]}>
        <primitive object={gltfScene} />
      </group>
    )
  }

  return <SculpturalBustFallback />
}

function disposeMaterialTextures(material: THREE.Material) {
  const m = material as THREE.MeshStandardMaterial & {
    map?: THREE.Texture | null
    normalMap?: THREE.Texture | null
    roughnessMap?: THREE.Texture | null
    metalnessMap?: THREE.Texture | null
    aoMap?: THREE.Texture | null
    emissiveMap?: THREE.Texture | null
    alphaMap?: THREE.Texture | null
    bumpMap?: THREE.Texture | null
    displacementMap?: THREE.Texture | null
    envMap?: THREE.Texture | null
  }
  m.map?.dispose()
  m.normalMap?.dispose()
  m.roughnessMap?.dispose()
  m.metalnessMap?.dispose()
  m.aoMap?.dispose()
  m.emissiveMap?.dispose()
  m.alphaMap?.dispose()
  m.bumpMap?.dispose()
  m.displacementMap?.dispose()
}

/** Limpieza defensiva de geometrías/materiales R3F al desmontar. */
function SceneCleanup() {
  const { scene } = useThree()
  useEffect(() => {
    return () => {
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          const material = object.material
          if (Array.isArray(material)) {
            for (const m of material) {
              disposeMaterialTextures(m)
              m.dispose()
            }
          } else {
            disposeMaterialTextures(material)
            material.dispose()
          }
        }
      })
    }
  }, [scene])
  return null
}

export function AvatarScene({ project: _project }: { project: HeroProject }) {
  return (
    <Canvas shadows dpr={DPR} camera={CAMERA} gl={GL_OPTIONS}>
      <CameraRig />
      <StudioEnvironment />
      <StudioRig />
      <PortraitSubject />
      <ContactShadows
        position={[0, -0.72, 0]}
        opacity={0.42}
        scale={5.5}
        blur={2.6}
        far={3.2}
        resolution={512}
        frames={1}
        color="#050403"
      />
      <SceneCleanup />
    </Canvas>
  )
}
