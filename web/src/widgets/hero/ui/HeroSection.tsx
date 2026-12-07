import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroProjects } from '@/entities/project/model/heroProjects'
import { useProjectStore } from '@/entities/project/model/store'
import { AvatarStack } from '@/shared/ui/AvatarStack'
import { AvatarScene } from './AvatarScene'

const AUTO_ADVANCE_MS = 6500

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
    <section className="grid-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,155,109,.18),transparent_55%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1.1fr_.9fr] md:px-8 md:py-28">
        <div>
          <p className="section-label">E-work integral para fotógrafos</p>
          <h1 className="editorial-serif mt-4 max-w-3xl text-5xl leading-[0.95] md:text-7xl">
            Planifica la luz. <span className="accent">Entrega</span> la historia.
          </h1>
          <p className="muted mt-6 max-w-2xl text-lg leading-relaxed">
            Folio unifica preproducción 3D, moodboard, revisión editorial y conexión móvil en un solo espacio de trabajo visual, listo para llevar del estudio a la entrega.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/simulator" className="btn btn-primary" onClick={() => applyHeroProject(active)}>
              Abrir simulador 3D
            </Link>
            <Link to="/portfolio" className="btn">Ver portafolio</Link>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
            <div className="panel rounded-2xl p-4">
              <div className="section-label">Proyecto</div>
              <div key={active.id} className="animate-fade-up mt-2 text-sm md:text-base">{active.name}</div>
            </div>
            <div className="panel rounded-2xl p-4">
              <div className="section-label">Selección</div>
              <div key={active.id} className="animate-fade-up mt-2 text-sm md:text-base">{active.selection}</div>
            </div>
            <div className="panel rounded-2xl p-4">
              <div className="section-label">Cliente</div>
              <div key={active.id} className="animate-fade-up mt-2 text-sm md:text-base">{active.client}</div>
              <AvatarStack collaborators={active.collaborators} className="mt-3" />
            </div>
          </div>
        </div>

        <div
          className="panel rounded-[2rem] p-4 md:p-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div
            className="relative h-[420px] overflow-hidden rounded-[1.5rem] border border-[var(--line)] transition-colors duration-700"
            style={{ backgroundColor: active.palette[0] }}
          >
            <div className="pointer-events-none absolute -left-24 top-6 h-64 w-64 rounded-full opacity-40 blur-3xl transition-colors duration-700" style={{ backgroundColor: active.palette[2] }} />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full opacity-30 blur-3xl transition-colors duration-700" style={{ backgroundColor: active.palette[3] }} />

            <div className="absolute inset-0">
              <AvatarScene project={active} />
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />

            <div className="pointer-events-none absolute left-4 top-4 max-w-[72%] truncate rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[10px] uppercase tracking-[.22em] text-[var(--accent-2)] backdrop-blur-md">
              Live · {active.lensTag}
            </div>

            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              {heroProjects.map((project, index) => {
                const isActive = index === activeIndex
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Ver ${project.name}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${isActive ? 'scale-125 border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_12px_rgba(200,155,109,.8)]' : 'border-white/40 bg-white/10 hover:border-[var(--accent)] hover:bg-[var(--accent)]/40'}`}
                  />
                )
              })}
            </div>
          </div>

          <div className="mt-4 flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="section-label">Vista de proyecto</p>
              <p key={active.id} className="editorial-serif animate-fade-up mt-1 truncate text-2xl">{active.name}</p>
              <p key={`${active.id}-tag`} className="muted animate-fade-up mt-1 text-[11px] uppercase tracking-[.2em]">{active.lensTag}</p>
            </div>
            <div className="flex shrink-0 gap-1 pb-1">
              {active.palette.map((color) => (
                <span key={color} className="h-6 w-6 rounded-full border border-white/10" style={{ background: color }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
