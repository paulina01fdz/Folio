import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroProjects } from '@/entities/project/model/heroProjects'
import { useProjectStore } from '@/entities/project/model/store'
import { AvatarStack } from '@/shared/ui/AvatarStack'
import { AvatarScene } from './AvatarScene'

const AUTO_ADVANCE_MS = 6500

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const applyHeroProject = useProjectStore((s) => s.applyHeroProject)
  const active = heroProjects[activeIndex]

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % heroProjects.length)
    }, AUTO_ADVANCE_MS)

    return () => window.clearTimeout(timer)
  }, [activeIndex, paused])

  return (
    <section className="hero-atmosphere relative overflow-hidden border-b border-[var(--line)]">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />

      <div className="container-page relative grid gap-12 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
        <div>
          <span className="section-label animate-fade-up">E-work integral para fotógrafos</span>

          <h1 className="editorial-serif animate-fade-up mt-5 text-[clamp(2.25rem,7vw,4rem)] leading-[0.93] tracking-[-0.025em] [animation-delay:60ms] lg:text-[clamp(2.5rem,4.2vw,4.1rem)]">
            Planifica la luz.
            <br />
            <span className="text-[var(--accent)]">Entrega</span> la historia.
          </h1>

          <p className="muted animate-fade-up mt-6 max-w-xl text-base leading-relaxed [animation-delay:120ms] md:text-lg">
            Folio unifica preproducción 3D, moodboard, revisión editorial y conexión móvil en un solo
            espacio de trabajo visual, listo para llevar del estudio a la entrega.
          </p>

          <div className="animate-fade-up mt-8 flex flex-col gap-3 [animation-delay:180ms] sm:flex-row sm:flex-wrap">
            <Link
              to="/simulator"
              className="btn btn-primary group"
              onClick={() => applyHeroProject(active)}
            >
              Abrir simulador 3D
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link to="/portfolio" className="btn btn-ghost">
              Ver portafolio
            </Link>
          </div>

          <dl className="animate-fade-up mt-10 grid overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[rgba(18,20,24,.55)] [animation-delay:240ms] sm:grid-cols-3">
            <div className="min-w-0 border-b border-[var(--line)] px-4 py-3.5 sm:border-b-0 sm:border-r">
              <dt className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--muted-2)]">
                Proyecto
              </dt>
              <dd key={active.id} className="animate-fade-up mt-1.5 truncate text-sm text-[var(--text)]">
                {active.name}
              </dd>
            </div>
            <div className="min-w-0 border-b border-[var(--line)] px-4 py-3.5 sm:border-b-0 sm:border-r">
              <dt className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--muted-2)]">
                Selección
              </dt>
              <dd key={active.id} className="animate-fade-up tabular mt-1.5 truncate text-sm text-[var(--text)]">
                {active.selection}
              </dd>
            </div>
            <div className="min-w-0 px-4 py-3.5">
              <dt className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--muted-2)]">
                Cliente
              </dt>
              <dd className="mt-1.5 flex items-center justify-between gap-2">
                <span key={active.id} className="animate-fade-up truncate text-sm text-[var(--text)]">
                  {active.client}
                </span>
                <AvatarStack collaborators={active.collaborators} />
              </dd>
            </div>
          </dl>
        </div>

        <figure
          className="panel animate-fade-up relative m-0 overflow-hidden rounded-[var(--radius-lg)] p-2.5 shadow-[var(--shadow-frame)] [animation-delay:180ms]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="flex items-center justify-between gap-3 px-2 pb-2.5 pt-1">
            <span className="flex items-center gap-2 font-mono-ui text-[10px] uppercase tracking-[.18em] text-[var(--muted)]">
              <span aria-hidden="true" className="status-dot status-dot-live" />
              Vista de proyecto
            </span>
            <span className="tabular font-mono-ui text-[10px] tracking-[.12em] text-[var(--muted-2)]">
              {pad(activeIndex + 1)} / {pad(heroProjects.length)}
            </span>
          </div>

          <div
            className="relative h-[320px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] transition-colors duration-700 sm:h-[400px] lg:h-[480px] xl:h-[520px]"
            style={{ backgroundColor: active.palette[0] }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(ellipse 55% 45% at 18% 8%, ${active.palette[2]}44, transparent 70%), radial-gradient(ellipse 50% 45% at 88% 92%, ${active.palette[3]}33, transparent 72%)`,
              }}
            />
            <div aria-hidden="true" className="absolute inset-0">
              <AvatarScene project={active} />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
            />

            <span className="pointer-events-none absolute left-3 top-3 max-w-[72%] truncate rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--accent-2)] backdrop-blur-md">
              Live · {active.lensTag}
            </span>

            <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-white/55">
                  Proyecto activo
                </p>
                <p key={active.id} className="editorial-serif animate-fade-up mt-1 truncate text-[1.35rem] leading-tight text-white">
                  {active.name}
                </p>
                <p key={`${active.id}-meta`} className="animate-fade-up tabular mt-0.5 truncate text-[11px] text-white/65">
                  {active.client} · {active.selection}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-white/10 bg-black/35 p-0.5 backdrop-blur-md">
                {heroProjects.map((project, index) => {
                  const isActive = index === activeIndex
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Ver ${project.name}`}
                      aria-current={isActive ? 'true' : undefined}
                      className="group grid h-8 w-8 place-items-center rounded-full transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-4 bg-[var(--accent)]'
                            : 'w-1.5 bg-white/35 group-hover:bg-white/70'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <figcaption className="flex items-center justify-between gap-4 px-2 pb-1 pt-3">
            <div className="flex items-center gap-1.5" role="group" aria-label="Paleta del proyecto">
              {active.palette.map((color) => (
                <span
                  key={color}
                  title={color}
                  className="h-4 w-4 rounded-full border border-white/10"
                  style={{ background: color }}
                />
              ))}
            </div>
            <span className="flex items-center gap-1.5 font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--accent)]" />
              {paused ? 'En pausa' : 'Rotación auto'}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
