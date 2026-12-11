import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  portfolioCategories,
  portfolioProfile,
  portfolioWorks,
  type PortfolioWork,
} from '@/entities/portfolio/model/data'
import { heroProjects } from '@/entities/project/model/heroProjects'
import { useProjectStore } from '@/entities/project/model/store'
import { PortfolioCarousel } from '@/features/portfolio-carousel/ui/PortfolioCarousel'
import { PhotoFlipCard } from '@/shared/ui/PhotoFlipCard'
import { Reveal } from '@/shared/ui/Reveal'
import { PortfolioIntro } from '@/widgets/portfolio-intro/ui/PortfolioIntro'

export function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filter, setFilter] = useState<string>('Todos')
  const applyHeroProject = useProjectStore((state) => state.applyHeroProject)
  const navigate = useNavigate()

  const workId = searchParams.get('work')
  const selectedWork = useMemo(
    () => (workId ? portfolioWorks.find((w) => w.id === workId) ?? null : null),
    [workId],
  )

  const filteredWorks = useMemo(
    () => (filter === 'Todos' ? portfolioWorks : portfolioWorks.filter((work) => work.category === filter)),
    [filter],
  )

  const openModal = (work: PortfolioWork) => {
    const next = new URLSearchParams(searchParams)
    next.set('work', work.id)
    setSearchParams(next)
  }

  const closeModal = () => {
    if (!searchParams.has('work')) return
    const next = new URLSearchParams(searchParams)
    next.delete('work')
    setSearchParams(next, { replace: true })
  }

  useEffect(() => {
    if (!selectedWork) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchParams(
          (prev) => {
            const next = new URLSearchParams(prev)
            next.delete('work')
            return next
          },
          { replace: true },
        )
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [selectedWork, setSearchParams])

  const openInPortal = (work: PortfolioWork) => {
    const heroProject = heroProjects.find((project) => project.id === work.heroId)
    if (heroProject) applyHeroProject(heroProject)
    closeModal()
    navigate('/portal')
  }

  return (
    <div>
      <PortfolioIntro />

      <section id="trabajos" className="container-page py-16 md:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label">Trabajos seleccionados</p>
            <h2 className="editorial-h2 mt-3">
              Historias que empiezan por la luz.
            </h2>
            <p className="muted mt-3 max-w-2xl text-sm leading-relaxed md:text-base">
              Explora las series en el visor editorial o gira cada tarjeta 3D para consultar la ficha
              técnica de revelado, óptica y esquema de iluminación.
            </p>
          </div>
          <p className="font-mono-ui text-xs uppercase tracking-[.2em] text-[var(--accent)]">
            {String(filteredWorks.length).padStart(2, '0')} proyectos
          </p>
        </Reveal>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar trabajos por categoría">
          {portfolioCategories.map((category) => {
            const isActive = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 font-mono-ui text-xs uppercase tracking-[.14em] transition ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                    : 'border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-accent)] hover:text-[var(--text)]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Matriz Bento de Photo Flip Cards 3D */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredWorks.map((work) => (
            <PhotoFlipCard
              key={work.id}
              work={work}
              onOpenWork={openModal}
              actionLabel="Abrir ficha completa"
              className="h-[420px] sm:h-[460px]"
            />
          ))}
        </div>

        {/* Carrusel editorial de gran formato */}
        <Reveal delay={100} className="mt-14">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="section-label">Proyección a pantalla ancha</p>
            <span className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted-2)]">
              Desliza o usa flechas ← →
            </span>
          </div>
          <PortfolioCarousel
            key={filter}
            works={filteredWorks}
            onOpenWork={openModal}
          />
        </Reveal>
      </section>

      <section id="sobre-mi" className="border-y border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="container-page grid gap-10 py-16 md:grid-cols-[.85fr_1.15fr] md:py-24">
          <Reveal>
            <p className="section-label">Sobre mí</p>
            <h2 className="editorial-h2 mt-3">
              Una mirada que se construye antes del disparo.
            </h2>
            <blockquote className="mt-8 border-l-2 border-[var(--accent)] pl-5 text-lg leading-relaxed text-[var(--accent-2)]">
              “{portfolioProfile.quote}”
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-2">
              {portfolioProfile.clients.map((client) => (
                <span
                  key={client}
                  className="rounded-full border border-[var(--line)] px-3 py-1.5 font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted)]"
                >
                  {client}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="muted text-base leading-relaxed md:text-lg">{portfolioProfile.longBio}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {portfolioProfile.services.map((service, index) => (
                <div key={service.title} className="panel card-interactive rounded-[var(--radius-md)] p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="editorial-serif text-2xl">{service.title}</h3>
                    <span className="font-mono-ui text-[10px] uppercase tracking-[.18em] text-[var(--accent)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="muted mt-2 text-sm leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[linear-gradient(135deg,rgba(245,184,149,0.16),rgba(92,225,230,0.08)_55%,rgba(20,15,13,0.4)),var(--panel)] p-7 md:p-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[var(--accent-warm)] opacity-15 blur-3xl" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="section-label">Siguiente paso</p>
              <h2 className="editorial-h2 mt-3 max-w-2xl">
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
                  className="btn btn-gradient-border"
                >
                  {portfolioProfile.instagram}
                </a>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 text-sm">
              <Link to="/simulator" className="accent inline-flex min-h-6 items-center hover:underline">
                Probar el simulador 3D →
              </Link>
              <Link to="/portal" className="accent-cyan inline-flex min-h-6 items-center hover:underline">
                Explorar el portal editorial →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {selectedWork && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-[#0B0807]/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Ficha de ${selectedWork.title}`}
          onClick={closeModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl border border-[var(--line-strong)] bg-[var(--bg-soft)] shadow-[var(--shadow-float)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedWork.cover}
                alt={selectedWork.alt}
                className="h-64 w-full object-cover md:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-soft)] via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[.18em] text-[#F4EDE8] backdrop-blur-md">
                {selectedWork.shotCode}
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Cerrar ficha"
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/50 text-lg text-white backdrop-blur-md transition hover:border-[var(--accent)] hover:bg-black/75"
              >
                ×
              </button>
            </div>

            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-ui text-[10px] uppercase tracking-[.2em] text-[var(--accent)]">
                <span>{selectedWork.category}</span>
                <span className="text-[var(--line-strong)]">·</span>
                <span>{selectedWork.year}</span>
                <span className="text-[var(--line-strong)]">·</span>
                <span>{selectedWork.location}</span>
              </div>
              <h3 className="editorial-serif mt-3 text-4xl">{selectedWork.title}</h3>
              <p className="muted mt-1 text-sm">{selectedWork.client}</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-soft)] md:text-base">
                {selectedWork.description}
              </p>

              {/* Parámetros técnicos de revelado */}
              <dl className="mt-5 grid grid-cols-2 gap-3 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-4 sm:grid-cols-4">
                <div>
                  <dt className="font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                    Cámara
                  </dt>
                  <dd className="mt-1 font-mono-ui text-xs text-[var(--text)]">{selectedWork.camera}</dd>
                </div>
                <div>
                  <dt className="font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                    Óptica
                  </dt>
                  <dd className="mt-1 font-mono-ui text-xs text-[var(--text)]">{selectedWork.lens}</dd>
                </div>
                <div>
                  <dt className="font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                    Exposición
                  </dt>
                  <dd className="mt-1 font-mono-ui text-xs text-[var(--accent-2)]">{selectedWork.aperture}</dd>
                </div>
                <div>
                  <dt className="font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                    Iluminación
                  </dt>
                  <dd className="mt-1 font-mono-ui text-xs text-[var(--accent-cyan)]">
                    {selectedWork.lightingScheme}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedWork.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--line)] px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted)]"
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
                      className="h-6 w-6 rounded-full border border-white/15"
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
                <button type="button" onClick={closeModal} className="btn">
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
