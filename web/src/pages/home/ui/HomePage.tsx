import { Link } from 'react-router-dom'
import { QrDownloadSection } from '@/widgets/qr-download/ui/QrDownloadSection'
import { HeroSection } from '@/widgets/hero/ui/HeroSection'

export function HomePage() {
  return (
    <div>
      <HeroSection />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <p className="section-label">Módulos integrados</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Link to="/simulator" className="panel group rounded-3xl p-7 transition hover:border-[rgba(200,155,109,.5)]">
            <p className="section-label">Módulo 1 · Antes de locación</p>
            <h2 className="editorial-serif mt-3 text-3xl">Simulador de iluminación 3D + moodboard</h2>
            <p className="muted mt-3 leading-relaxed">Ajusta luces key/fill/rim en Three.js, define temperatura, intensidad y ángulo, y organiza referencias, paleta y tiempos de sesión.</p>
            <span className="accent mt-5 inline-block">Explorar set →</span>
          </Link>
          <Link to="/portal" className="panel group rounded-3xl p-7 transition hover:border-[rgba(200,155,109,.5)]">
            <p className="section-label">Módulo 2 · Después de sesión</p>
            <h2 className="editorial-serif mt-3 text-3xl">Portal de entrega y revisión visual</h2>
            <p className="muted mt-3 leading-relaxed">Arma colecciones, califica fotos, prueba cortes/encuadres y genera una vista de revisión simulada para el cliente.</p>
            <span className="accent mt-5 inline-block">Abrir portal →</span>
          </Link>
        </div>

        <Link
          to="/portfolio"
          className="panel group mt-5 flex flex-col justify-between gap-6 rounded-3xl p-7 transition hover:border-[rgba(200,155,109,.5)] md:flex-row md:items-center"
        >
          <div>
            <p className="section-label">Portafolio</p>
            <h2 className="editorial-serif mt-2 text-3xl">Trabajos seleccionados de Lucía Marín</h2>
            <p className="muted mt-2 max-w-2xl leading-relaxed">
              Editoriales, campañas y series personales en un carrusel con ficha de proyecto, paleta y
              créditos. La presentación del estudio, en una sola página.
            </p>
          </div>
          <span className="btn btn-primary shrink-0">Entrar al portafolio →</span>
        </Link>

        <Link
          to="/conceptos"
          className="panel group mt-5 flex flex-col justify-between gap-6 rounded-3xl p-7 transition hover:border-[rgba(200,155,109,.5)] md:flex-row md:items-center"
        >
          <div>
            <p className="section-label">Laboratorio visual</p>
            <h2 className="editorial-serif mt-2 text-3xl">Tres direcciones para contar Folio</h2>
            <p className="muted mt-2 max-w-2xl leading-relaxed">
              Explora conceptos editoriales, cromáticos y brutalistas. Frontend solamente, sin
              servicios ni animaciones pesadas.
            </p>
          </div>
          <span className="btn shrink-0">Ver conceptos →</span>
        </Link>
      </section>

      <QrDownloadSection />
    </div>
  )
}
