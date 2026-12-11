import { useProjectStore } from '@/entities/project/model/store'
import { Reveal } from '@/shared/ui/Reveal'

export function ClientReview() {
  const project = useProjectStore((s) => s.project)
  const selected = project.photos.filter((p) => p.selected)

  return (
    <Reveal className="panel rounded-[var(--radius-xl)] p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-5">
        <div>
          <p className="section-label">Vista de revisión simulada</p>
          <h2 className="editorial-serif mt-2 text-3xl md:text-4xl">{project.name} — Selección cliente</h2>
          <p className="muted mt-1.5 text-sm">
            {project.client} · {selected.length} fotos seleccionadas · paleta{' '}
            <span className="font-mono-ui text-xs text-[var(--text-soft)]">{project.palette.join(' ')}</span>
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line-accent)] bg-[var(--accent-soft)] px-4 py-2 font-mono-ui text-xs uppercase tracking-[.14em] text-[var(--accent-2)]">
          <span aria-hidden="true" className="status-dot status-dot-live" />
          <span>Estado: Pendiente de aprobación</span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {selected.map((photo) => (
          <figure
            key={photo.id}
            className="card-interactive overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--bg-soft)]"
          >
            <img src={photo.src} alt={photo.title} className="aspect-[4/5] w-full object-cover" loading="lazy" />
            <figcaption className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="editorial-serif text-lg">{photo.title}</span>
              <span className="text-[var(--accent-warm)]">{'★'.repeat(photo.rating)}</span>
            </figcaption>
          </figure>
        ))}
        {selected.length === 0 && (
          <p className="muted text-sm">
            Selecciona fotos en la galería editorial superior para generar la vista de aprobación del cliente.
          </p>
        )}
      </div>
    </Reveal>
  )
}
