import { useProjectStore } from '@/entities/project/model/store'

export function ConceptSummary() {
  const { concept, palette } = useProjectStore((s) => s.project)

  return (
    <section aria-labelledby="concepto-title">
      <h3
        id="concepto-title"
        className="tabular font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted)]"
      >
        Concepto
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">{concept}</p>

      <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Paleta del proyecto">
        {palette.map((color) => (
          <span
            key={color}
            title={color}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-2.5 py-1 font-mono-ui text-[9px] uppercase tracking-[.06em] text-[var(--muted)]"
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-white/10" style={{ background: color }} />
            {color}
          </span>
        ))}
      </div>
    </section>
  )
}

export function MoodboardGrid() {
  const moodboard = useProjectStore((s) => s.project.moodboard)

  return (
    <section aria-labelledby="moodboard-title">
      <div className="flex items-center justify-between gap-3">
        <h3
          id="moodboard-title"
          className="tabular font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted)]"
        >
          Moodboard
        </h3>
        <span className="tabular font-mono-ui text-[9px] uppercase tracking-[.12em] text-[var(--muted-2)]">
          {String(moodboard.length).padStart(2, '0')} refs
        </span>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        {moodboard.map((item) => (
          <figure
            key={item.id}
            className="group overflow-hidden rounded-[var(--radius-xs)] border border-[var(--line)] bg-[var(--bg-soft)]"
          >
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="p-2.5">
              <p className="truncate text-xs font-medium leading-tight text-[var(--text)]">{item.title}</p>
              <p className="mt-1 text-[10px] leading-snug text-[var(--muted-2)]">{item.note}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function SchedulePanel() {
  const schedule = useProjectStore((s) => s.project.schedule)

  return (
    <section aria-labelledby="plan-title">
      <div className="flex items-center justify-between gap-3">
        <h3 id="plan-title" className="tabular font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">
          Bloques de sesión
        </h3>
        <span className="tabular font-mono-ui text-[9px] uppercase tracking-[.12em] text-[var(--muted-2)]">
          {String(schedule.length).padStart(2, '0')} bloques
        </span>
      </div>

      <ol className="mt-2.5 grid gap-2">
        {schedule.map((block) => (
          <li
            key={block.id}
            className="flex gap-3 rounded-[var(--radius-xs)] border border-[var(--line)] bg-[var(--panel-2)] px-3 py-2.5"
          >
            <div className="w-14 shrink-0">
              <p className="tabular font-mono-ui text-[11px] leading-tight text-[var(--text-soft)]">{block.start}</p>
              <p className="tabular font-mono-ui text-[10px] leading-tight text-[var(--muted-2)]">{block.end}</p>
            </div>
            <div className="min-w-0 border-l border-[var(--line)] pl-3">
              <p className="truncate text-[13px] font-medium leading-tight text-[var(--text)]">{block.label}</p>
              <p className="mt-1 truncate text-[10px] text-[var(--muted-2)]">{block.location}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function MoodboardPanel() {
  return (
    <div className="grid gap-6">
      <ConceptSummary />
      <MoodboardGrid />
      <SchedulePanel />
    </div>
  )
}
