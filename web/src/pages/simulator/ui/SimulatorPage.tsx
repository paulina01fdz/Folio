import { LightingSimulator } from '@/features/lighting-simulator/ui/LightingSimulator'
import { LightControls } from '@/features/lighting-simulator/ui/LightControls'
import { MoodboardPanel } from '@/features/moodboard/ui/MoodboardPanel'
import { useProjectStore } from '@/entities/project/model/store'

export function SimulatorPage() {
  const reset = useProjectStore((s) => s.reset)
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-label">Módulo 1 · Preproducción</p>
          <h1 className="editorial-serif mt-2 text-4xl md:text-6xl">Simulador de set 3D</h1>
          <p className="muted mt-3 max-w-2xl">Configura iluminación virtual, revisa moodboard y planifica tiempos antes de ir a locación. Estado guardado en localStorage.</p>
        </div>
        <button className="btn" onClick={reset}>Restaurar proyecto</button>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.45fr_.8fr_.8fr]">
        <div>
          <LightingSimulator />
          <div className="muted mt-3 text-xs">Arrastra para orbitar · rueda para zoom · escena Three.js con luces key/fill/rim.</div>
        </div>
        <div>
          <p className="section-label mb-3">Luces virtuales</p>
          <LightControls />
        </div>
        <div>
          <p className="section-label mb-3">Moodboard y planificación</p>
          <MoodboardPanel />
        </div>
      </div>
    </div>
  )
}
