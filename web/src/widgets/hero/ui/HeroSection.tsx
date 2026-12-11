import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroProjects } from '@/entities/project/model/heroProjects'
import { useProjectStore } from '@/entities/project/model/store'
import { AvatarStack } from '@/shared/ui/AvatarStack'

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

function CameraDiagram() {
  return (
    <svg
      viewBox="0 0 220 170"
      aria-hidden="true"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="camCone" x1="44" y1="92" x2="196" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5CE1E6" stopOpacity="0.32" />
          <stop offset="1" stopColor="#5CE1E6" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Cono de proyección */}
      <path d="M52 96 L196 38 L196 118 Z" fill="url(#camCone)" stroke="#5CE1E6" strokeOpacity="0.32" strokeWidth="0.8" />

      {/* Aros de profundidad de campo */}
      <ellipse cx="150" cy="78" rx="10" ry="28" stroke="#F5B895" strokeOpacity="0.32" strokeWidth="0.8" />
      <ellipse cx="170" cy="78" rx="13" ry="36" stroke="#F5B895" strokeOpacity="0.22" strokeWidth="0.8" />
      <ellipse cx="190" cy="78" rx="16" ry="44" stroke="#F5B895" strokeOpacity="0.14" strokeWidth="0.8" />

      {/* Cuerpo de cámara */}
      <g stroke="#F4EDE8" strokeOpacity="0.58" strokeWidth="0.9" strokeLinejoin="round" strokeLinecap="round">
        <path d="M16 72 L52 60 L52 112 L16 124 Z" fill="#140F0D" fillOpacity="0.45" />
        <path d="M52 68 L74 62 L74 108 L52 114 Z" fill="#140F0D" fillOpacity="0.28" />
        <path d="M74 70 L96 66 L96 104 L74 108 Z" fill="#140F0D" fillOpacity="0.2" />
        <ellipse cx="96" cy="85" rx="5.5" ry="19" fill="#0B1215" fillOpacity="0.4" />
        <ellipse cx="96" cy="85" rx="3.2" ry="12" stroke="#5CE1E6" strokeOpacity="0.45" />
        <path d="M28 72 L40 68 L48 68 L52 72 L40 76 Z" fill="#140F0D" fillOpacity="0.3" />
        <path d="M48 60 L48 50 C48 46 54 46 58 50 L62 62" />
        <circle cx="34" cy="80" r="2.2" />
      </g>

      <path d="M101 85 L196 78" stroke="#5CE1E6" strokeOpacity="0.22" strokeWidth="0.8" strokeDasharray="3 3" />

      <text
        x="14"
        y="152"
        fill="#F4EDE8"
        fillOpacity="0.48"
        fontSize="7.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        letterSpacing="2.2"
      >
        CAMERA RIG / DOF
      </text>
    </svg>
  )
}

function SoftboxDiagram() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="h-full w-full" fill="none">
      <defs>
        <filter id="softboxGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#softboxGlow)" stroke="#FFB469" strokeOpacity="0.82" strokeWidth="1">
        <rect x="18" y="20" width="72" height="52" rx="2" fill="#FFB469" fillOpacity="0.08" />
        <path d="M30 20V72M42 20V72M54 20V72M66 20V72M78 20V72" strokeOpacity="0.38" />
        <path d="M18 32H90M18 44H90M18 56H90" strokeOpacity="0.38" />
        <path d="M54 72V96M42 96H66" strokeOpacity="0.65" />
        <path d="M54 96L40 112M54 96L68 112" strokeOpacity="0.5" />
      </g>
    </svg>
  )
}

export function HeroSection() {
  const applyHeroProject = useProjectStore((s) => s.applyHeroProject)
  const [activeIndex, setActiveIndex] = useState(0)
  const active = heroProjects[activeIndex] ?? heroProjects[0]

  const sectionRef = useRef<HTMLElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const pointerPosRef = useRef({ xPct: 68, yPct: 40, nx: 0, ny: 0 })

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const relX = (event.clientX - rect.left) / rect.width
    const relY = (event.clientY - rect.top) / rect.height

    pointerPosRef.current = {
      xPct: Math.max(0, Math.min(100, relX * 100)),
      yPct: Math.max(0, Math.min(100, relY * 100)),
      nx: (relX - 0.5) * 2,
      ny: (relY - 0.5) * 2,
    }

    if (rafRef.current !== null) return
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null
      const target = sectionRef.current
      if (!target) return
      const { xPct, yPct, nx, ny } = pointerPosRef.current
      target.style.setProperty('--spot-x', `${xPct.toFixed(2)}%`)
      target.style.setProperty('--spot-y', `${yPct.toFixed(2)}%`)
      target.style.setProperty('--px', nx.toFixed(3))
      target.style.setProperty('--py', ny.toFixed(3))
    })
  }

  const handleMouseLeave = () => {
    const target = sectionRef.current
    if (!target) return
    target.style.setProperty('--spot-x', '68%')
    target.style.setProperty('--spot-y', '40%')
    target.style.setProperty('--px', '0')
    target.style.setProperty('--py', '0')
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hero-atmosphere relative flex min-h-[calc(100svh-var(--header-h))] items-center overflow-hidden border-b border-[var(--line)]"
    >
      {/* Textura de cuadrícula + Studio Spotlight interactivo */}
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="studio-spotlight pointer-events-none absolute inset-0" />

      {/* Overlay sutil de Visor Fotográfico (Viewfinder) con paralaje */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[2] sm:inset-5 lg:inset-6"
      >
        {/* Regla de tercios tenue */}
        <div className="viewfinder-parallax-deep absolute inset-0 opacity-40">
          <div className="absolute inset-y-0 left-1/3 w-px bg-[linear-gradient(180deg,transparent,rgba(244,237,232,0.09)_20%,rgba(244,237,232,0.09)_80%,transparent)]" />
          <div className="absolute inset-y-0 left-2/3 w-px bg-[linear-gradient(180deg,transparent,rgba(244,237,232,0.09)_20%,rgba(244,237,232,0.09)_80%,transparent)]" />
          <div className="absolute inset-x-0 top-1/3 h-px bg-[linear-gradient(90deg,transparent,rgba(244,237,232,0.08)_20%,rgba(244,237,232,0.08)_80%,transparent)]" />
          <div className="absolute inset-x-0 top-2/3 h-px bg-[linear-gradient(90deg,transparent,rgba(244,237,232,0.08)_20%,rgba(244,237,232,0.08)_80%,transparent)]" />
        </div>

        {/* Marcas en las esquinas e indicadores técnicos */}
        <div className="viewfinder-parallax relative h-full w-full">
          <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[rgba(245,184,149,0.45)]" />
          <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[rgba(92,225,230,0.45)]" />
          <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[rgba(244,237,232,0.28)]" />
          <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[rgba(244,237,232,0.28)]" />

          <div className="hidden items-center justify-between px-3 pt-1.5 font-mono-ui text-[9px] uppercase tracking-[.22em] text-[var(--muted-2)] md:flex">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-warm)]" />
              3200K // 5600K · RAW STUDIO
            </span>
            <span className="tabular text-[rgba(244,237,232,0.42)]">
              AF-C · f/1.8 · 1/160S · ISO 100
            </span>
          </div>
        </div>
      </div>

      {/* Contenido asimétrico monumental */}
      <div className="container-page relative z-10 grid w-full items-center gap-10 py-10 md:py-14 lg:grid-cols-[1.04fr_.96fr] lg:gap-12 xl:gap-16">
        {/* Columna izquierda: Dirección editorial y selector de sesión */}
        <div className="min-w-0">
          <div className="animate-fade-up flex flex-wrap items-center gap-3">
            <span className="section-label">Estudio editorial · preproducción &amp; entrega</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-cyan)] bg-[var(--cyan-soft)] px-2.5 py-1 font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--accent-cyan)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]" />
              Set en vivo
            </span>
          </div>

          <h1 className="editorial-display animate-fade-up mt-5 [animation-delay:60ms]">
            Planifica la luz.
            <br />
            <span className="bg-[linear-gradient(120deg,#FFB469_10%,#F5B895_52%,#5CE1E6_100%)] bg-clip-text text-transparent">
              Entrega
            </span>{' '}
            la historia.
          </h1>

          <p className="muted animate-fade-up mt-6 max-w-2xl text-base leading-relaxed [animation-delay:120ms] md:text-lg">
            Folio reúne preproducción 3D con esquemas 3200K/5600K, moodboard, curaduría editorial y
            conexión móvil en un flujo continuo del estudio al cliente.
          </p>

          <div className="animate-fade-up mt-8 flex flex-col gap-3 [animation-delay:180ms] sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to="/simulator"
              className="btn btn-primary group"
              onClick={() => applyHeroProject(active)}
            >
              Abrir simulador 3D
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link to="/portfolio" className="btn btn-gradient-border">
              Explorar portafolio
            </Link>
            <a
              href="#folio-app"
              className="inline-flex min-h-11 items-center gap-2 px-2 font-mono-ui text-[11px] uppercase tracking-[.16em] text-[var(--muted)] transition-colors hover:text-[var(--accent-cyan)]"
            >
              <span>Folio App / Shutter Quest</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          {/* Selector de producción activa en estudio */}
          <div className="animate-fade-up mt-9 [animation-delay:240ms]">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--muted-2)]">
                Sesión activa en estudio
              </span>
              <span className="tabular font-mono-ui text-[10px] tracking-[.12em] text-[var(--accent)]">
                {active.lensTag}
              </span>
            </div>

            <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Seleccionar sesión de estudio">
              {heroProjects.map((proj, idx) => {
                const isSelected = idx === activeIndex
                return (
                  <button
                    key={proj.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full border px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[.14em] transition-all duration-200 ${
                      isSelected
                        ? 'border-[var(--line-accent)] bg-[var(--accent-soft)] text-[var(--accent-2)]'
                        : 'border-[var(--line)] bg-[rgba(29,22,19,0.5)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · {proj.name}
                  </button>
                )
              })}
            </div>

            <dl className="grid overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[rgba(29,22,19,0.72)] backdrop-blur-md sm:grid-cols-3">
              <div className="min-w-0 border-b border-[var(--line)] px-4 py-3.5 sm:border-b-0 sm:border-r">
                <dt className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--muted-2)]">
                  Proyecto
                </dt>
                <dd className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium text-[var(--text)]">{active.name}</span>
                  <span className="flex shrink-0 gap-1" aria-hidden="true">
                    {active.palette.slice(1, 4).map((hex) => (
                      <span
                        key={hex}
                        className="h-2.5 w-2.5 rounded-full border border-white/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                </dd>
              </div>

              <div className="min-w-0 border-b border-[var(--line)] px-4 py-3.5 sm:border-b-0 sm:border-r">
                <dt className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--muted-2)]">
                  Selección
                </dt>
                <dd className="tabular mt-1.5 truncate text-sm text-[var(--text)]">{active.selection}</dd>
              </div>

              <div className="min-w-0 px-4 py-3.5">
                <dt className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--muted-2)]">
                  Cliente &amp; Equipo
                </dt>
                <dd className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="truncate text-sm text-[var(--text)]">{active.client}</span>
                  <AvatarStack collaborators={active.collaborators} />
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Columna derecha: Escenario Central del Busto 3D (Sketchfab Embed + Set de Estudio) */}
        <figure className="panel animate-fade-up relative m-0 overflow-hidden rounded-[var(--radius-lg)] p-2.5 shadow-[var(--shadow-frame)] [animation-delay:160ms] sm:p-3">
          <div className="flex items-center justify-between gap-3 px-2 pb-2.5 pt-1">
            <span className="flex items-center gap-2 font-mono-ui text-[10px] uppercase tracking-[.18em] text-[var(--text-soft)]">
              <span aria-hidden="true" className="status-dot status-dot-live" />
              Estudio virtual 3D
            </span>
            <span className="truncate font-mono-ui text-[10px] tracking-[.12em] text-[var(--muted)]">
              Greek Female head statue
            </span>
          </div>

          <div
            className="relative isolate h-[400px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] sm:h-[480px] lg:h-[570px] xl:h-[620px]"
            style={{ backgroundColor: '#0B1215' }}
          >
            {/* Suelo con cuadrícula en perspectiva */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[-12%] bottom-0 h-[48%]"
              style={{
                perspective: '520px',
                perspectiveOrigin: '50% 0%',
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  transform: 'rotateX(68deg)',
                  transformOrigin: 'top center',
                  backgroundImage:
                    'linear-gradient(rgba(245,184,149,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(245,184,149,0.14) 1px, transparent 1px)',
                  backgroundSize: '56px 56px',
                  backgroundPosition: 'center top',
                  WebkitMaskImage:
                    'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.38) 38%, transparent 100%)',
                  maskImage:
                    'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.38) 38%, transparent 100%)',
                }}
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
              style={{
                background: 'linear-gradient(to top, #140F0D 0%, rgba(11,18,21,0) 100%)',
              }}
            />

            {/* Halo cálido superior izquierdo (3200K Softbox Light) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-12 -top-12 h-80 w-80 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 35% 35%, rgba(255,180,105,0.58) 0%, rgba(245,184,149,0.28) 30%, rgba(245,184,149,0) 74%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-full w-[60%]"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,180,105,0.18) 0%, rgba(245,184,149,0.06) 30%, transparent 64%)',
              }}
            />

            {/* Softbox + etiqueta 3200K */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 z-10 flex items-start gap-3 sm:left-5 sm:top-5"
            >
              <div className="h-16 w-16 opacity-90 sm:h-20 sm:w-20">
                <SoftboxDiagram />
              </div>
              <div className="pt-1">
                <p className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[#FFB469]/90">
                  3200K
                </p>
                <p className="mt-1 font-mono-ui text-[8px] uppercase tracking-[.16em] text-[#F5B895]/70">
                  Softbox Light
                </p>
                <span className="mt-2 block h-px w-11 bg-gradient-to-r from-[#FFB469]/75 to-transparent" />
              </div>
            </div>

            {/* Luz de recorte cian derecha (5600K Rim Light) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 top-8 h-80 w-72 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 60% 40%, rgba(92,225,230,0.46) 0%, rgba(92,225,230,0.18) 36%, rgba(92,225,230,0) 74%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-[40%]"
              style={{
                background:
                  'linear-gradient(270deg, rgba(92,225,230,0.2) 0%, rgba(92,225,230,0.06) 32%, transparent 76%)',
              }}
            />

            {/* Etiqueta 5600K */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-5 z-10 text-right sm:right-5 sm:top-6"
            >
              <p className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[#5CE1E6]/90">
                5600K
              </p>
              <p className="mt-1 font-mono-ui text-[8px] uppercase tracking-[.16em] text-[#5CE1E6]/65">
                Rim Light
              </p>
              <span className="ml-auto mt-2 block h-px w-11 bg-gradient-to-l from-[#5CE1E6]/75 to-transparent" />
            </div>

            {/* Viñeta / fusión con fondo oscuro */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 72% 64% at 50% 45%, rgba(0,0,0,0) 0%, rgba(11,18,21,0.22) 55%, rgba(20,15,13,0.78) 100%)',
              }}
            />

            {/* Visor Sketchfab interactivo centrado a gran tamaño */}
            <div className="absolute inset-0 z-[5] flex items-center justify-center px-3 pb-11 pt-14 sm:px-8 sm:pb-12 sm:pt-16">
              <div className="relative h-full w-full max-w-[580px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-full blur-2xl"
                  style={{
                    background:
                      'radial-gradient(ellipse 62% 58% at 45% 45%, rgba(245,184,149,0.2) 0%, rgba(92,225,230,0.1) 48%, transparent 76%)',
                  }}
                />
                <iframe
                  title="Greek Female head statue"
                  src="https://sketchfab.com/models/3d1939c3d21949138dcac662787bba3b/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_controls=1&ui_stop=0"
                  className="relative h-full w-full rounded-[12px] border-0 bg-[#0B1215]"
                  style={{ border: 0 }}
                  allow="autoplay; fullscreen; xr-spatial-tracking"
                  allowFullScreen
                  loading="eager"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Diagrama de cámara SVG con cono de proyección (inferior izquierda) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-2 z-10 h-28 w-40 opacity-90 sm:bottom-4 sm:left-4 sm:h-32 sm:w-48"
            >
              <CameraDiagram />
            </div>

            {/* Atribución discreta al autor */}
            <div className="pointer-events-none absolute bottom-3 right-3 z-10 sm:bottom-4 sm:right-4">
              <p className="font-mono-ui text-[8px] uppercase tracking-[.14em] text-[#F4EDE8]/45">
                Modelo:{' '}
                <span className="text-[#F4EDE8]/70">Greek Female head statue</span>{' '}
                <span className="text-[#F4EDE8]/30">·</span>{' '}
                <span className="text-[#F5B895]/70">Ahmed Ragab</span>
                <span className="text-[#F4EDE8]/35"> / Sketchfab</span>
              </p>
            </div>
          </div>

          <figcaption className="flex flex-wrap items-center justify-between gap-4 px-2 pb-1 pt-3">
            <div className="flex items-center gap-2 font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted)]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: '#FFB469' }}
              />
              <span>Key 3200K</span>
              <span aria-hidden="true" className="mx-1 text-[var(--line-strong)]">
                /
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: '#5CE1E6' }}
              />
              <span>Rim 5600K</span>
            </div>
            <span className="font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
              Arrastra para rotar el busto · Rueda para zoom
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
