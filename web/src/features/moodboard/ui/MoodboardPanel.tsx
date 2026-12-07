import { useProjectStore } from '@/entities/project/model/store'

export function MoodboardPanel() {
  const { moodboard, palette, schedule, concept } = useProjectStore((s) => s.project)
  return (
    <div className="grid gap-4">
      <div className="panel rounded-2xl p-4">
        <p className="section-label">Concepto</p>
        <p className="mt-2 text-sm leading-relaxed muted">{concept}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {palette.map((c) => (
            <div key={c} className="flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1 text-xs">
              <span className="h-3 w-3 rounded-full" style={{ background: c }} />{c}
            </div>
          ))}
        </div>
      </div>
      <div className="panel rounded-2xl p-4">
        <p className="section-label">Moodboard</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {moodboard.map((m) => (
            <figure key={m.id} className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-soft)]">
              <img src={m.image} alt={m.title} className="h-28 w-full object-cover" loading="lazy" />
              <figcaption className="p-2">
                <div className="text-xs font-medium">{m.title}</div>
                <div className="text-[11px] muted">{m.note}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="panel rounded-2xl p-4">
        <p className="section-label">Bloques de sesión</p>
        <div className="mt-3 space-y-2">
          {schedule.map((b) => (
            <div key={b.id} className="flex items-center justify-between rounded-xl border border-[var(--line)] px-3 py-2 text-sm">
              <div>
                <div className="font-medium">{b.label}</div>
                <div className="text-xs muted">{b.location}</div>
              </div>
              <div className="text-xs muted">{b.start}–{b.end}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
