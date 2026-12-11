import { Link } from 'react-router-dom'
import { Reveal } from '@/shared/ui/Reveal'
import { HeroSection } from '@/widgets/hero/ui/HeroSection'
import { QrDownloadSection } from '@/widgets/qr-download/ui/QrDownloadSection'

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

export function HomePage() {
  return (
    <div>
      <HeroSection />

      {/* BENTO GRID ASIMÉTRICO DE MÓDULOS (sin contenido duplicado de otros paneles) */}
      <section className="container-page py-16 md:py-24" aria-labelledby="modulos-title">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="section-label">Arquitectura del estudio</p>
            <h2 id="modulos-title" className="editorial-h2 mt-4 max-w-4xl">
              Un flujo continuo,{' '}
              <span className="text-[var(--accent)]">del set virtual</span> al cliente final.
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-3 self-start rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-4 py-3 lg:self-auto">
            <span aria-hidden="true" className="status-dot status-dot-live" />
            <div>
              <p className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--text-soft)]">
                Prototipo en vivo
              </p>
              <p className="font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--muted-2)]">
                datos mock · localStorage
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {/* Módulo 01: Simulador 3D */}
          <Reveal delay={60} className="lg:col-span-7">
            <Link
              to="/simulator"
              className="panel card-interactive group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)]"
            >
              <div aria-hidden="true" className="media-strip relative h-36 border-b border-[var(--line)] md:h-44">
                <div className="flex h-full items-end justify-between p-5">
                  <span className="rounded-full border border-[var(--line-accent)] bg-[rgba(20,15,13,0.75)] px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[.2em] text-[var(--accent-2)] backdrop-blur-sm">
                    01 — Preproducción 3D
                  </span>
                  <span className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--accent-cyan)]">
                    Octabox · Reflector · Snoot
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="tabular font-mono-ui text-[10px] tracking-[.18em] text-[var(--muted-2)]">
                    MÓDULO 01
                  </span>
                  <span className="rounded-[4px] border border-[var(--line)] px-2.5 py-1 font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--accent)]">
                    3200K / 5600K
                  </span>
                </div>

                <h3 className="editorial-serif mt-4 text-3xl leading-tight md:text-4xl">
                  Simulador de iluminación 3D + plan de sesión
                </h3>
                <p className="muted mt-3 max-w-2xl text-sm leading-relaxed md:text-base">
                  Ajusta key, fill y rim en un set interactivo, define temperatura Kelvin e intensidad,
                  y organiza y ejecuta las tareas horarias del rodaje.
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                  <span className="btn btn-primary btn-sm pointer-events-none">
                    Explorar mesa de luz
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                  <span className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                    3 luces · presets · plan de set
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Módulo 02: Entrega editorial */}
          <Reveal delay={120} className="lg:col-span-5">
            <Link
              to="/portal"
              className="panel card-interactive group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)]"
            >
              <div aria-hidden="true" className="media-strip-grid relative h-36 border-b border-[var(--line)] md:h-44">
                <div className="flex h-full items-end justify-between p-5">
                  <span className="rounded-full border border-[var(--line-cyan)] bg-[rgba(20,15,13,0.75)] px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[.2em] text-[var(--accent-cyan)] backdrop-blur-sm">
                    02 — Entrega editorial
                  </span>
                  <span className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">
                    Crop · Rating
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <span className="tabular font-mono-ui text-[10px] tracking-[.18em] text-[var(--muted-2)]">
                  MÓDULO 02
                </span>
                <h3 className="editorial-serif mt-4 text-3xl leading-tight">
                  Portal de entrega y revisión visual
                </h3>
                <p className="muted mt-3 text-sm leading-relaxed">
                  Curaduría en hoja de contacto 3D, calificación de tomas, cortes de encuadre y simulación de
                  aprobación para el cliente.
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                  <span className="btn btn-gradient-border btn-sm pointer-events-none">
                    Abrir portal editorial
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                  <span className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                    6 tomas · review
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Módulo 03: Portafolio */}
          <Reveal delay={160} className="lg:col-span-6">
            <Link
              to="/portfolio"
              className="panel card-interactive group flex h-full flex-col justify-between rounded-[var(--radius-lg)] p-6 md:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="section-label">Portafolio</p>
                  <div className="flex gap-1" aria-hidden="true">
                    {['#FFB469', '#E8D8C3', '#5CE1E6'].map((color) => (
                      <span
                        key={color}
                        className="h-2.5 w-2.5 rounded-full border border-white/15"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <h3 className="editorial-serif mt-4 text-2xl leading-tight md:text-3xl">
                  Archivo de series de Lucía Marín
                </h3>
                <p className="muted mt-3 text-sm leading-relaxed">
                  Accede a las tarjetas 3D con ficha técnica de cámara, óptica, esquema 3200K/5600K y proyección
                  editorial completa.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4">
                <span className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--accent-2)]">
                  06 series · 5 categorías
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-ui text-[11px] uppercase tracking-[.14em] text-[var(--text)] transition-transform duration-200 group-hover:translate-x-1">
                  Entrar al portafolio <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Módulo 04: Laboratorio visual */}
          <Reveal delay={200} className="lg:col-span-6">
            <Link
              to="/conceptos"
              className="panel card-interactive group flex h-full flex-col justify-between rounded-[var(--radius-lg)] p-6 md:p-7"
            >
              <div>
                <p className="section-label">Laboratorio visual</p>
                <h3 className="editorial-serif mt-4 text-2xl leading-tight md:text-3xl">
                  Tres direcciones editoriales de Folio
                </h3>
                <p className="muted mt-3 text-sm leading-relaxed">
                  Explora propuestas experimentales de archivo, estudio nocturno cromático e índice tipográfico
                  en una misma vista.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4">
                <span className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--accent-cyan)]">
                  Atlas · Nocturno · Índice
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-ui text-[11px] uppercase tracking-[.14em] text-[var(--text)] transition-transform duration-200 group-hover:translate-x-1">
                  Ver conceptos <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <QrDownloadSection />
    </div>
  )
}
