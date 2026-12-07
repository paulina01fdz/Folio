import { Link } from 'react-router-dom'
import { portfolioProfile, portfolioWorks } from '@/entities/portfolio/model/data'

export default function ConceptIndex() {
  const projectCount = String(portfolioWorks.length).padStart(2, '0')

  return (
    <section
      aria-labelledby="concept-title"
      className="overflow-hidden bg-[#f1f0e7] text-[#171814]"
    >
      <header className="border-b-2 border-[#171814]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-3 px-5 py-4 text-[10px] font-bold uppercase tracking-[.18em] sm:grid-cols-3 md:px-8">
          <span>Folio / Archivo visual</span>
          <span className="hidden text-center sm:block">Madrid · Europa</span>
          <Link
            to="/portfolio"
            className="justify-self-end underline decoration-[#d9ff00] decoration-4 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171814]"
          >
            Volver al portafolio ↗
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] border-b-2 border-[#171814]">
        <div className="grid md:grid-cols-[1.4fr_.6fr]">
          <div className="border-b-2 border-[#171814] p-5 md:border-b-0 md:border-r-2 md:p-8">
            <div className="mb-5 flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[.2em]">
              <span>Índice independiente</span>
              <span className="bg-[#d9ff00] px-2 py-1">Vol. 01 / 2026</span>
            </div>
            <h1
              id="concept-title"
              className="text-[clamp(5rem,16.3vw,14.75rem)] font-black uppercase leading-[.72] tracking-[-.105em]"
            >
              Luz
              <br />
              en
              <br />
              foco<span className="text-[#ff5a24]">.</span>
            </h1>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-5 border-t-2 border-[#171814] pt-4">
              <p className="max-w-md text-sm font-medium leading-relaxed md:text-base">
                Un archivo de imágenes, decisiones y luz construida. Cada proyecto, una ficha. Cada
                ficha, una historia.
              </p>
              <a
                href="#catalogo"
                className="shrink-0 bg-[#171814] px-4 py-3 text-xs font-bold uppercase tracking-[.12em] text-[#f1f0e7] transition-colors hover:bg-[#ff5a24] hover:text-[#171814] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171814]"
              >
                Abrir índice ↓
              </a>
            </div>
          </div>

          <aside className="grid content-between bg-[#d9ff00] p-5 md:p-8" aria-label="Perfil de la fotógrafa">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.2em]">La mirada detrás del archivo</p>
              <h2 className="mt-7 max-w-[10ch] text-5xl font-black uppercase leading-[.86] tracking-[-.07em] sm:text-6xl md:text-7xl">
                {portfolioProfile.name}
              </h2>
              <p className="mt-4 max-w-xs border-t-2 border-[#171814] pt-3 text-xs font-bold uppercase leading-relaxed tracking-[.12em]">
                {portfolioProfile.role}
                <br />
                {portfolioProfile.location}
              </p>
              <blockquote className="mt-8 border-l-[5px] border-[#ff5a24] pl-4 text-base font-semibold leading-snug md:text-lg">
                “{portfolioProfile.quote}”
              </blockquote>
            </div>
            <dl className="mt-10 grid grid-cols-3 border-t-2 border-[#171814] pt-3">
              {portfolioProfile.stats.map((stat) => (
                <div key={stat.label} className="pr-2">
                  <dt className="text-2xl font-black leading-none tracking-tight md:text-3xl">{stat.value}</dt>
                  <dd className="mt-2 text-[9px] font-bold uppercase leading-tight tracking-[.12em] md:text-[10px]">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>

      <section id="catalogo" aria-labelledby="catalog-title" className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b-2 border-[#171814] px-5 py-6 md:px-8 md:py-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em]">Selección / 2024—26</p>
            <h2 id="catalog-title" className="mt-2 text-4xl font-black uppercase leading-none tracking-[-.07em] md:text-6xl">
              Catálogo de luz
            </h2>
          </div>
          <p className="bg-[#ff5a24] px-3 py-2 text-sm font-black uppercase tracking-[.12em]">
            {projectCount} proyectos
          </p>
        </div>

        <div className="grid md:grid-cols-12">
          {portfolioWorks.map((work, index) => {
            const wide = index % 3 !== 1

            return (
              <article
                key={work.id}
                className={`group border-b-2 border-[#171814] p-4 sm:p-5 md:p-6 ${
                  wide ? 'md:col-span-7' : 'md:col-span-5'
                } ${index % 2 === 0 ? 'md:border-r-2' : ''}`}
              >
                <div className="relative overflow-hidden border-2 border-[#171814] bg-[#deddd3]">
                  <img
                    src={work.cover}
                    alt={work.alt}
                    loading="lazy"
                    width="1800"
                    height="1200"
                    className={`aspect-[4/3] w-full object-cover transition-[filter] duration-300 group-hover:contrast-110 ${
                      index % 3 === 0 ? 'md:aspect-[16/9]' : ''
                    }`}
                  />
                  <span className="absolute left-3 top-3 bg-[#d9ff00] px-2 py-1 text-[10px] font-black uppercase tracking-[.12em]">
                    F — {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute bottom-3 right-3 h-5 w-5 border-2 border-[#171814] bg-[#ff5a24]" aria-hidden="true" />
                </div>

                <div className="mt-4 grid grid-cols-[1fr_auto] items-start gap-3 border-t-2 border-[#171814] pt-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[.18em]">
                      {work.category} <span aria-hidden="true">/</span> {work.client}
                    </p>
                    <h3 className="mt-1 text-2xl font-black uppercase leading-[.95] tracking-[-.055em] sm:text-3xl">
                      {work.title}
                    </h3>
                  </div>
                  <p className="text-right text-sm font-black tabular-nums">{work.year}</p>
                </div>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed">{work.description}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#171814]/30 pt-3">
                  <p className="text-[10px] font-bold uppercase tracking-[.14em]">{work.location}</p>
                  <ul className="flex gap-1" aria-label={`Paleta de ${work.title}`}>
                    {work.palette.slice(0, 4).map((color) => (
                      <li
                        key={color}
                        className="h-4 w-4 border border-[#171814]/40"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] border-b-2 border-[#171814] md:grid-cols-[1fr_auto]">
        <div className="p-5 md:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[.2em]">El siguiente capítulo</p>
          <h2 className="mt-3 max-w-3xl text-4xl font-black uppercase leading-[.88] tracking-[-.07em] sm:text-6xl">
            Hagamos sitio para otra historia.
          </h2>
          <a
            href={`mailto:${portfolioProfile.email}`}
            className="mt-6 inline-flex bg-[#ff5a24] px-5 py-3 text-sm font-black uppercase tracking-[.08em] transition-colors hover:bg-[#d9ff00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171814]"
          >
            {portfolioProfile.email} ↗
          </a>
        </div>
        <nav aria-label="Explorar Folio" className="grid grid-cols-2 border-t-2 border-[#171814] md:grid-cols-1 md:border-l-2 md:border-t-0">
          <Link
            to="/simulator"
            className="border-r-2 border-[#171814] px-5 py-5 text-xs font-bold uppercase tracking-[.12em] hover:bg-[#d9ff00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#171814] md:border-b-2 md:border-r-0"
          >
            Preproducir / →
          </Link>
          <Link
            to="/portal"
            className="px-5 py-5 text-xs font-bold uppercase tracking-[.12em] hover:bg-[#d9ff00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#171814]"
          >
            Revisar / →
          </Link>
        </nav>
      </section>

      <footer className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-3 px-5 py-4 text-[10px] font-bold uppercase tracking-[.16em] md:px-8">
        <span>Folio · índice visual</span>
        <span>{portfolioProfile.availability}</span>
      </footer>
    </section>
  )
}
