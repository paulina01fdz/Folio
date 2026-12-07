import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { HomePage } from '@/pages/home/ui/HomePage'
import { PortfolioPage } from '@/pages/portfolio/ui/PortfolioPage'
import { SimulatorPage } from '@/pages/simulator/ui/SimulatorPage'
import { PortalPage } from '@/pages/portal/ui/PortalPage'
import { AppLayout } from '@/widgets/layout/ui/AppLayout'

const ShowcasePage = lazy(() =>
  import('@/pages/showcase/ui/ShowcasePage').then((module) => ({ default: module.ShowcasePage })),
)

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/simulator" element={<SimulatorPage />} />
          <Route path="/portal" element={<PortalPage />} />
          <Route
            path="/conceptos"
            element={
              <Suspense fallback={<p className="muted px-5 py-12 text-center">Cargando laboratorio…</p>}>
                <ShowcasePage />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
