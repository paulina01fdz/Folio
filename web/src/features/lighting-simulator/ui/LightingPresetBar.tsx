import type { LightType } from '@/shared/types'
import { useScrollFade } from '@/shared/lib/useScrollFade'
import type { LightingPreset } from '../model/presets'

const LIGHT_ORDER: LightType[] = ['key', 'fill', 'rim']

const LIGHT_COLOR: Record<LightType, string> = {
  key: '#f59e0b',
  fill: '#bfdbfe',
  rim: '#e5e7eb',
}

const LIGHT_POSITION: Record<LightType, string> = {
  key: 'left-1.5 top-1.5',
  fill: 'right-1.5 top-2',
  rim: 'bottom-1.5 left-1/2 -translate-x-1/2',
}

function PresetDiagram({ preset }: { preset: LightingPreset }) {
  return (
    <span
      aria-hidden="true"
      className="relative h-9 w-9 shrink-0 rounded-full border border-[var(--line)] bg-[rgba(0,0,0,.3)]"
    >
      {LIGHT_ORDER.map((type) => {
        const intensity = preset.lights[type].intensity ?? 0
        const opacity = 0.25 + Math.min(intensity / 4, 1) * 0.75
        return (
          <span
            key={type}
            className={`absolute h-1.5 w-1.5 rounded-full ${LIGHT_POSITION[type]}`}
            style={{
              backgroundColor: LIGHT_COLOR[type],
              opacity,
              boxShadow: `0 0 6px ${LIGHT_COLOR[type]}`,
            }}
          />
        )
      })}
    </span>
  )
}

interface LightingPresetBarProps {
  presets: LightingPreset[]
  activeId: string | null
  onSelect: (preset: LightingPreset) => void
}

export function LightingPresetBar({ presets, activeId, onSelect }: LightingPresetBarProps) {
  const activeName = presets.find((preset) => preset.id === activeId)?.name ?? 'Personalizado'
  const { ref: scrollerRef, fade } = useScrollFade<HTMLDivElement>()

  return (
    <section aria-label="Presets de iluminación" className="panel overflow-hidden rounded-[var(--radius-md)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-3 py-2.5 md:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">
            Presets de luz
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-[var(--line-strong)]" />
          <span className="tabular truncate font-mono-ui text-[10px] uppercase tracking-[.12em] text-[var(--accent-2)]">
            {activeName}
          </span>
        </div>
        <span className="hidden font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--muted-2)] sm:block">
          Punto de partida · ajusta después
        </span>
      </div>

      <div
        className="scroll-fade [--fade-color:var(--panel)]"
        data-fade-start={fade.start}
        data-fade-end={fade.end}
      >
        <div
          ref={scrollerRef}
          role="group"
          aria-label="Esquemas de iluminación"
          className="flex snap-x scroll-p-2.5 gap-2 overflow-x-auto overscroll-x-contain p-2.5 [scrollbar-width:none] md:scroll-p-3 md:p-3 [&::-webkit-scrollbar]:hidden"
        >
          {presets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelect(preset)}
              aria-pressed={activeId === preset.id}
              className="preset-chip group w-[200px] sm:w-auto"
            >
              <PresetDiagram preset={preset} />
              <span className="min-w-0">
                <span className="preset-name block truncate text-[13px] font-medium leading-tight text-[var(--text)]">
                  {preset.name}
                </span>
                <span className="mt-1 block truncate font-mono-ui text-[9px] uppercase tracking-[.12em] text-[var(--muted-2)]">
                  {preset.hint}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
