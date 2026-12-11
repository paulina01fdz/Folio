import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { useProjectStore } from '@/entities/project/model/store'
import { LightingSimulator } from '@/features/lighting-simulator/ui/LightingSimulator'
import type { LightingSimulatorHandle } from '@/features/lighting-simulator/ui/LightingSimulator'
import { LightControls } from '@/features/lighting-simulator/ui/LightControls'
import { LightingPresetBar } from '@/features/lighting-simulator/ui/LightingPresetBar'
import { lightingPresets } from '@/features/lighting-simulator/model/presets'
import type { LightingPreset } from '@/features/lighting-simulator/model/presets'
import { kelvinToHex } from '@/features/lighting-simulator/model/color'
import { SchedulePanel } from '@/features/moodboard/ui/MoodboardPanel'
import { Reveal } from '@/shared/ui/Reveal'
import type { LightType } from '@/shared/types'

type WorkspaceTab = 'lights' | 'plan'

const LIGHT_LABEL: Record<LightType, string> = { key: 'Key', fill: 'Fill', rim: 'Rim' }

function ResetIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <path d="M13.5 8a5.5 5.5 0 1 1-1.7-3.97M13.5 2.5v3h-3" />
    </svg>
  )
}

export function SimulatorPage() {
  const reset = useProjectStore((s) => s.reset)
  const applyLightingPreset = useProjectStore((s) => s.applyLightingPreset)
  const lights = useProjectStore((s) => s.project.lights)
  const schedule = useProjectStore((s) => s.project.schedule)

  const [tab, setTab] = useState<WorkspaceTab>('lights')
  const [activePreset, setActivePreset] = useState<string | null>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const simulatorRef = useRef<LightingSimulatorHandle>(null)

  const completedTasks = schedule.filter((item) => item.done).length
  const tabs: Array<{ id: WorkspaceTab; label: string; badge: string }> = [
    { id: 'lights', label: 'Luces', badge: String(lights.length) },
    { id: 'plan', label: 'Plan de sesión', badge: `${completedTasks}/${schedule.length}` },
  ]

  const enabledLights = lights.filter((light) => light.enabled).length

  const handlePreset = (preset: LightingPreset) => {
    applyLightingPreset(preset.lights)
    setActivePreset(preset.id)
  }

  const handleReset = () => {
    reset()
    setActivePreset(null)
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = tabs.length - 1
    let next: number | null = null

    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last

    if (next === null) return
    event.preventDefault()
    setTab(tabs[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="container-page pb-16 pt-8 md:pb-24 md:pt-12">
      <nav
        aria-label="Ruta de navegación"
        className="flex items-center gap-2 font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted-2)]"
      >
        <Link
          to="/"
          className="inline-flex min-h-6 items-center rounded-[4px] transition-colors duration-200 hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
        >
          Folio
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate text-[var(--muted)]">Preproducción 3D</span>
      </nav>

      <Reveal as="header" className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="section-label">Módulo 01 · Preproducción</span>
          <h1 className="editorial-display mt-3">
            Mesa de luz 3D
          </h1>
          <p className="muted mt-4 max-w-2xl text-sm leading-relaxed md:text-base">
            Ajusta key, fill y rim sobre el set virtual —octabox, reflector y snoot— y organiza, edita y
            ejecuta las tareas del plan de rodaje en tiempo real. El estado se guarda en este navegador.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-xs)] border border-[var(--line)] bg-[var(--surface)] px-3 font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--muted)]">
            <span aria-hidden="true" className="status-dot status-dot-live" />
            Guardado local
          </span>
          <button type="button" className="btn btn-ghost" onClick={handleReset}>
            <ResetIcon />
            Restaurar proyecto
          </button>
        </div>
      </Reveal>

      <div className="mt-6">
        <LightingPresetBar presets={lightingPresets} activeId={activePreset} onSelect={handlePreset} />
      </div>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_390px] xl:grid-cols-[minmax(0,1fr)_430px]">
        <section
          aria-label="Visor 3D del set"
          className="panel overflow-hidden rounded-[var(--radius-md)] shadow-[var(--shadow-frame)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="status-dot status-dot-live" />
              <span className="font-mono-ui text-[10px] uppercase tracking-[.15em] text-[var(--muted)]">
                Visor · Estudio A
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => simulatorRef.current?.resetCamera()}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-[4px] border border-[var(--line)] px-2 font-mono-ui text-[9px] uppercase tracking-[.12em] text-[var(--muted)] transition-colors duration-200 hover:border-[var(--line-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
              >
                <ResetIcon />
                RESET VISTA
              </button>
              <span className="hidden rounded-[4px] border border-[var(--line)] px-2 py-1 font-mono-ui text-[9px] uppercase tracking-[.12em] text-[var(--muted-2)] sm:inline">
                PERSPECTIVA
              </span>
              <span className="tabular rounded-[4px] border border-[var(--line)] px-2 py-1 font-mono-ui text-[9px] uppercase tracking-[.12em] text-[var(--muted-2)]">
                42° FOV
              </span>
            </div>
          </div>

          <div className="relative">
            <LightingSimulator ref={simulatorRef} />

            <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t border-[rgba(245,184,149,0.4)]" />
            <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-[rgba(92,225,230,0.4)]" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-white/20" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-white/20" />

            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
              <span className="rounded-full border border-white/10 bg-black/45 px-2.5 py-1 font-mono-ui text-[9px] uppercase tracking-[.14em] text-white/75 backdrop-blur-md">
                Set 01 · {enabledLights}/3 luces
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 pb-3 pt-12">
              <span className="font-mono-ui text-[9px] uppercase tracking-[.13em] text-white/60">
                Orbitar · zoom · desplazar
              </span>
              <span className="tabular font-mono-ui text-[9px] uppercase tracking-[.13em] text-white/45">
                Octabox · reflector · snoot
              </span>
            </div>
          </div>

          <div className="border-t border-[var(--line)] px-3 py-2.5">
            <dl className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {lights.map((light) => (
                <div key={light.id} className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${light.enabled ? '' : 'opacity-30'}`}
                    style={{ backgroundColor: kelvinToHex(light.temperature) }}
                  />
                  <dt className="font-mono-ui text-[9px] uppercase tracking-[.12em] text-[var(--muted-2)]">
                    {LIGHT_LABEL[light.type]}
                  </dt>
                  <dd className="tabular font-mono-ui text-[10px] leading-none text-[var(--text-soft)]">
                    {light.enabled ? light.intensity.toFixed(1) : '—'}
                  </dd>
                </div>
              ))}
              <span aria-hidden="true" className="hidden h-3 w-px bg-[var(--line-strong)] sm:block" />
              <div className="flex items-center gap-1.5">
                <dt className="font-mono-ui text-[9px] uppercase tracking-[.12em] text-[var(--muted-2)]">Temp</dt>
                <dd className="tabular font-mono-ui text-[10px] leading-none text-[var(--text-soft)]">
                  {lights[0]?.temperature ?? 0}K
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <aside
          aria-label="Controles del set"
          className="panel scroll-thin overflow-hidden rounded-[var(--radius-md)] lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto"
        >
          <div
            role="tablist"
            aria-label="Paneles del workspace"
            className="sticky top-0 z-10 flex gap-1 border-b border-[var(--line)] bg-[var(--surface)] p-1.5"
          >
            {tabs.map((item, index) => {
              const isActive = tab === item.id
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node
                  }}
                  type="button"
                  role="tab"
                  id={`workspace-tab-${item.id}`}
                  aria-selected={isActive}
                  aria-controls={`workspace-panel-${item.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setTab(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[6px] px-2 font-mono-ui text-[10px] uppercase tracking-[.1em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent-cyan)] ${
                    isActive
                      ? 'bg-[rgba(245,184,149,0.12)] text-[var(--text)]'
                      : 'text-[var(--muted)] hover:bg-[rgba(244,237,232,0.04)] hover:text-[var(--text)]'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  <span
                    className={`tabular rounded-[3px] px-1.5 py-0.5 text-[9px] ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-2)]'
                        : 'bg-[rgba(244,237,232,0.05)] text-[var(--muted-2)]'
                    }`}
                  >
                    {item.badge}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="p-3">
            <div
              role="tabpanel"
              id="workspace-panel-lights"
              aria-labelledby="workspace-tab-lights"
              hidden={tab !== 'lights'}
            >
              {tab === 'lights' && <LightControls onEdit={() => setActivePreset(null)} />}
            </div>

            <div
              role="tabpanel"
              id="workspace-panel-plan"
              aria-labelledby="workspace-tab-plan"
              hidden={tab !== 'plan'}
            >
              {tab === 'plan' && <SchedulePanel />}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
