import type { CSSProperties } from 'react'
import { useProjectStore } from '@/entities/project/model/store'
import { kelvinToHex } from '../model/color'
import type { LightConfig, LightType } from '@/shared/types'

const LIGHT_META: Record<LightType, { label: string; hint: string }> = {
  key: { label: 'Key light', hint: 'Luz principal' },
  fill: { label: 'Fill light', hint: 'Relleno de sombras' },
  rim: { label: 'Rim light', hint: 'Contorno y borde' },
}

function round(value: number, decimals: number) {
  const factor = 10 ** decimals
  return Math.round(value * factor) / factor
}

/** Convierte la posición cartesiana del set a coordenadas de estudio. */
function toStudioPosition(light: LightConfig) {
  return {
    azimuth: Math.round((Math.atan2(light.x, light.z) * 180) / Math.PI),
    radius: Math.hypot(light.x, light.z),
    height: light.y,
  }
}

function fromStudioPosition(
  light: LightConfig,
  patch: { azimuth?: number; radius?: number; height?: number },
): Partial<LightConfig> {
  const current = toStudioPosition(light)
  const azimuth = patch.azimuth ?? current.azimuth
  const radius = Math.min(Math.max(patch.radius ?? current.radius, 1.4), 6)
  const height = Math.min(Math.max(patch.height ?? current.height, 0.6), 4.2)
  const radians = (azimuth * Math.PI) / 180

  return {
    x: round(Math.sin(radians) * radius, 2),
    y: round(height, 2),
    z: round(Math.cos(radians) * radius, 2),
  }
}

interface SliderFieldProps {
  label: string
  value: number
  display: string
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  ariaLabel?: string
  compact?: boolean
}

function SliderField({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
  ariaLabel,
  compact = false,
}: SliderFieldProps) {
  const pct = ((value - min) / (max - min)) * 100

  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-2">
        <span className="font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--muted-2)]">
          {label}
        </span>
        <span
          className={`tabular font-mono-ui text-[11px] leading-none text-[var(--text-soft)] ${
            compact ? 'text-[10px]' : ''
          }`}
        >
          {display}
        </span>
      </span>
      <input
        type="range"
        className="range mt-1"
        style={{ '--range-pct': `${pct}%` } as CSSProperties}
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={ariaLabel ?? label}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  )
}

interface LightControlsProps {
  onEdit?: () => void
}

export function LightControls({ onEdit }: LightControlsProps) {
  const { lights } = useProjectStore((s) => s.project)
  const updateLight = useProjectStore((s) => s.updateLight)

  const update = (id: string, patch: Partial<LightConfig>) => {
    updateLight(id, patch)
    onEdit?.()
  }

  return (
    <div className="grid gap-3">
      {lights.map((light) => {
        const meta = LIGHT_META[light.type]
        const tone = kelvinToHex(light.temperature)
        const position = toStudioPosition(light)

        return (
          <article
            key={light.id}
            className={`rounded-[var(--radius-sm)] border p-3.5 transition-colors duration-200 ${
              light.enabled
                ? 'border-[var(--line)] bg-[var(--panel-2)]'
                : 'border-[var(--line)] bg-transparent'
            }`}
          >
            <header className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor: tone,
                    opacity: light.enabled ? 1 : 0.35,
                    boxShadow: light.enabled ? `0 0 10px ${tone}` : 'none',
                  }}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium leading-tight text-[var(--text)]">{meta.label}</p>
                  <p className="tabular mt-1 font-mono-ui text-[9px] uppercase tracking-[.13em] text-[var(--muted-2)]">
                    {light.enabled ? 'Activa' : 'Apagada'} · {light.temperature}K · {position.azimuth}°
                  </p>
                </div>
              </div>

              <label className="switch" title={`${meta.hint} · ${light.enabled ? 'activa' : 'apagada'}`}>
                <input
                  type="checkbox"
                  checked={light.enabled}
                  aria-label={`Activar ${meta.label}`}
                  onChange={(event) => update(light.id, { enabled: event.target.checked })}
                />
                <span aria-hidden="true" className="switch-track">
                  <span className="switch-knob" />
                </span>
              </label>
            </header>

            <div className={`mt-3 grid gap-2.5 transition-opacity duration-200 ${light.enabled ? '' : 'field-disabled'}`}>
              <SliderField
                label="Intensidad"
                value={light.intensity}
                display={light.intensity.toFixed(1)}
                min={0}
                max={4}
                step={0.1}
                onChange={(value) => update(light.id, { intensity: value })}
              />
              <SliderField
                label="Cono"
                value={light.angle}
                display={`${light.angle}°`}
                min={8}
                max={75}
                step={1}
                ariaLabel={`Apertura del cono de ${meta.label}`}
                onChange={(value) => update(light.id, { angle: value })}
              />
              <SliderField
                label="Temperatura"
                value={light.temperature}
                display={`${light.temperature}K`}
                min={2000}
                max={8000}
                step={100}
                ariaLabel={`Temperatura de color de ${meta.label}`}
                onChange={(value) => update(light.id, { temperature: value })}
              />
            </div>

            <details className="group/light mt-3 border-t border-[var(--line)] pt-1">
              <summary className="flex min-h-11 list-none items-center justify-between gap-2 rounded-[4px] font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--muted-2)] transition-colors duration-200 hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                <span>Posición de la luz</span>
                <span
                  aria-hidden="true"
                  className="text-sm leading-none transition-transform duration-200 group-open/light:rotate-45"
                >
                  +
                </span>
              </summary>

              <div className={`mt-2 grid grid-cols-3 gap-2 transition-opacity duration-200 ${light.enabled ? '' : 'field-disabled'}`}>
                <SliderField
                  compact
                  label="Giro"
                  value={position.azimuth}
                  display={`${position.azimuth}°`}
                  min={-180}
                  max={180}
                  step={5}
                  ariaLabel={`Giro de ${meta.label}`}
                  onChange={(value) => update(light.id, fromStudioPosition(light, { azimuth: value }))}
                />
                <SliderField
                  compact
                  label="Altura"
                  value={position.height}
                  display={`${position.height.toFixed(2)}m`}
                  min={0.6}
                  max={4.2}
                  step={0.05}
                  ariaLabel={`Altura de ${meta.label}`}
                  onChange={(value) => update(light.id, fromStudioPosition(light, { height: value }))}
                />
                <SliderField
                  compact
                  label="Dist."
                  value={position.radius}
                  display={`${position.radius.toFixed(1)}m`}
                  min={1.4}
                  max={6}
                  step={0.05}
                  ariaLabel={`Distancia de ${meta.label} al sujeto`}
                  onChange={(value) => update(light.id, fromStudioPosition(light, { radius: value }))}
                />
              </div>
            </details>
          </article>
        )
      })}
    </div>
  )
}
