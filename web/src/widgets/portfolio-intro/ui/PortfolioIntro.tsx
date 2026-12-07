import { portfolioProfile } from '@/entities/portfolio/model/data'

export function PortfolioIntro() {
  const profile = portfolioProfile

  return (
    <section className="grid-bg relative overflow-hidden border-b border-[var(--line)]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(200,155,109,.2),transparent_58%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.05fr_.95fr] md:items-center md:px-8 md:py-24">
        <div>
          <p className="section-label">Portafolio · {profile.role}</p>
          <h1 className="editorial-serif mt-4 max-w-3xl text-5xl leading-[0.94] md:text-7xl">
            Luz que <span className="accent">se queda</span>.
          </h1>
          <p className="muted mt-6 max-w-2xl text-lg leading-relaxed">{profile.bio}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#trabajos" className="btn btn-primary">
              Ver trabajos seleccionados
            </a>
            <a href={`mailto:${profile.email}`} className="btn">
              Hablemos de tu proyecto
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="panel rounded-2xl p-4">
                <div className="editorial-serif text-3xl text-[var(--accent-2)]">{stat.value}</div>
                <div className="section-label mt-1 text-[10px]">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--muted)]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#7fb07a]" />
              {profile.availability}
            </span>
            <span className="text-[var(--line)]">|</span>
            <span>{profile.location}</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md md:ml-auto">
          <div className="absolute -inset-4 rounded-[2.4rem] border border-[rgba(200,155,109,.25)]" />
          <figure className="relative overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--panel)]">
            <img
              src={profile.portrait}
              alt={`Retrato de ${profile.name}`}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6">
              <p className="editorial-serif text-3xl text-white">{profile.name}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[.22em] text-white/65">{profile.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/75">“{profile.quote}”</p>
            </figcaption>
          </figure>
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-[var(--line)] bg-[rgba(18,16,14,.88)] px-4 py-3 backdrop-blur-md">
            <p className="section-label text-[10px]">Base</p>
            <p className="mt-1 text-sm">Madrid · Europa</p>
          </div>
        </div>
      </div>
    </section>
  )
}
