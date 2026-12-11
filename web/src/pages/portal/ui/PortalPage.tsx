import { EditorialGallery } from '@/features/editorial-gallery/ui/EditorialGallery'
import { ClientReview } from '@/features/client-review/ui/ClientReview'
import { useProjectStore } from '@/entities/project/model/store'
import { Reveal } from '@/shared/ui/Reveal'

export function PortalPage() {
  const project = useProjectStore((s) => s.project)
  const selected = project.photos.filter((p) => p.selected).length

  return (
    <div>
      <section className="hero-atmosphere border-b border-[var(--line)]">
        <div className="container-page py-12 md:py-16">
          <Reveal className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="section-label">Módulo 02 · Entrega editorial</p>
              <h1 className="editorial-display mt-3">Portal de revisión visual</h1>
              <p className="muted mt-4 max-w-2xl text-base leading-relaxed md:text-lg">
                Curaduría de colección, calificación, cortes de encuadre y simulación de entrega al cliente.
                Pasa el cursor o toca cualquier toma para revelar su ficha y controles.
              </p>
            </div>
            <div className="panel rounded-[var(--radius-md)] px-6 py-4">
              <div className="section-label">Colección activa</div>
              <div className="editorial-serif mt-1.5 text-3xl text-[var(--accent-2)]">
                {selected}/{project.photos.length} seleccionadas
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-page space-y-14 py-12 md:py-16">
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-label">Hoja de contacto interactiva</p>
              <h2 className="editorial-h2 mt-2">Galería editorial</h2>
            </div>
            <p className="font-mono-ui text-xs uppercase tracking-[.16em] text-[var(--muted)]">
              Selecciona · califica ★ · prueba crop
            </p>
          </div>
          <EditorialGallery />
        </section>

        <section>
          <ClientReview />
        </section>
      </div>
    </div>
  )
}
