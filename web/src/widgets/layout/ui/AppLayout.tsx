import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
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
      <circle cx="16" cy="16" r="8.5" opacity="0.6" />
      <circle cx="16" cy="16" r="1.6" fill="var(--accent-cyan)" stroke="none" />
      <path d="M16 9.5v2.5M16 20v2.5M9.5 16H12M20 16h2.5" opacity="0.92" />
      <path d="M3.5 10.5v-7h7M23 3.5h5.5v7M28.5 21.5v7h-7M9 28.5H3.5v-7" opacity="0.45" />
    </svg>
  )
}

function PhoneIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.4"
    >
      <rect x="4.25" y="1.75" width="7.5" height="12.5" rx="1.5" />
      <path d="M7 11.75h2" />
    </svg>
  )
}

function navLinkClass({ isActive }: { isActive: boolean }) {
  return [
    'relative flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-[8px] px-3 py-2 text-[12px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)] md:min-h-9 md:px-3 md:text-[13px]',
    isActive
      ? 'bg-[rgba(245,184,149,0.11)] text-[var(--text)] shadow-[inset_0_1px_0_rgba(244,237,232,0.06)]'
      : 'text-[var(--muted)] hover:bg-[rgba(244,237,232,0.04)] hover:text-[var(--text)]',
  ].join(' ')
}

export function AppLayout() {
  const { ref: mobileNavRef, fade: mobileNavFade } = useScrollFade<HTMLElement>()
  const location = useLocation()
  const navigate = useNavigate()

  const handleAppPreviewJump = () => {
    if (location.pathname === '/') {
      const target = document.getElementById('folio-app')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    navigate('/#folio-app')
    window.setTimeout(() => {
      document.getElementById('folio-app')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(20,15,13,0.82)] backdrop-blur-md">
        <div className="container-page flex items-center justify-between gap-4 py-2.5 md:py-0">
          <NavLink
            to="/"
            className="group flex shrink-0 items-center gap-3 rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-cyan)] md:py-3"
            aria-label="Folio — inicio"
          >
            <span className="transition-transform duration-300 group-hover:rotate-45 motion-reduce:group-hover:rotate-0">
              <ViewfinderMark />
            </span>
            <span className="flex flex-col leading-none">
              <span className="editorial-serif text-[1.45rem] tracking-tight">Folio</span>
              <span className="mt-1 hidden font-mono-ui text-[9px] uppercase tracking-[.2em] text-[var(--muted-2)] sm:block">
                estudio 3200K / 5600K
              </span>
            </span>
          </NavLink>

          <div className="hidden items-center gap-2.5 md:flex">
            <nav
              aria-label="Navegación principal"
              className="flex items-center gap-1 rounded-[10px] border border-[var(--line)] bg-[rgba(29,22,19,0.72)] p-1"
            >
              {nav.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent-warm)] shadow-[0_0_8px_rgba(255,180,105,0.8)]"
                        />
                      )}
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-2.5 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-[#F5B895] to-[#5CE1E6]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              onClick={handleAppPreviewJump}
              className="btn btn-gradient-border btn-sm hidden xl:inline-flex"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
              <span>Folio App / Shutter Quest</span>
            </button>

            <NavLink to="/simulator" className="btn btn-primary btn-sm hidden lg:inline-flex">
              Abrir set 3D
            </NavLink>
          </div>
        </div>

        <div
          className="scroll-fade md:hidden [--fade-color:rgba(20,15,13,0.92)]"
          data-fade-start={mobileNavFade.start}
          data-fade-end={mobileNavFade.end}
        >
          <nav
            ref={mobileNavRef}
            aria-label="Navegación principal móvil"
            className="container-page flex items-center gap-1.5 overflow-x-auto pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    {isActive && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent-warm)]" />}
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={handleAppPreviewJump}
              className="relative flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[8px] border border-[var(--line-cyan)] bg-[var(--cyan-soft)] px-3 py-2 font-mono-ui text-[11px] uppercase tracking-[.12em] text-[var(--accent-cyan)]"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              <span>Folio App</span>
            </button>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <Outlet />
      </main>

      <footer className="border-t border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <ViewfinderMark />
              <span className="editorial-serif text-xl leading-none">Folio</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              Estudio editorial y prototipo frontend para fotógrafos: preproducción 3D, entrega editorial y
              Folio App / Shutter Quest en un solo flujo.
            </p>
          </div>

          <nav aria-label="Navegación del pie" className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm sm:grid-cols-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className="inline-flex min-h-6 w-fit items-center text-[var(--muted)] transition-colors duration-200 hover:text-[var(--accent-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex flex-col gap-1.5 font-mono-ui text-[10px] uppercase tracking-[.14em] text-[var(--muted-2)]">
            <span className="tabular text-[var(--text-soft)]">Folio © 2026</span>
            <span>3200K Tungsteno · 5600K Luz día</span>
            <span>React 19 · Three.js · Expo Mobile</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
