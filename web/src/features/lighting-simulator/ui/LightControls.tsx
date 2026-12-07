import { useProjectStore } from '@/entities/project/model/store'

export function LightControls() {
  const { lights } = useProjectStore((s) => s.project)
  const updateLight = useProjectStore((s) => s.updateLight)

  return (
    <div className="grid gap-4">
      {lights.map((light) => (
        <div key={light.id} className="panel rounded-2xl p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="section-label">{light.type}</p>
              <p className="font-medium capitalize">{light.type} light</p>
            </div>
            <label className="flex items-center gap-2 text-sm muted">
              <input type="checkbox" checked={light.enabled} onChange={(e) => updateLight(light.id, { enabled: e.target.checked })} /> activa
            </label>
          </div>
          <div className="grid gap-3 text-sm">
            <label className="grid gap-1">Intensidad <span className="muted">{light.intensity.toFixed(1)}</span>
              <input type="range" min={0} max={4} step={0.1} value={light.intensity} onChange={(e) => updateLight(light.id, { intensity: Number(e.target.value) })} />
            </label>
            <label className="grid gap-1">Ángulo <span className="muted">{light.angle}°</span>
              <input type="range" min={-90} max={90} step={1} value={light.angle} onChange={(e) => updateLight(light.id, { angle: Number(e.target.value) })} />
            </label>
            <label className="grid gap-1">Temperatura <span className="muted">{light.temperature}K</span>
              <input type="range" min={2800} max={7000} step={100} value={light.temperature} onChange={(e) => updateLight(light.id, { temperature: Number(e.target.value) })} />
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['x','y','z'] as const).map((axis) => (
                <label key={axis} className="grid gap-1 uppercase">{axis}
                  <input type="range" min={-5} max={5} step={0.1} value={light[axis]} onChange={(e) => updateLight(light.id, { [axis]: Number(e.target.value) } as any)} />
                </label>
              ))}
            </div>
            <label className="flex items-center justify-between gap-3">Color
              <input type="color" value={light.color} onChange={(e) => updateLight(light.id, { color: e.target.value })} className="h-9 w-16 rounded border border-[var(--line)] bg-transparent" />
            </label>
          </div>
        </div>
      ))}
    </div>
  )
}
