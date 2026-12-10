import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { LightConfig, LightType } from '@/shared/types'
import { kelvinToRgb, type Rgb } from './color'

export interface StudioSceneHandle {
  updateLights: (lights: LightConfig[]) => void
  resetCamera: () => void
  dispose: () => void
}

const BACKGROUND = 0x0b0d11
const HOME_TARGET = new THREE.Vector3(0.35, 1.35, -0.15)
const HOME_OFFSET = new THREE.Vector3(4.2, 1.75, 8.8)
const SUBJECT_FOCUS = new THREE.Vector3(0, 1.4, 0)
// Los modificadores se "pluman" levemente hacia la vista de héroe para que
// el difusor emisivo se lea sin dejar de apuntar al sujeto.
const FIXTURE_LOOK = new THREE.Vector3(0.5, 1.4, 1.1)

/** Candela por unidad de intensidad de la UI (luces físicas de Three.js). */
const INTENSITY_SCALE = 40
const SHADOW_MAP_SIZE = 1024
const RESET_DURATION_MS = 460
const LIGHT_TYPES: LightType[] = ['key', 'fill', 'rim']

interface Fixture {
  root: THREE.Group
  head: THREE.Group
  mast: THREE.Mesh
  boom: THREE.Mesh
  screen: THREE.MeshBasicMaterial
  spill: THREE.MeshBasicMaterial | null
}

/**
 * Escena de estudio en Three.js puro.
 *
 * Presupuesto de rendimiento para equipos de 4 GB:
 * - Un solo shadow map (Key light, 1024²); fill/rim sin sombras.
 * - Pixel ratio limitado a 1.25, sin postprocesado ni transparencias caras.
 * - Render bajo demanda: solo dibuja si la cámara se mueve o cambia el set.
 * - Geometrías y materiales compartidos; cero asignaciones en el loop.
 * - Dispose completo de la escena, sombras, controles, renderer y PMREM target.
 */
export function createStudioScene(container: HTMLElement): StudioSceneHandle {
  let disposed = false
  let dirty = true
  let resetting = false
  let resetStarted = 0
  let pageVisible = !document.hidden
  let onScreen = true

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(BACKGROUND)
  scene.fog = new THREE.FogExp2(BACKGROUND, 0.024)

  const width = Math.max(container.clientWidth, 1)
  const height = Math.max(container.clientHeight, 1)

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80)
  const homePosition = HOME_OFFSET.clone().add(HOME_TARGET)
  camera.position.copy(homePosition)

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25))
  renderer.setSize(width, height, false)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.domElement.className = 'block h-full w-full'
  renderer.domElement.setAttribute('aria-hidden', 'true')
  container.appendChild(renderer.domElement)

  // — Entorno de reflejos procedural ligero (PMREM, sin HDRI externo) —
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envScene = new THREE.Scene()
  envScene.background = new THREE.Color(0x14181f)
  const envPanelA = new THREE.Mesh(
    new THREE.BoxGeometry(7, 3.5, 0.2),
    new THREE.MeshBasicMaterial({ color: 0xffe3bf }),
  )
  envPanelA.position.set(3.5, 3.8, 2.2)
  envScene.add(envPanelA)
  const envPanelB = new THREE.Mesh(
    new THREE.BoxGeometry(5, 2.5, 0.2),
    new THREE.MeshBasicMaterial({ color: 0xb9d2f0 }),
  )
  envPanelB.position.set(-4, 2.6, 2.8)
  envScene.add(envPanelB)
  const envPanelC = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 7, 0.2),
    new THREE.MeshBasicMaterial({ color: 0x7f93a8 }),
  )
  envPanelC.position.set(-2.5, 4.2, -3.2)
  envScene.add(envPanelC)
  const envFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: 0x0f1217 }),
  )
  envFloor.rotation.x = -Math.PI / 2
  envFloor.position.y = -0.4
  envScene.add(envFloor)

  const envRenderTarget = pmrem.fromScene(envScene, 0.04)
  scene.environment = envRenderTarget.texture
  scene.environmentIntensity = 0.6
  envScene.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose()
      ;(object.material as THREE.Material).dispose()
    }
  })
  pmrem.dispose()

  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.07
  controls.enablePan = true
  controls.screenSpacePanning = true
  controls.panSpeed = 0.7
  controls.rotateSpeed = 0.75
  controls.zoomSpeed = 0.8
  controls.minDistance = 3.6
  controls.maxDistance = 13
  controls.minPolarAngle = 0.35
  // Evita que la cámara baje del suelo del set.
  controls.maxPolarAngle = Math.PI / 2 - 0.06
  controls.target.copy(HOME_TARGET)
  controls.update()

  // — Materiales y geometrías compartidas —

  const unitCylinder = new THREE.CylinderGeometry(1, 1, 1, 12)
  const unitBox = new THREE.BoxGeometry(1, 1, 1)
  const unitPlane = new THREE.PlaneGeometry(1, 1)
  const octagon = new THREE.CircleGeometry(1, 8)
  const sphereSmall = new THREE.SphereGeometry(0.055, 14, 10)
  const circle24 = new THREE.CircleGeometry(0.074, 24)

  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x4a515b,
    roughness: 0.34,
    metalness: 0.82,
  })
  const blackMetal = new THREE.MeshStandardMaterial({
    color: 0x1f232a,
    roughness: 0.52,
    metalness: 0.2,
  })
  const chrome = new THREE.MeshStandardMaterial({
    color: 0xb6bec8,
    roughness: 0.16,
    metalness: 0.92,
  })
  const copper = new THREE.MeshStandardMaterial({
    color: 0xb87333,
    roughness: 0.26,
    metalness: 0.88,
  })
  const fabric = new THREE.MeshStandardMaterial({
    color: 0x2a2f37,
    roughness: 0.96,
    metalness: 0.02,
    side: THREE.DoubleSide,
  })
  const pedestalMaterial = new THREE.MeshStandardMaterial({
    color: 0xb8bcc3,
    roughness: 0.38,
    metalness: 0.08,
  })
  const pedestalTopMaterial = new THREE.MeshStandardMaterial({
    color: 0x8a9098,
    roughness: 0.46,
    metalness: 0.14,
  })
  const sculptureMaterial = new THREE.MeshStandardMaterial({
    color: 0x9a8f82,
    roughness: 0.3,
    metalness: 0.62,
    flatShading: true,
  })
  const sculptureAccentMaterial = new THREE.MeshStandardMaterial({
    color: 0x6f675f,
    roughness: 0.42,
    metalness: 0.35,
    flatShading: true,
  })
  const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x1e232b,
    roughness: 0.96,
    metalness: 0.02,
  })
  const matMaterial = new THREE.MeshStandardMaterial({
    color: 0x2a3038,
    roughness: 1,
    metalness: 0,
  })
  const backdropMaterial = new THREE.MeshStandardMaterial({
    color: 0x171c23,
    roughness: 1,
    metalness: 0,
    emissive: 0x0d1117,
    emissiveIntensity: 0.55,
  })
  const sideWallMaterial = new THREE.MeshStandardMaterial({
    color: 0x141920,
    roughness: 1,
    metalness: 0,
    emissive: 0x0b0f14,
    emissiveIntensity: 0.35,
  })
  const cameraBodyMaterial = new THREE.MeshStandardMaterial({
    color: 0x8f99a4,
    roughness: 0.6,
    metalness: 0.1,
  })
  const lensGlassMaterial = new THREE.MeshStandardMaterial({
    color: 0x0a0c10,
    roughness: 0.05,
    metalness: 0.12,
    envMapIntensity: 1.4,
  })
  const ledMaterial = new THREE.MeshBasicMaterial({ color: 0xff4d3d })

  // — Entorno: cuarto/ciclorama, suelo amplio y sujeto —

  const ambient = new THREE.AmbientLight(0xffffff, 0.22)
  const hemisphere = new THREE.HemisphereLight(0x3a4656, 0x08090b, 0.72)
  // Luz de sala tenue (sin sombras): separa el mobiliario del fondo.
  const roomLight = new THREE.DirectionalLight(0xa8bfd8, 0.34)
  roomLight.position.set(4, 8, 6)
  scene.add(ambient, hemisphere, roomLight)

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), floorMaterial)
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)

  // Tapete/base de estudio: disco mate bajo, no coplanar con el suelo.
  const mat = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.6, 0.025, 64), matMaterial)
  mat.position.y = 0.0125
  mat.receiveShadow = true
  scene.add(mat)

  // Ciclorama/cuarto: pared trasera + laterales suaves + cove inferior.
  const backWall = new THREE.Mesh(unitPlane, backdropMaterial)
  backWall.scale.set(40, 14, 1)
  backWall.position.set(0, 6.5, -8)
  backWall.receiveShadow = true
  scene.add(backWall)

  const cove = new THREE.Mesh(unitPlane, backdropMaterial)
  cove.scale.set(40, 4.2, 1)
  cove.position.set(0, 1.15, -6.5)
  cove.rotation.x = -0.78
  cove.receiveShadow = true
  scene.add(cove)

  const leftWall = new THREE.Mesh(unitPlane, sideWallMaterial)
  leftWall.scale.set(24, 14, 1)
  leftWall.position.set(-10, 6.5, 2)
  leftWall.rotation.y = Math.PI / 2
  leftWall.receiveShadow = true
  scene.add(leftWall)

  const rightWall = new THREE.Mesh(unitPlane, sideWallMaterial)
  rightWall.scale.set(24, 14, 1)
  rightWall.position.set(10, 6.5, 2)
  rightWall.rotation.y = -Math.PI / 2
  rightWall.receiveShadow = true
  scene.add(rightWall)

  // Líneas/luces ambientales sutiles de fondo (sin luces extra, sin sombras).
  const ambientLineMaterial = new THREE.MeshBasicMaterial({ color: 0x6f8296 })
  ambientLineMaterial.toneMapped = false
  const ambientLineWarm = new THREE.MeshBasicMaterial({ color: 0xc89b6d })
  ambientLineWarm.toneMapped = false

  const lineA = new THREE.Mesh(unitBox, ambientLineMaterial)
  lineA.position.set(-2.6, 2.5, -7.92)
  lineA.scale.set(8.4, 0.02, 0.02)
  scene.add(lineA)

  const lineB = new THREE.Mesh(unitBox, ambientLineMaterial)
  lineB.position.set(4.2, 3.45, -7.92)
  lineB.scale.set(3.8, 0.016, 0.02)
  scene.add(lineB)

  const lineC = new THREE.Mesh(unitBox, ambientLineWarm)
  lineC.position.set(6.2, 2.1, -7.92)
  lineC.scale.set(0.02, 3.2, 0.02)
  scene.add(lineC)

  const lineD = new THREE.Mesh(unitBox, ambientLineMaterial)
  lineD.position.set(0, 0.03, -5.4)
  lineD.scale.set(7.5, 0.012, 0.02)
  scene.add(lineD)

  // Sujeto: pedestal cilíndrico con perfil limpio + objeto facetado.
  const subject = new THREE.Group()

  const pedestalGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.0, 0),
      new THREE.Vector2(0.64, 0),
      new THREE.Vector2(0.6, 0.07),
      new THREE.Vector2(0.52, 0.08),
      new THREE.Vector2(0.44, 0.86),
      new THREE.Vector2(0.48, 0.95),
      new THREE.Vector2(0.48, 1.02),
      new THREE.Vector2(0.0, 1.02),
    ],
    48,
  )
  const pedestal = new THREE.Mesh(pedestalGeo, pedestalMaterial)
  pedestal.castShadow = true
  pedestal.receiveShadow = true
  subject.add(pedestal)

  const pedestalTop = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.03, 48), pedestalTopMaterial)
  pedestalTop.position.y = 1.035
  pedestalTop.castShadow = true
  pedestalTop.receiveShadow = true
  subject.add(pedestalTop)

  const sculpture = new THREE.Mesh(new THREE.IcosahedronGeometry(0.44, 0), sculptureMaterial)
  sculpture.position.y = 1.48
  sculpture.rotation.set(0.42, 0.72, 0.18)
  sculpture.scale.set(1, 1.1, 1)
  sculpture.castShadow = true
  sculpture.receiveShadow = true
  subject.add(sculpture)

  const sculptureAccent = new THREE.Mesh(new THREE.OctahedronGeometry(0.23, 0), sculptureAccentMaterial)
  sculptureAccent.position.set(0.18, 1.34, 0.12)
  sculptureAccent.rotation.set(0.2, 0.4, 0.6)
  sculptureAccent.castShadow = true
  sculptureAccent.receiveShadow = true
  subject.add(sculptureAccent)

  scene.add(subject)

  // Vectores reutilizados por los helpers de construcción y actualización.
  const UP = new THREE.Vector3(0, 1, 0)
  const scratchDirection = new THREE.Vector3()
  const scratchRgb: Rgb = { r: 1, g: 1, b: 1 }

  // — Cámara fotográfica en trípode (prop estático del set) —

  const placeStrut = (
    mesh: THREE.Mesh,
    ax: number,
    ay: number,
    az: number,
    bx: number,
    by: number,
    bz: number,
    radius: number,
  ) => {
    scratchDirection.set(bx - ax, by - ay, bz - az)
    const length = scratchDirection.length()
    mesh.position.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2)
    mesh.quaternion.setFromUnitVectors(UP, scratchDirection.normalize())
    mesh.scale.set(radius, length, radius)
  }

  const buildPhotoCamera = () => {
    const rig = new THREE.Group()
    rig.position.set(2.75, 0, -2.95)
    // Mira al sujeto: el +Z local apunta al centro del set.
    rig.rotation.y = Math.atan2(-rig.position.x, -rig.position.z)
    scene.add(rig)

    const add = (mesh: THREE.Mesh) => {
      mesh.castShadow = false
      rig.add(mesh)
      return mesh
    }

    const apexY = 1.05
    for (let index = 0; index < 3; index += 1) {
      const angle = (index / 3) * Math.PI * 2 + Math.PI / 6
      const leg = add(new THREE.Mesh(unitCylinder, darkMetal))
      placeStrut(
        leg,
        0,
        apexY,
        0,
        Math.sin(angle) * 0.58,
        0,
        Math.cos(angle) * 0.58,
        0.028,
      )

      const foot = add(new THREE.Mesh(unitCylinder, blackMetal))
      foot.position.set(Math.sin(angle) * 0.58, 0.015, Math.cos(angle) * 0.58)
      foot.scale.set(0.05, 0.03, 0.05)

      const joint = add(new THREE.Mesh(unitBox, blackMetal))
      joint.position.set(Math.sin(angle) * 0.08, apexY - 0.02, Math.cos(angle) * 0.08)
      joint.scale.set(0.05, 0.05, 0.05)
    }

    const hub = add(new THREE.Mesh(unitCylinder, blackMetal))
    hub.position.y = apexY
    hub.scale.set(0.09, 0.11, 0.09)

    const column = add(new THREE.Mesh(unitCylinder, darkMetal))
    placeStrut(column, 0, apexY - 0.02, 0, 0, 1.5, 0, 0.026)

    const crank = add(new THREE.Mesh(unitBox, blackMetal))
    crank.position.set(0, 0.76, 0.07)
    crank.scale.set(0.06, 0.045, 0.16)

    const ballHead = add(new THREE.Mesh(sphereSmall, chrome))
    ballHead.position.set(0, 1.54, 0)

    const headPlate = add(new THREE.Mesh(unitBox, blackMetal))
    headPlate.position.set(0, 1.58, 0)
    headPlate.scale.set(0.16, 0.05, 0.16)

    const quickPlate = add(new THREE.Mesh(unitBox, darkMetal))
    quickPlate.position.set(0, 1.615, 0)
    quickPlate.scale.set(0.14, 0.02, 0.14)

    const body = add(new THREE.Mesh(unitBox, cameraBodyMaterial))
    body.position.set(0, 1.7, 0.01)
    body.scale.set(0.4, 0.25, 0.22)

    const grip = add(new THREE.Mesh(unitBox, blackMetal))
    grip.position.set(0.22, 1.69, 0.02)
    grip.scale.set(0.08, 0.22, 0.18)

    const gripTexture = add(new THREE.Mesh(unitBox, darkMetal))
    gripTexture.position.set(0.255, 1.69, 0.02)
    gripTexture.scale.set(0.015, 0.16, 0.14)

    const prism = add(new THREE.Mesh(unitBox, cameraBodyMaterial))
    prism.position.set(-0.02, 1.86, -0.03)
    prism.scale.set(0.17, 0.1, 0.15)

    const prismTop = add(new THREE.Mesh(unitBox, cameraBodyMaterial))
    prismTop.position.set(-0.02, 1.925, -0.03)
    prismTop.scale.set(0.12, 0.035, 0.11)

    const hotShoe = add(new THREE.Mesh(unitBox, blackMetal))
    hotShoe.position.set(-0.02, 1.95, -0.03)
    hotShoe.scale.set(0.08, 0.015, 0.07)

    const dial1 = add(new THREE.Mesh(unitCylinder, darkMetal))
    dial1.position.set(0.12, 1.84, 0.04)
    dial1.scale.set(0.038, 0.03, 0.038)

    const dial2 = add(new THREE.Mesh(unitCylinder, darkMetal))
    dial2.position.set(-0.14, 1.83, 0.06)
    dial2.scale.set(0.03, 0.024, 0.03)

    const shutter = add(new THREE.Mesh(unitCylinder, blackMetal))
    shutter.position.set(0.2, 1.83, 0.07)
    shutter.scale.set(0.022, 0.02, 0.022)

    const lensMount = add(new THREE.Mesh(unitCylinder, blackMetal))
    lensMount.rotation.x = Math.PI / 2
    lensMount.position.set(0, 1.69, 0.16)
    lensMount.scale.set(0.095, 0.06, 0.095)

    const lensBarrel = add(new THREE.Mesh(unitCylinder, blackMetal))
    lensBarrel.rotation.x = Math.PI / 2
    lensBarrel.position.set(0, 1.69, 0.27)
    lensBarrel.scale.set(0.084, 0.2, 0.084)

    const focusRing = add(new THREE.Mesh(unitCylinder, darkMetal))
    focusRing.rotation.x = Math.PI / 2
    focusRing.position.set(0, 1.69, 0.36)
    focusRing.scale.set(0.094, 0.07, 0.094)

    const lensFront = add(new THREE.Mesh(unitCylinder, blackMetal))
    lensFront.rotation.x = Math.PI / 2
    lensFront.position.set(0, 1.69, 0.44)
    lensFront.scale.set(0.088, 0.09, 0.088)

    const lensRing = add(new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.012, 8, 24), chrome))
    lensRing.position.set(0, 1.69, 0.49)

    const frontElement = add(new THREE.Mesh(circle24, lensGlassMaterial))
    frontElement.position.set(0, 1.69, 0.486)

    const lensHood = add(
      new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.15, 24, 1, true), blackMetal),
    )
    lensHood.rotation.x = Math.PI / 2
    lensHood.position.set(0, 1.69, 0.58)

    const led = add(new THREE.Mesh(unitBox, ledMaterial))
    led.position.set(-0.15, 1.74, 0.125)
    led.scale.set(0.028, 0.02, 0.012)
  }

  // — Fixtures reales de iluminación —

  const createFixture = (type: LightType): Fixture => {
    const root = new THREE.Group()
    root.name = `${type}-fixture`
    scene.add(root)

    const hub = new THREE.Mesh(unitCylinder, blackMetal)
    hub.position.y = 0.12
    hub.scale.set(0.085, 0.16, 0.085)
    root.add(hub)

    for (let index = 0; index < 3; index += 1) {
      const angle = (index / 3) * Math.PI * 2
      const foot = new THREE.Mesh(unitCylinder, darkMetal)
      placeStrut(foot, 0, 0.08, 0, Math.sin(angle) * 0.38, 0.018, Math.cos(angle) * 0.38, 0.018)
      root.add(foot)

      const footPad = new THREE.Mesh(unitCylinder, blackMetal)
      footPad.position.set(Math.sin(angle) * 0.38, 0.012, Math.cos(angle) * 0.38)
      footPad.scale.set(0.038, 0.02, 0.038)
      root.add(footPad)
    }

    const mast = new THREE.Mesh(unitCylinder, darkMetal)
    root.add(mast)

    const boom = new THREE.Mesh(unitCylinder, darkMetal)
    boom.visible = false
    root.add(boom)

    const head = new THREE.Group()
    root.add(head)

    const screen = new THREE.MeshBasicMaterial({ color: 0xffffff })
    screen.toneMapped = false
    let spill: THREE.MeshBasicMaterial | null = null

    if (type === 'key') {
      // Octabox: panal de 8 lados con difusor frontal emisivo y marco negro.
      const housing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.52, 0.36, 0.36, 8, 1, true),
        fabric,
      )
      housing.rotation.x = Math.PI / 2
      head.add(housing)

      const backPlate = new THREE.Mesh(new THREE.CircleGeometry(0.36, 8), blackMetal)
      backPlate.rotation.y = Math.PI
      backPlate.position.z = -0.18
      head.add(backPlate)

      const trim = new THREE.Mesh(
        new THREE.CylinderGeometry(0.535, 0.535, 0.06, 8, 1, true),
        blackMetal,
      )
      trim.rotation.x = Math.PI / 2
      trim.position.z = 0.17
      head.add(trim)

      const diffuser = new THREE.Mesh(octagon, screen)
      diffuser.scale.setScalar(0.5)
      diffuser.position.z = 0.176
      head.add(diffuser)

      spill = new THREE.MeshBasicMaterial({ color: 0xffffff })
      spill.toneMapped = false
      const backGlow = new THREE.Mesh(octagon, spill)
      backGlow.scale.setScalar(0.34)
      backGlow.rotation.y = Math.PI
      backGlow.position.z = -0.176
      head.add(backGlow)

      const yokeL = new THREE.Mesh(unitBox, blackMetal)
      yokeL.position.set(-0.2, -0.3, -0.12)
      yokeL.scale.set(0.04, 0.36, 0.08)
      head.add(yokeL)
      const yokeR = new THREE.Mesh(unitBox, blackMetal)
      yokeR.position.set(0.2, -0.3, -0.12)
      yokeR.scale.set(0.04, 0.36, 0.08)
      head.add(yokeR)
      const yokeBar = new THREE.Mesh(unitBox, blackMetal)
      yokeBar.position.set(0, -0.48, -0.12)
      yokeBar.scale.set(0.44, 0.045, 0.09)
      head.add(yokeBar)
      const tiltJoint = new THREE.Mesh(unitCylinder, chrome)
      tiltJoint.rotation.z = Math.PI / 2
      tiltJoint.position.set(0, -0.48, -0.12)
      tiltJoint.scale.set(0.04, 0.14, 0.04)
      head.add(tiltJoint)
    } else if (type === 'fill') {
      // Reflector/panel rectangular sobre soporte.
      const frame = new THREE.Mesh(unitBox, darkMetal)
      frame.scale.set(1.0, 0.72, 0.065)
      head.add(frame)

      const innerFrame = new THREE.Mesh(unitBox, blackMetal)
      innerFrame.scale.set(0.92, 0.64, 0.03)
      innerFrame.position.z = 0.02
      head.add(innerFrame)

      const diffuser = new THREE.Mesh(unitPlane, screen)
      diffuser.scale.set(0.86, 0.58, 1)
      diffuser.position.z = 0.036
      head.add(diffuser)

      spill = new THREE.MeshBasicMaterial({ color: 0xffffff })
      spill.toneMapped = false
      const backGlow = new THREE.Mesh(unitPlane, spill)
      backGlow.scale.set(0.86, 0.58, 1)
      backGlow.rotation.y = Math.PI
      backGlow.position.z = -0.036
      head.add(backGlow)

      const yoke = new THREE.Mesh(unitBox, blackMetal)
      yoke.position.set(0, -0.44, -0.1)
      yoke.scale.set(0.08, 0.24, 0.1)
      head.add(yoke)
      const yokeBar = new THREE.Mesh(unitBox, blackMetal)
      yokeBar.position.set(0, -0.56, -0.1)
      yokeBar.scale.set(0.34, 0.04, 0.08)
      head.add(yokeBar)

      // Indicador discreto de relleno.
      const indicator = new THREE.Mesh(unitBox, ambientLineMaterial)
      indicator.position.set(0.4, -0.3, 0.04)
      indicator.scale.set(0.07, 0.018, 0.01)
      head.add(indicator)
    } else {
      // Snoot/foco cónico de cobre para el rim, en brazo lateral.
      const snout = new THREE.Mesh(
        new THREE.CylinderGeometry(0.075, 0.17, 0.38, 24, 1, true),
        copper,
      )
      snout.rotation.x = Math.PI / 2
      head.add(snout)

      const housing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.145, 0.2, 24),
        blackMetal,
      )
      housing.rotation.x = Math.PI / 2
      housing.position.z = -0.26
      head.add(housing)

      const rearCap = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), darkMetal)
      rearCap.rotation.y = Math.PI
      rearCap.position.z = -0.362
      head.add(rearCap)

      const ring = new THREE.Mesh(
        new THREE.CylinderGeometry(0.086, 0.086, 0.04, 24, 1, true),
        chrome,
      )
      ring.rotation.x = Math.PI / 2
      ring.position.z = 0.18
      head.add(ring)

      const diffuser = new THREE.Mesh(new THREE.CircleGeometry(0.072, 24), screen)
      diffuser.position.z = 0.186
      head.add(diffuser)

      // Rejilla/aletas simples.
      const gridA = new THREE.Mesh(unitBox, darkMetal)
      gridA.rotation.x = Math.PI / 2
      gridA.position.z = 0.12
      gridA.scale.set(0.15, 0.012, 0.008)
      head.add(gridA)
      const gridB = new THREE.Mesh(unitBox, darkMetal)
      gridB.rotation.x = Math.PI / 2
      gridB.rotation.z = Math.PI / 2
      gridB.position.z = 0.12
      gridB.scale.set(0.15, 0.012, 0.008)
      head.add(gridB)

      const bracket = new THREE.Mesh(unitBox, blackMetal)
      bracket.position.set(0, -0.16, -0.24)
      bracket.scale.set(0.07, 0.3, 0.09)
      head.add(bracket)

      const armJoint = new THREE.Mesh(unitCylinder, chrome)
      armJoint.rotation.z = Math.PI / 2
      armJoint.position.set(0, -0.31, -0.24)
      armJoint.scale.set(0.035, 0.12, 0.035)
      head.add(armJoint)
    }

    return { root, head, mast, boom, screen, spill }
  }

  buildPhotoCamera()

  const fixtures: Record<LightType, Fixture> = {
    key: createFixture('key'),
    fill: createFixture('fill'),
    rim: createFixture('rim'),
  }

  const createSpot = (type: LightType) => {
    const light = new THREE.SpotLight(
      0xffffff,
      0,
      24,
      THREE.MathUtils.degToRad(40),
      type === 'rim' ? 0.45 : type === 'key' ? 0.75 : 0.85,
      2,
    )
    light.name = `${type}-light`
    light.castShadow = type === 'key'

    if (light.castShadow) {
      light.shadow.mapSize.set(SHADOW_MAP_SIZE, SHADOW_MAP_SIZE)
      light.shadow.bias = -0.0006
      light.shadow.normalBias = 0.02
      light.shadow.camera.near = 0.4
      light.shadow.camera.far = 18
      light.shadow.camera.updateProjectionMatrix()
    }

    const target = new THREE.Object3D()
    target.position.copy(SUBJECT_FOCUS)
    scene.add(target)
    light.target = target
    scene.add(light)

    return light
  }

  const lights: Record<LightType, THREE.SpotLight> = {
    key: createSpot('key'),
    fill: createSpot('fill'),
    rim: createSpot('rim'),
  }

  const updateFixture = (fixture: Fixture, config: LightConfig) => {
    const focusX = SUBJECT_FOCUS.x
    const focusZ = SUBJECT_FOCUS.z
    const deltaX = config.x - focusX
    const deltaZ = config.z - focusZ
    const horizontal = Math.hypot(deltaX, deltaZ) || 1
    // El snoot va sobre un brazo: el pie se separa del foco.
    const standOffset = config.type === 'rim' ? 0.72 : 0
    const baseX = config.x + (deltaX / horizontal) * standOffset
    const baseZ = config.z + (deltaZ / horizontal) * standOffset
    const headY = THREE.MathUtils.clamp(config.y, 0.6, 4.4)
    const headX = config.x - baseX
    const headZ = config.z - baseZ

    fixture.root.position.set(baseX, 0, baseZ)
    fixture.head.position.set(headX, headY, headZ)
    fixture.head.lookAt(FIXTURE_LOOK)

    if (config.type === 'rim') {
      fixture.mast.visible = true
      fixture.boom.visible = true
      placeStrut(fixture.mast, 0, 0.06, 0, 0, headY - 0.04, 0, 0.024)
      placeStrut(fixture.boom, 0, headY - 0.02, 0, headX, headY, headZ, 0.017)
    } else {
      fixture.mast.visible = true
      fixture.boom.visible = false
      // El mástil termina justo debajo del cabezal.
      placeStrut(fixture.mast, 0, 0.06, 0, 0, Math.max(headY - 0.48, 0.2), 0, 0.025)
    }

    const glow = config.enabled
      ? THREE.MathUtils.clamp(0.18 + config.intensity * 0.24, 0.18, 0.98)
      : 0.03
    fixture.screen.color.setRGB(
      scratchRgb.r * glow,
      scratchRgb.g * glow,
      scratchRgb.b * glow,
      THREE.SRGBColorSpace,
    )
    if (fixture.spill) {
      fixture.spill.color.setRGB(
        scratchRgb.r * glow * 0.82,
        scratchRgb.g * glow * 0.82,
        scratchRgb.b * glow * 0.82,
        THREE.SRGBColorSpace,
      )
    }
  }

  // — Actualización de estado (sin recrear objetos) —

  const updateLights = (configs: LightConfig[]) => {
    if (disposed) return

    for (const config of configs) {
      const light = lights[config.type]
      const fixture = fixtures[config.type]
      if (!light || !fixture) continue

      kelvinToRgb(config.temperature, scratchRgb)
      light.color.setRGB(scratchRgb.r, scratchRgb.g, scratchRgb.b, THREE.SRGBColorSpace)
      light.intensity = config.enabled ? config.intensity * INTENSITY_SCALE : 0
      light.angle = THREE.MathUtils.degToRad(THREE.MathUtils.clamp(Math.abs(config.angle), 8, 75))
      light.position.set(config.x, config.y, config.z)
      light.visible = config.enabled
      light.target.position.copy(SUBJECT_FOCUS)

      updateFixture(fixture, config)
    }

    dirty = true
  }

  // — Cámara: reset suave con vectores reutilizados —

  const resetFromPosition = new THREE.Vector3()
  const resetFromTarget = new THREE.Vector3()

  const resetCamera = () => {
    if (disposed) return
    resetting = true
    resetStarted = performance.now()
    resetFromPosition.copy(camera.position)
    resetFromTarget.copy(controls.target)
    // Evita que la inercia pendiente pelee con la interpolación.
    controls.enableDamping = false
    dirty = true
  }

  const handleControlStart = () => {
    resetting = false
    controls.enableDamping = true
  }
  controls.addEventListener('start', handleControlStart)

  // — Resize / visibilidad —

  const updateHomeFraming = () => {
    // En vertical el encuadre se aleja para que entren equipo y luces.
    const factor =
      camera.aspect < 1.05 ? Math.min(1.55, 1.08 / Math.max(camera.aspect, 0.4)) : 1
    homePosition.copy(HOME_TARGET).addScaledVector(HOME_OFFSET, factor)
  }

  const resize = () => {
    if (disposed) return
    const nextWidth = container.clientWidth
    const nextHeight = container.clientHeight
    if (!nextWidth || !nextHeight) return

    renderer.setSize(nextWidth, nextHeight, false)
    camera.aspect = nextWidth / nextHeight
    camera.updateProjectionMatrix()
    updateHomeFraming()
    dirty = true
  }

  resize()
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(container)

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      onScreen = entries[0]?.isIntersecting ?? true
      if (onScreen) dirty = true
    },
    { threshold: 0.01 },
  )
  intersectionObserver.observe(container)

  const handleVisibility = () => {
    pageVisible = !document.hidden
    if (pageVisible) dirty = true
  }
  document.addEventListener('visibilitychange', handleVisibility)

  // — Loop sin asignaciones —

  const renderFrame = () => {
    if (disposed || !pageVisible || !onScreen) return

    if (resetting) {
      const progress = Math.min((performance.now() - resetStarted) / RESET_DURATION_MS, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      camera.position.lerpVectors(resetFromPosition, homePosition, eased)
      controls.target.lerpVectors(resetFromTarget, HOME_TARGET, eased)
      dirty = true
      if (progress >= 1) {
        resetting = false
        controls.enableDamping = true
      }
    }

    const controlsChanged = controls.update()

    // Límite inferior: evita atravesar el suelo al hacer pan/orbitar.
    if (controls.target.y < 0.05) {
      camera.position.y += 0.05 - controls.target.y
      controls.target.y = 0.05
      dirty = true
    }
    if (camera.position.y < 0.15) {
      controls.target.y += 0.15 - camera.position.y
      camera.position.y = 0.15
      dirty = true
    }

    if (dirty || controlsChanged) {
      renderer.render(scene, camera)
      dirty = false
    }
  }

  renderer.setAnimationLoop(renderFrame)

  // — Limpieza total —

  const dispose = () => {
    if (disposed) return
    disposed = true

    renderer.setAnimationLoop(null)

    resizeObserver.disconnect()
    intersectionObserver.disconnect()
    document.removeEventListener('visibilitychange', handleVisibility)
    controls.removeEventListener('start', handleControlStart)
    controls.dispose()

    for (const type of LIGHT_TYPES) {
      lights[type].shadow.dispose()
    }

    const geometries = new Set<THREE.BufferGeometry>()
    const materials = new Set<THREE.Material>()

    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        geometries.add(object.geometry)
        const material = object.material
        if (Array.isArray(material)) material.forEach((entry) => materials.add(entry))
        else materials.add(material)
      }
    })

    geometries.forEach((geometry) => geometry.dispose())
    materials.forEach((material) => material.dispose())
    scene.environment = null
    envRenderTarget.dispose()
    scene.clear()

    renderer.dispose()
    renderer.forceContextLoss()
    renderer.domElement.remove()
  }

  return { updateLights, resetCamera, dispose }
}
