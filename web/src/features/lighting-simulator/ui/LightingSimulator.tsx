import { useEffect, useImperativeHandle, useRef } from 'react'
import type { Ref } from 'react'
import { useProjectStore } from '@/entities/project/model/store'
import { createStudioScene } from '../model/studioScene'
import type { StudioSceneHandle } from '../model/studioScene'

export interface LightingSimulatorHandle {
  resetCamera: () => void
}

interface LightingSimulatorProps {
  ref?: Ref<LightingSimulatorHandle>
}

export function LightingSimulator({ ref }: LightingSimulatorProps) {
  const lights = useProjectStore((s) => s.project.lights)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const sceneRef = useRef<StudioSceneHandle | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = createStudioScene(container)
    sceneRef.current = scene

    return () => {
      scene.dispose()
      sceneRef.current = null
    }
  }, [])

  useEffect(() => {
    sceneRef.current?.updateLights(lights)
  }, [lights])

  useImperativeHandle(
    ref,
    () => ({
      resetCamera() {
        sceneRef.current?.resetCamera()
      },
    }),
    [],
  )

  return (
    // Slot estable del visor: el motor 3D puede evolucionar sin tocar el layout.
    <div
      id="set-viewport-canvas"
      data-canvas-slot="folio-set"
      role="img"
      aria-label="Visor 3D del set de estudio con pedestal, cámara en trípode, octabox, reflector y snoot. Arrastra para orbitar, usa la rueda para zoom y desplaza la vista."
      className="relative h-[320px] w-full sm:h-[400px] lg:h-[520px] xl:h-[560px]"
    >
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  )
}
