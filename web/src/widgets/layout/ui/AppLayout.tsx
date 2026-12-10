import { NavLink, Outlet } from 'react-router-dom'
import { useScrollFade } from '@/shared/lib/useScrollFade'

const nav = [
  { to: '/', label: 'Inicio' },
  { to: '/portfolio', label: 'Portafolio' },
  { to: '/simulator', label: 'Preproducción 3D' },
  { to: '/portal', label: 'Entrega editorial' },
  { to: '/conceptos', label: 'Conceptos' },
]

function ViewfinderMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-8 w-8 text-[var(--accent)]"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.4"
    >
      <circle cx="16" cy="16" r="8.5" opacity="0.55" />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none" />
      <path d="M16 9.5v2.5M16 20v2.5M9.5 16H12M20 16h2.5" opacity="0.9" />
      <path d="M3.5 10.5v-7h7M23 3.5h5.5v7M28.5 21.5v7h-7M9 28.5H3.5v-7" opacity="0.4" />
    </svg>
  )
}

function navLinkClass({ isActive }: { isActive: boolean }) {
  return [
    'relative flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-[8px] px-3 py-2 text-[12px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:min-h-9 md:px-2.5 md:text-[13px] xl:px-3',
    isActive
      ? 'bg-[rgba(255,255,255,.06)] text-[var(--text)]'
      : 'text-[var(--muted)] hover:bg-[rgba(255,255,255,.03)] hover:text-[var(--text)]',
  ].join(' ')
}

export function AppLayout() {
  const { ref: mobileNavRef, fade: mobileNavFade } = useScrollFade<HTMLElement>()

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(10,11,13,.82)] backdrop-blur-xl">
        <div className="container-page flex items-center justify-between gap-4 py-3 md:py-0">
          <NavLink
            to="/"
            className="group flex shrink-0 items-center gap-3 rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:py-3"
            aria-label="Folio — inicio"
          >
            <span className="transition-transform duration-200 group-hover:rotate-45 motion-reduce:group-hover:rotate-0">
              <ViewfinderMark />
            </span>
            <span className="flex flex-col leading-none">
              <span className="editorial-serif text-[1.4rem] tracking-tight">Folio</span>
              <span className="mt-1 hidden font-mono-ui text-[9px] uppercase tracking-[.2em] text-[var(--muted-2)] sm:block">
                estudio fotográfico
              </span>
            </span>
          </NavLink>

          <div className="hidden items-center gap-3 md:flex">
            <nav
              aria-label="Navegación principal"
              className="flex items-center gap-1 rounded-[10px] border border-[var(--line)] bg-[rgba(18,20,24,.6)] p-1"
            >
              {nav.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                  {({ isActive }) => (
                    <>
                      {isActive && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--accent)]" />}
                      {item.label}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
            <NavLink to="/simulator" className="btn btn-primary btn-sm hidden lg:inline-flex">
              Abrir set
            </NavLink>
          </div>
        </div>

        <div
          className="scroll-fade md:hidden [--fade-color:rgba(10,11,13,.92)]"
          data-fade-start={mobileNavFade.start}
          data-fade-end={mobileNavFade.end}
        >
          <nav
            ref={mobileNavRef}
            aria-label="Navegación principal móvil"
            className="container-page flex gap-1.5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    {isActive && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--accent)]" />}
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="contenido">
        <Outlet />
      </main>

      <footer className="border-t border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <ViewfinderMark />
              <span className="editorial-serif text-xl leading-none">Folio</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              Prototipo frontend para fotógrafos: preproducción, entrega editorial y conexión móvil en un
              solo flujo.
            </p>
          </div>

          <nav aria-label="Navegación del pie" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className="inline-flex min-h-6 w-fit items-center text-[var(--muted)] transition-colors duration-200 hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex flex-col gap-1.5 font-mono-ui text-[10px] uppercase tracking-[.14em] text-[var(--muted-2)]">
            <span className="tabular">Folio © 2026</span>
            <span>React · Three.js · FSD</span>
            <span>Datos mock · localStorage</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
