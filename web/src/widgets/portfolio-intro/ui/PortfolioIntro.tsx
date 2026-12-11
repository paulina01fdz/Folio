import { portfolioProfile } from '@/entities/portfolio/model/data'
import { Reveal } from '@/shared/ui/Reveal'

export function PortfolioIntro() {
  const profile = portfolioProfile

  return (
    <section className="hero-atmosphere relative overflow-hidden border-b border-[var(--line)]">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 52% 60% at 14% 12%, rgba(255,180,105,0.18), transparent 62%), radial-gradient(ellipse 40% 50% at 88% 20%, rgba(92,225,230,0.1), transparent 65%)',
        }}
      />

      <div className="container-page relative grid gap-12 py-14 md:grid-cols-[1.08fr_.92fr] md:items-center md:py-20 lg:gap-16">
        <Reveal>
          <p className="section-label">Portafolio · {profile.role}</p>
          <h1 className="editorial-display mt-4 max-w-4xl">
            Luz que{' '}
            <span className="bg-[linear-gradient(120deg,#FFB469_10%,#F5B895_52%,#5CE1E6_100%)] bg-clip-text text-transparent">
              se queda
            </span>
            .
          </h1>
          <p className="muted mt-6 max-w-2xl text-base leading-relaxed md:text-lg">{profile.bio}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#trabajos" className="btn btn-primary">
              Ver trabajos seleccionados
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-gradient-border">
              Hablemos de tu proyecto
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3 sm:gap-4">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="panel rounded-[var(--radius-md)] p-4 sm:p-5">
                <div className="editorial-serif text-3xl text-[var(--accent-2)] md:text-4xl">{stat.value}</div>
                <div className="section-label mt-1.5 text-[10px]">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-ui text-[11px] uppercase tracking-[.14em] text-[var(--muted)]">
            <span className="inline-flex items-center gap-2 text-[var(--text-soft)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_8px_rgba(92,225,230,0.65)]" />
              {profile.availability}
            </span>
            <span className="text-[var(--line-strong)]">|</span>
            <span>{profile.location}</span>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative mx-auto w-full max-w-md md:ml-auto">
          <div className="pointer-events-none absolute -inset-4 rounded-[2.4rem] border border-[var(--line-accent)] opacity-70" />
          <figure className="relative m-0 overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] shadow-[var(--shadow-frame)]">
            <img
              src={profile.portrait}
              alt={`Retrato de ${profile.name}`}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#140F0D]/90 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6">
              <p className="editorial-serif text-3xl text-[#F4EDE8]">{profile.name}</p>
              <p className="mt-1 font-mono-ui text-[10px] uppercase tracking-[.22em] text-[var(--accent)]">
                {profile.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#F4EDE8]/80">“{profile.quote}”</p>
            </figcaption>
          </figure>
          <div className="absolute -bottom-5 -left-4 rounded-[var(--radius-md)] border border-[var(--line-cyan)] bg-[rgba(20,15,13,0.9)] px-4 py-3 backdrop-blur-md">
            <p className="section-label text-[10px]">Base</p>
            <p className="mt-1 text-sm text-[var(--text)]">Madrid · Europa</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
