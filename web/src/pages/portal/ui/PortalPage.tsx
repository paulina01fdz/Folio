import { EditorialGallery } from '@/features/editorial-gallery/ui/EditorialGallery'
import { ClientReview } from '@/features/client-review/ui/ClientReview'
import { useProjectStore } from '@/entities/project/model/store'

export function PortalPage() {
  const project = useProjectStore((s) => s.project)
  const selected = project.photos.filter((p) => p.selected).length
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
      <div className="mb-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="section-label">Módulo 2 · Entrega editorial</p>
          <h1 className="editorial-serif mt-2 text-4xl md:text-6xl">Portal de revisión visual</h1>
          <p className="muted mt-3 max-w-2xl">Curaduría de colección, calificación, cortes de encuadre y simulación de entrega al cliente. Todo en frontend con datos mock.</p>
        </div>
        <div className="panel rounded-2xl px-5 py-4">
          <div className="section-label">Colección</div>
          <div className="mt-1 text-2xl editorial-serif">{selected}/{project.photos.length} seleccionadas</div>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="editorial-serif text-2xl">Galería editorial</h2>
            <p className="muted text-sm">Selecciona, califica y prueba crop</p>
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
