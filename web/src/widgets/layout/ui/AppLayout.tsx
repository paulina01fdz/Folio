import { NavLink, Outlet } from 'react-router-dom'

const nav = [
  { to: '/', label: 'Inicio' },
  { to: '/portfolio', label: 'Portafolio' },
  { to: '/simulator', label: 'Preproducción 3D' },
  { to: '/portal', label: 'Entrega editorial' },
  { to: '/conceptos', label: 'Conceptos' },
]

export function AppLayout() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(18,16,14,.82)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 md:px-8">
          <NavLink to="/" className="flex shrink-0 items-baseline gap-2">
            <span className="editorial-serif text-2xl tracking-tight">Folio</span>
            <span className="section-label hidden sm:inline">e-work fotográfico</span>
          </NavLink>
          <nav className="flex min-w-0 items-center gap-1 overflow-x-auto md:gap-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `whitespace-nowrap rounded-full px-2.5 py-2 text-xs transition md:px-4 md:text-sm ${isActive ? 'bg-[var(--accent)] text-[#1a1410]' : 'text-[var(--muted)] hover:text-[var(--text)]'}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="border-t border-[var(--line)] px-5 py-8 text-sm text-[var(--muted)] md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 md:flex-row">
          <span>Folio — prototipo frontend para fotógrafos.</span>
          <span>React + Three.js + FSD · datos mock/localStorage</span>
        </div>
      </footer>
    </div>
  )
}
