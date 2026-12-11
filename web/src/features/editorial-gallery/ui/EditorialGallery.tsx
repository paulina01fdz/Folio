import { useState } from 'react'
import { useProjectStore } from '@/entities/project/model/store'
import type { PhotoItem } from '@/shared/types'

const crops: { id: PhotoItem['crop']; label: string; frameCls: string }[] = [
  { id: 'full', label: 'Full 4:5', frameCls: 'inset-0' },
  { id: 'square', label: 'Square 1:1', frameCls: 'inset-x-0 inset-y-[10%]' },
  { id: 'portrait', label: 'Portrait 3:4', frameCls: 'inset-x-[4%] inset-y-0' },
]

const PHOTO_SPECS: Record<string, { shot: string; camera: string; lens: string; scheme: string }> = {
  p1: { shot: 'SHOT 01 · 85MM', camera: 'Hasselblad X2D', lens: '85mm · f/1.8', scheme: 'Key 3200K · Rim 5600K' },
  p2: { shot: 'SHOT 02 · 50MM', camera: 'Hasselblad X2D', lens: '50mm · f/2.0', scheme: 'Key 3600K · Fill 5600K' },
  p3: { shot: 'SHOT 03 · 85MM', camera: 'Leica SL3', lens: '85mm · f/1.4', scheme: 'Octabox 4200K · Soft Fill' },
  p4: { shot: 'SHOT 04 · 105MM', camera: 'Phase One IQ4', lens: '105mm · f/2.8', scheme: 'Snoot 3200K · Edge 5600K' },
  p5: { shot: 'SHOT 05 · 35MM', camera: 'Leica M11', lens: '35mm · f/2.0', scheme: 'Ambient · Rim 5600K' },
  p6: { shot: 'SHOT 06 · 90MM', camera: 'Sony A7R V', lens: '90mm · f/2.2', scheme: 'Dual Gel 3200K / 5600K' },
}

export function EditorialGallery() {
  const photos = useProjectStore((s) => s.project.photos)
  const togglePhoto = useProjectStore((s) => s.togglePhoto)
  const ratePhoto = useProjectStore((s) => s.ratePhoto)
  const setCrop = useProjectStore((s) => s.setCrop)
  const [flippedId, setFlippedId] = useState<string | null>(null)

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {photos.map((photo, index) => {
        const cropMeta = crops.find((c) => c.id === photo.crop) ?? crops[0]
        const specs = PHOTO_SPECS[photo.id] ?? {
          shot: `SHOT ${String(index + 1).padStart(2, '0')} · 85MM`,
          camera: 'Hasselblad X2D',
          lens: '85mm · f/2.0',
          scheme: 'Key 3200K · Rim 5600K',
        }
        const isFlipped = flippedId === photo.id

        return (
          <article
            key={photo.id}
            className="flip-card group relative h-[450px] w-full select-none sm:h-[480px]"
            data-flipped={isFlipped ? 'true' : 'false'}
            onMouseLeave={() => setFlippedId((prev) => (prev === photo.id ? null : prev))}
          >
            <div className="flip-card-inner rounded-[var(--radius-lg)]">
              {/* CARA FRONTAL: Fotografía a sangre con indicador de encuadre y toma */}
              <div
                role="button"
                tabIndex={0}
                aria-label={`${photo.title} — ${specs.shot}. Pulsa o pasa el cursor para editar calificación, encuadre y selección`}
                onClick={() => setFlippedId(photo.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setFlippedId((prev) => (prev === photo.id ? null : photo.id))
                  }
                }}
                className={`flip-card-face flip-card-front cursor-pointer overflow-hidden rounded-[var(--radius-lg)] border bg-[#0E0A09] shadow-[var(--shadow-frame)] ${
                  photo.selected ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/60' : 'border-[var(--line)]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="eager"
                  decoding="async"
                  className="flip-card-photo absolute inset-0 h-full w-full object-cover"
                />

                {photo.crop !== 'full' && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute ${cropMeta.frameCls} border border-dashed border-[var(--accent-cyan)]/65 transition-all duration-300`}
                  />
                )}

                <div aria-hidden="true" className="lens-flare pointer-events-none absolute inset-0" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140F0D]/75 via-transparent to-[#140F0D]/30"
                />

                <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[rgba(244,237,232,0.2)] bg-[rgba(20,15,13,0.7)] px-3 py-1.5 font-mono-ui text-[10px] uppercase tracking-[.2em] text-[#F4EDE8] backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      photo.selected ? 'bg-[var(--accent-cyan)]' : 'bg-[var(--accent-warm)]'
                    }`}
                  />
                  <span>{specs.shot}</span>
                </div>

                {photo.selected && (
                  <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-[var(--line-cyan)] bg-[rgba(20,15,13,0.78)] px-2.5 py-1 font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--accent-cyan)] backdrop-blur-md">
                    Seleccionada
                  </span>
                )}

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono-ui text-[9px] uppercase tracking-[.16em] text-white/80 backdrop-blur-sm md:hidden"
                >
                  Tocar · Revelado ↻
                </span>
              </div>

              {/* CARA TRASERA: Ficha de revelado y controles interactivos */}
              <div className="flip-card-face flip-card-back flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line-accent)] bg-[linear-gradient(155deg,#241B17_0%,#140F0D_78%)] p-5 shadow-[var(--shadow-frame)] sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-ui text-[10px] uppercase tracking-[.2em] text-[var(--accent)]">
                      Ficha de revelado
                    </span>
                    <button
                      type="button"
                      onClick={() => setFlippedId(null)}
                      aria-label={`Volver a la foto ${photo.title}`}
                      className="rounded-full border border-[var(--line)] px-2 py-0.5 font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--muted)] md:hidden"
                    >
                      Foto ↺
                    </button>
                    <span className="hidden font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--accent-cyan)] md:inline">
                      {cropMeta.label}
                    </span>
                  </div>

                  <h3 className="editorial-serif mt-3 text-3xl leading-tight text-[var(--text)]">
                    {photo.title}
                  </h3>
                  <p className="mt-1 font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">
                    {photo.tags.join(' · ')}
                  </p>

                  <dl className="mt-4 grid grid-cols-2 gap-2 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[rgba(20,15,13,0.65)] p-3">
                    <div>
                      <dt className="font-mono-ui text-[8px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                        Cámara
                      </dt>
                      <dd className="mt-0.5 font-mono-ui text-[11px] text-[var(--text)]">{specs.camera}</dd>
                    </div>
                    <div>
                      <dt className="font-mono-ui text-[8px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                        Óptica
                      </dt>
                      <dd className="mt-0.5 font-mono-ui text-[11px] text-[var(--accent-2)]">{specs.lens}</dd>
                    </div>
                    <div className="col-span-2 border-t border-[var(--line)] pt-2">
                      <dt className="font-mono-ui text-[8px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                        Iluminación
                      </dt>
                      <dd className="mt-0.5 font-mono-ui text-[11px] text-[var(--accent-cyan)]">
                        {specs.scheme}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted)]">
                      Calificación
                    </span>
                    <div className="flex gap-1" role="group" aria-label={`Calificar ${photo.title}`}>
                      {[1, 2, 3, 4, 5].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation()
                            ratePhoto(photo.id, r)
                          }}
                          aria-label={`${r} estrellas`}
                          className={`px-0.5 text-lg leading-none transition-transform hover:scale-110 ${
                            r <= photo.rating ? 'text-[var(--accent-warm)]' : 'text-[rgba(244,237,232,0.22)]'
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted)]">
                      Encuadre
                    </span>
                    <div className="flex gap-1.5" role="group" aria-label={`Encuadre de ${photo.title}`}>
                      {crops.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation()
                            setCrop(photo.id, c.id)
                          }}
                          aria-pressed={photo.crop === c.id}
                          className={`rounded-full border px-2.5 py-1 font-mono-ui text-[10px] uppercase tracking-[.1em] transition-colors ${
                            photo.crop === c.id
                              ? 'border-[var(--accent-cyan)] bg-[var(--cyan-soft)] text-[var(--accent-cyan)]'
                              : 'border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]'
                          }`}
                        >
                          {c.id}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      togglePhoto(photo.id)
                    }}
                    className={`btn w-full ${photo.selected ? 'btn-primary' : 'btn-gradient-border'}`}
                  >
                    {photo.selected ? '✓ Seleccionada para cliente' : 'Seleccionar toma'}
                  </button>
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
