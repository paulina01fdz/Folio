import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  portfolioCategories,
  portfolioProfile,
  portfolioWorks,
  type PortfolioWork,
} from '@/entities/portfolio/model/data'
import { heroProjects } from '@/entities/project/model/heroProjects'
import { useProjectStore } from '@/entities/project/model/store'
import { PortfolioCarousel } from '@/features/portfolio-carousel/ui/PortfolioCarousel'
import { PortfolioIntro } from '@/widgets/portfolio-intro/ui/PortfolioIntro'

export function PortfolioPage() {
  const [filter, setFilter] = useState<string>('Todos')
  const [selectedWork, setSelectedWork] = useState<PortfolioWork | null>(null)
  const applyHeroProject = useProjectStore((state) => state.applyHeroProject)
  const navigate = useNavigate()

  const filteredWorks = useMemo(
    () => (filter === 'Todos' ? portfolioWorks : portfolioWorks.filter((work) => work.category === filter)),
    [filter],
  )

  useEffect(() => {
    if (!selectedWork) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedWork(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [selectedWork])

  const openInPortal = (work: PortfolioWork) => {
    const heroProject = heroProjects.find((project) => project.id === work.heroId)
    if (heroProject) applyHeroProject(heroProject)
    setSelectedWork(null)
    navigate('/portal')
  }

  return (
    <div>
      <PortfolioIntro />

      <section id="trabajos" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label">Trabajos seleccionados</p>
            <h2 className="editorial-serif mt-3 text-4xl leading-tight md:text-5xl">
              Historias que empiezan por la luz.
            </h2>
            <p className="muted mt-3 max-w-2xl text-sm leading-relaxed md:text-base">
              Una selección de editoriales, campañas y proyectos personales. Cada serie conserva su propia
              paleta, su esquema de luz y el equipo que la hizo posible.
            </p>
          </div>
          <p className="text-xs uppercase tracking-[.2em] text-[var(--muted)]">
            {String(filteredWorks.length).padStart(2, '0')} proyectos
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar trabajos por categoría">
          {portfolioCategories.map((category) => {
            const isActive = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[.14em] transition ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border-[var(--line)] text-[var(--muted)] hover:border-[rgba(245,158,11,.55)] hover:text-[var(--text)]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="mt-6">
          <PortfolioCarousel
            key={filter}
            works={filteredWorks}
            onOpenWork={setSelectedWork}
          />
        </div>
      </section>

      <section id="sobre-mi" className="border-y border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[.8fr_1.2fr] md:px-8 md:py-20">
          <div>
            <p className="section-label">Sobre mí</p>
            <h2 className="editorial-serif mt-3 text-4xl leading-tight md:text-5xl">
              Una mirada que se construye antes del disparo.
            </h2>
            <blockquote className="mt-8 border-l border-[rgba(245,158,11,.5)] pl-5 text-lg leading-relaxed text-[var(--accent-2)]">
              “{portfolioProfile.quote}”
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-2">
              {portfolioProfile.clients.map((client) => (
                <span
                  key={client}
                  className="rounded-full border border-[var(--line)] px-3 py-1.5 text-[10px] uppercase tracking-[.16em] text-[var(--muted)]"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="muted text-base leading-relaxed md:text-lg">{portfolioProfile.longBio}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {portfolioProfile.services.map((service, index) => (
                <div key={service.title} className="panel rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="editorial-serif text-xl">{service.title}</h3>
                    <span className="text-[10px] uppercase tracking-[.18em] text-[var(--accent)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="muted mt-2 text-sm leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="relative overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[linear-gradient(135deg,rgba(245,158,11,.18),rgba(10,11,13,.2)_55%),var(--panel)] p-7 md:p-12">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[var(--accent)] opacity-15 blur-3xl" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="section-label">Siguiente paso</p>
              <h2 className="editorial-serif mt-3 max-w-2xl text-4xl leading-tight md:text-5xl">
                ¿Tienes una historia que necesita luz?
              </h2>
              <p className="muted mt-4 max-w-xl text-base leading-relaxed">
                Cuéntame la idea, las fechas y el lugar. Te respondo con una propuesta de dirección
                de fotografía, referencias y un primer esquema de iluminación.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`mailto:${portfolioProfile.email}`} className="btn btn-primary">
                  Escribir a {portfolioProfile.email}
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  {portfolioProfile.instagram}
                </a>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-2 text-sm">
              <Link to="/simulator" className="accent inline-flex min-h-6 items-center">
                Probar el simulador 3D →
              </Link>
              <Link to="/portal" className="accent inline-flex min-h-6 items-center">
                Explorar el portal editorial →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {selectedWork && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Ficha de ${selectedWork.title}`}
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl border border-[var(--line)] bg-[var(--bg-soft)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedWork.cover}
                alt={selectedWork.alt}
                className="h-60 w-full object-cover md:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-soft)] via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Cerrar ficha"
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/40 text-lg text-white backdrop-blur-md transition hover:bg-black/60"
              >
                ×
              </button>
            </div>

            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[.2em] text-[var(--accent)]">
                <span>{selectedWork.category}</span>
                <span className="text-[var(--line)]">·</span>
                <span>{selectedWork.year}</span>
                <span className="text-[var(--line)]">·</span>
                <span>{selectedWork.location}</span>
              </div>
              <h3 className="editorial-serif mt-3 text-4xl">{selectedWork.title}</h3>
              <p className="muted mt-2 text-sm">{selectedWork.client}</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text)] md:text-base">
                {selectedWork.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedWork.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--line)] px-3 py-1 text-[10px] uppercase tracking-[.16em] text-[var(--muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="section-label text-[10px]">Paleta</span>
                <div className="flex gap-1.5">
                  {selectedWork.palette.map((color) => (
                    <span
                      key={color}
                      className="h-6 w-6 rounded-full border border-white/10"
                      style={{ background: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <p className="mt-6 border-t border-[var(--line)] pt-4 text-xs leading-relaxed text-[var(--muted)]">
                {selectedWork.credits}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {selectedWork.heroId && (
                  <button
                    type="button"
                    onClick={() => openInPortal(selectedWork)}
                    className="btn btn-primary"
                  >
                    Abrir caso en el portal →
                  </button>
                )}
                <button type="button" onClick={() => setSelectedWork(null)} className="btn">
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
