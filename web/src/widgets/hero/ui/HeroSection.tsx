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
          <stop stopColor="#5CE1E6" stopOpacity="0.28" />
          <stop offset="1" stopColor="#5CE1E6" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Cono de proyección */}
      <path d="M52 96 L196 38 L196 118 Z" fill="url(#camCone)" stroke="#5CE1E6" strokeOpacity="0.28" strokeWidth="0.8" />

      {/* Aros de profundidad de campo */}
      <ellipse cx="150" cy="78" rx="10" ry="28" stroke="#F5B895" strokeOpacity="0.28" strokeWidth="0.8" />
      <ellipse cx="170" cy="78" rx="13" ry="36" stroke="#F5B895" strokeOpacity="0.2" strokeWidth="0.8" />
      <ellipse cx="190" cy="78" rx="16" ry="44" stroke="#F5B895" strokeOpacity="0.12" strokeWidth="0.8" />

      {/* Cuerpo de cámara (perspectiva simple) */}
      <g stroke="#D7D1CB" strokeOpacity="0.55" strokeWidth="0.9" strokeLinejoin="round" strokeLinecap="round">
        {/* cuerpo trasero */}
        <path d="M16 72 L52 60 L52 112 L16 124 Z" fill="#140F0D" fillOpacity="0.35" />
        {/* montura / caja frontal */}
        <path d="M52 68 L74 62 L74 108 L52 114 Z" fill="#140F0D" fillOpacity="0.2" />
        {/* lente */}
        <path d="M74 70 L96 66 L96 104 L74 108 Z" fill="#140F0D" fillOpacity="0.15" />
        <ellipse cx="96" cy="85" rx="5.5" ry="19" fill="#0B1215" fillOpacity="0.35" />
        <ellipse cx="96" cy="85" rx="3.2" ry="12" stroke="#5CE1E6" strokeOpacity="0.35" />
        {/* visor superior */}
        <path d="M28 72 L40 68 L48 68 L52 72 L40 76 Z" fill="#140F0D" fillOpacity="0.25" />
        {/* asa */}
        <path d="M48 60 L48 50 C48 46 54 46 58 50 L62 62" />
        {/* rueda */}
        <circle cx="34" cy="80" r="2.2" />
      </g>

      {/* Línea de eje / enfoque */}
      <path d="M101 85 L196 78" stroke="#5CE1E6" strokeOpacity="0.18" strokeWidth="0.8" strokeDasharray="3 3" />

      {/* Etiqueta */}
      <text x="14" y="152" fill="#D7D1CB" fillOpacity="0.42" fontSize="7.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" letterSpacing="2.2">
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
      <g filter="url(#softboxGlow)" stroke="#FFB469" strokeOpacity="0.75" strokeWidth="1">
        <rect x="18" y="20" width="72" height="52" rx="2" fill="#FFB469" fillOpacity="0.06" />
        {/* rejilla */}
        <path d="M30 20V72M42 20V72M54 20V72M66 20V72M78 20V72" strokeOpacity="0.35" />
        <path d="M18 32H90M18 44H90M18 56H90" strokeOpacity="0.35" />
        {/* soporte */}
        <path d="M54 72V96M42 96H66" strokeOpacity="0.6" />
        <path d="M54 96L40 112M54 96L68 112" strokeOpacity="0.45" />
      </g>
    </svg>
  )
}

export function HeroSection() {
  const applyHeroProject = useProjectStore((s) => s.applyHeroProject)
  const active = heroProjects[0]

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
              <dd className="mt-1.5 truncate text-sm text-[var(--text)]">{active.name}</dd>
            </div>
            <div className="min-w-0 border-b border-[var(--line)] px-4 py-3.5 sm:border-b-0 sm:border-r">
              <dt className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--muted-2)]">
                Selección
              </dt>
              <dd className="tabular mt-1.5 truncate text-sm text-[var(--text)]">{active.selection}</dd>
            </div>
            <div className="min-w-0 px-4 py-3.5">
              <dt className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--muted-2)]">
                Cliente
              </dt>
              <dd className="mt-1.5 flex items-center justify-between gap-2">
                <span className="truncate text-sm text-[var(--text)]">{active.client}</span>
                <AvatarStack collaborators={active.collaborators} />
              </dd>
            </div>
          </dl>
        </div>

        <figure className="panel animate-fade-up relative m-0 overflow-hidden rounded-[var(--radius-lg)] p-2.5 shadow-[var(--shadow-frame)] [animation-delay:180ms]">
          <div className="flex items-center justify-between gap-3 px-2 pb-2.5 pt-1">
            <span className="flex items-center gap-2 font-mono-ui text-[10px] uppercase tracking-[.18em] text-[var(--muted)]">
              <span aria-hidden="true" className="status-dot status-dot-live" />
              Estudio virtual
            </span>
            <span className="font-mono-ui text-[10px] tracking-[.12em] text-[var(--muted-2)]">
              Greek Female head statue
            </span>
          </div>

          <div
            className="relative isolate h-[380px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] sm:h-[440px] lg:h-[540px] xl:h-[580px]"
            style={{ backgroundColor: '#0B1215' }}
          >
            {/* Suelo con grilla en perspectiva */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[-10%] bottom-0 h-[46%]"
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
                    'linear-gradient(rgba(245,184,149,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(245,184,149,0.12) 1px, transparent 1px)',
                  backgroundSize: '56px 56px',
                  backgroundPosition: 'center top',
                  WebkitMaskImage:
                    'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 35%, transparent 100%)',
                  maskImage:
                    'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 35%, transparent 100%)',
                }}
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
              style={{
                background: 'linear-gradient(to top, #0B1215 0%, rgba(11,18,21,0.0) 100%)',
              }}
            />

            {/* Resplandor Key Light 3200K (superior izquierda) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-10 -top-10 h-72 w-72 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 35% 35%, rgba(255,180,105,0.55) 0%, rgba(245,184,149,0.28) 28%, rgba(245,184,149,0.0) 72%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-full w-[58%]"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,180,105,0.16) 0%, rgba(245,184,149,0.06) 28%, transparent 62%)',
              }}
            />

            {/* Softbox + etiqueta 3200K */}
            <div aria-hidden="true" className="pointer-events-none absolute left-4 top-4 z-10 flex items-start gap-3 sm:left-5 sm:top-5">
              <div className="h-16 w-16 opacity-90 sm:h-20 sm:w-20">
                <SoftboxDiagram />
              </div>
              <div className="pt-1">
                <p className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[#FFB469]/85">
                  3200K
                </p>
                <p className="font-mono-ui mt-1 text-[8px] uppercase tracking-[.16em] text-[#F5B895]/60">
                  Softbox Light
                </p>
                <span className="mt-2 block h-px w-10 bg-gradient-to-r from-[#FFB469]/70 to-transparent" />
              </div>
            </div>

            {/* Resplandor Rim Light 5600K (derecha) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 top-10 h-80 w-64 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 60% 40%, rgba(92,225,230,0.42) 0%, rgba(92,225,230,0.16) 34%, rgba(92,225,230,0.0) 72%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-[38%]"
              style={{
                background:
                  'linear-gradient(270deg, rgba(92,225,230,0.18) 0%, rgba(92,225,230,0.06) 30%, transparent 75%)',
              }}
            />

            {/* Etiqueta 5600K */}
            <div aria-hidden="true" className="pointer-events-none absolute right-4 top-5 z-10 text-right sm:right-5 sm:top-6">
              <p className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[#5CE1E6]/85">
                5600K
              </p>
              <p className="font-mono-ui mt-1 text-[8px] uppercase tracking-[.16em] text-[#5CE1E6]/60">
                Rim Light
              </p>
              <span className="ml-auto mt-2 block h-px w-10 bg-gradient-to-l from-[#5CE1E6]/70 to-transparent" />
            </div>

            {/* Vignette / atmosfera */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(0,0,0,0) 0%, rgba(11,18,21,0.18) 55%, rgba(11,18,21,0.72) 100%)',
              }}
            />

            {/* Visor Sketchfab centrado */}
            <div className="absolute inset-0 z-[5] flex items-center justify-center px-4 pb-10 pt-14 sm:px-10 sm:pb-12 sm:pt-16">
              <div className="relative h-full w-full max-w-[520px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-full blur-2xl"
                  style={{
                    background:
                      'radial-gradient(ellipse 60% 55% at 45% 45%, rgba(245,184,149,0.18) 0%, rgba(92,225,230,0.08) 45%, transparent 75%)',
                  }}
                />
                <iframe
                  title="Greek Female head statue"
                  src="https://sketchfab.com/models/3d1939c3d21949138dcac662787bba3b/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_controls=1&ui_stop=0"
                  className="relative h-full w-full rounded-[10px] border-0 bg-[#0B1215]"
                  style={{ border: 0 }}
                  allow="autoplay; fullscreen; xr-spatial-tracking"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Diagrama de cámara (inferior izquierda) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-2 z-10 h-28 w-40 opacity-90 sm:bottom-4 sm:left-4 sm:h-32 sm:w-48"
            >
              <CameraDiagram />
            </div>

            {/* Atribución discreta */}
            <div className="pointer-events-none absolute bottom-3 right-3 z-10 sm:bottom-4 sm:right-4">
              <p className="font-mono-ui text-[8px] uppercase tracking-[.14em] text-white/35">
                Modelo:{' '}
                <span className="text-white/55">Greek Female head statue</span>{' '}
                <span className="text-white/30">·</span>{' '}
                <span className="text-[#F5B895]/55">Ahmed Ragab</span>
                <span className="text-white/30"> / Sketchfab</span>
              </p>
            </div>
          </div>

          <figcaption className="flex items-center justify-between gap-4 px-2 pb-1 pt-3">
            <div className="flex items-center gap-2 font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
              <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: '#FFB469' }} />
              <span>Key 3200K</span>
              <span aria-hidden="true" className="mx-1 text-white/20">/</span>
              <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: '#5CE1E6' }} />
              <span>Rim 5600K</span>
            </div>
            <span className="font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
              Set de estudio · interactivo
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
