import { useProjectStore } from '@/entities/project/model/store'

export function ClientReview() {
  const project = useProjectStore((s) => s.project)
  const selected = project.photos.filter((p) => p.selected)
  return (
    <div className="panel rounded-3xl p-5 md:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <p className="section-label">Vista de revisión simulada</p>
          <h2 className="editorial-serif mt-2 text-3xl md:text-4xl">{project.name} — Selección cliente</h2>
          <p className="muted mt-1 text-sm">{project.client} · {selected.length} fotos seleccionadas · paleta {project.palette.join(' ')}</p>
        </div>
        <div className="rounded-full border border-[rgba(200,155,109,.45)] px-4 py-2 text-sm text-[var(--accent)]">Estado: Pendiente de aprobación</div>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {selected.map((photo) => (
          <figure key={photo.id} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)]">
            <img src={photo.src} alt={photo.title} className="aspect-[4/5] w-full object-cover" loading="lazy" />
            <figcaption className="flex items-center justify-between px-3 py-2 text-sm">
              <span className="editorial-serif">{photo.title}</span>
              <span className="muted">{'★'.repeat(photo.rating)}</span>
            </figcaption>
          </figure>
        ))}
        {selected.length === 0 && <p className="muted text-sm">Selecciona fotos en la galería para generar la vista de cliente.</p>}
      </div>
    </div>
  )
}
