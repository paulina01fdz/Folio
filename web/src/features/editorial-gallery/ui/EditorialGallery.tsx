import { useProjectStore } from '@/entities/project/model/store'
import type { PhotoItem } from '@/shared/types'

const crops: { id: PhotoItem['crop']; label: string; cls: string }[] = [
  { id: 'full', label: 'Full', cls: 'aspect-[4/5]' },
  { id: 'square', label: 'Square', cls: 'aspect-square' },
  { id: 'portrait', label: 'Portrait', cls: 'aspect-[3/4]' },
]

export function EditorialGallery() {
  const photos = useProjectStore((s) => s.project.photos)
  const togglePhoto = useProjectStore((s) => s.togglePhoto)
  const ratePhoto = useProjectStore((s) => s.ratePhoto)
  const setCrop = useProjectStore((s) => s.setCrop)

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {photos.map((photo) => {
        const cropCls = crops.find((c) => c.id === photo.crop)?.cls ?? 'aspect-[4/5]'
        return (
          <article key={photo.id} className={`panel overflow-hidden rounded-3xl transition ${photo.selected ? 'ring-1 ring-[rgba(200,155,109,.7)]' : ''}`}>
            <div className={`overflow-hidden bg-[#0f0d0b] ${cropCls}`}>
              <img src={photo.src} alt={photo.title} className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]" loading="lazy" />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="editorial-serif text-xl">{photo.title}</h3>
                  <p className="muted text-xs">{photo.tags.join(' · ')}</p>
                </div>
                <button className={`btn px-3 py-1 text-xs ${photo.selected ? 'btn-primary' : ''}`} onClick={() => togglePhoto(photo.id)}>
                  {photo.selected ? 'Seleccionada' : 'Seleccionar'}
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex gap-1">
                  {[1,2,3,4,5].map((r) => (
                    <button key={r} onClick={() => ratePhoto(photo.id, r)} className={`text-lg leading-none ${r <= photo.rating ? 'text-[var(--accent)]' : 'text-[rgba(232,216,195,.25)]'}`}>★</button>
                  ))}
                </div>
                <div className="flex gap-1">
                  {crops.map((c) => (
                    <button key={c.id} onClick={() => setCrop(photo.id, c.id)} className={`rounded-full px-2 py-1 text-[11px] border ${photo.crop===c.id ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-[var(--line)] muted'}`}>{c.label}</button>
                  ))}
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
