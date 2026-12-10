import { Link } from 'react-router-dom'
import { QrDownloadSection } from '@/widgets/qr-download/ui/QrDownloadSection'
import { HeroSection } from '@/widgets/hero/ui/HeroSection'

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

const modules = [
  {
    to: '/simulator',
    index: '01',
    tag: 'Preproducción',
    title: 'Simulador de iluminación 3D + moodboard',
    description:
      'Ajusta key, fill y rim en un set virtual, define temperatura e intensidad, y ordena referencias, paleta y tiempos de sesión.',
    meta: '3 luces · presets · plan de set',
    cta: 'Explorar set',
    media: 'media-strip',
  },
  {
    to: '/portal',
    index: '02',
    tag: 'Entrega',
    title: 'Portal de entrega y revisión visual',
    description:
      'Arma colecciones, califica fotos, prueba cortes de encuadre y genera una vista de revisión simulada para el cliente.',
    meta: '6 fotos · rating · crop',
    cta: 'Abrir portal',
    media: 'media-strip-grid',
  },
] as const

const featureRows = [
  {
    to: '/portfolio',
    label: 'Portafolio',
    title: 'Trabajos seleccionados de Lucía Marín',
    description:
      'Editoriales, campañas y series personales en un carrusel con ficha de proyecto, paleta y créditos. La presentación del estudio, en una sola página.',
    meta: '06 proyectos · 4 categorías',
    cta: 'Entrar al portafolio',
    swatches: ['#f59e0b', '#e8d8c3', '#8a5a44'],
  },
  {
    to: '/conceptos',
    label: 'Laboratorio visual',
    title: 'Tres direcciones para contar Folio',
    description:
      'Explora conceptos editoriales, cromáticos y brutalistas. Frontend solamente, sin servicios ni animaciones pesadas.',
    meta: '03 direcciones · frontend',
    cta: 'Ver conceptos',
    swatches: ['#f59e0b', '#f4f5f7', '#4d7cff'],
  },
] as const

export function HomePage() {
  return (
    <div>
      <HeroSection />

      <section className="container-page py-16 md:py-24" aria-labelledby="modulos-title">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <p className="section-label">Módulos integrados</p>
            <h2
              id="modulos-title"
              className="editorial-serif mt-4 max-w-2xl text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.03]"
            >
              Un flujo completo, del set al cliente.
            </h2>
            <p className="muted mt-4 max-w-2xl text-sm leading-relaxed md:text-base">
              Preproducción, revisión y entrega conviven en el mismo espacio. Todo funciona en el navegador,
              con estado local y sin fricción entre módulos.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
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
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {modules.map((module) => (
            <Link
              key={module.to}
              to={module.to}
              className="panel card-interactive group flex flex-col overflow-hidden rounded-[var(--radius-lg)]"
            >
              <div aria-hidden="true" className={`relative h-28 border-b border-[var(--line)] md:h-32 ${module.media}`}>
                <span className="absolute left-4 top-4 font-mono-ui text-[9px] uppercase tracking-[.2em] text-[var(--muted-2)]">
                  {module.index} — {module.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 md:p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="tabular font-mono-ui text-[10px] tracking-[.18em] text-[var(--muted-2)]">
                    MÓDULO {module.index}
                  </span>
                  <span className="rounded-[4px] border border-[var(--line)] px-2 py-1 font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--muted)]">
                    {module.tag}
                  </span>
                </div>

                <h3 className="editorial-serif mt-3 text-2xl leading-tight md:text-[1.7rem]">{module.title}</h3>
                <p className="muted mt-3 text-sm leading-relaxed">{module.description}</p>
                <p className="mt-4 font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                  {module.meta}
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                  <span className="text-sm font-medium text-[var(--accent-2)]">{module.cta}</span>
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[var(--line-accent)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)]">
          {featureRows.map((row, index) => (
            <Link
              key={row.to}
              to={row.to}
              className={`group grid gap-5 p-5 transition-colors duration-200 hover:bg-[var(--panel-2)] focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-[var(--accent)] md:grid-cols-[1fr_auto] md:items-center md:gap-8 md:p-7 ${
                index > 0 ? 'border-t border-[var(--line)]' : ''
              }`}
            >
              <div>
                <p className="section-label">{row.label}</p>
                <h3 className="editorial-serif mt-3 text-2xl leading-tight md:text-[1.8rem]">{row.title}</h3>
                <p className="muted mt-2 max-w-2xl text-sm leading-relaxed">{row.description}</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex gap-1" aria-hidden="true">
                    {row.swatches.map((color) => (
                      <span
                        key={color}
                        className="h-3 w-3 rounded-full border border-white/10"
                        style={{ background: color }}
                      />
                    ))}
                  </div>
                  <span className="font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                    {row.meta}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 md:flex-col md:items-end md:gap-3">
                <span className="chip pointer-events-none hidden md:inline-flex">{row.cta}</span>
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[var(--line-accent)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <QrDownloadSection />
    </div>
  )
}
