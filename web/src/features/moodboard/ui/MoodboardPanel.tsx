import { useState } from 'react'
import { useProjectStore } from '@/entities/project/model/store'
import type { SessionBlock } from '@/shared/types'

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

interface DraftValues {
  label: string
  start: string
  end: string
  location: string
  notes: string
}

const EMPTY_DRAFT: DraftValues = {
  label: '',
  start: '12:00',
  end: '12:30',
  location: 'Estudio A',
  notes: '',
}

export function SchedulePanel() {
  const schedule = useProjectStore((s) => s.project.schedule)
  const addScheduleBlock = useProjectStore((s) => s.addScheduleBlock)
  const updateScheduleBlock = useProjectStore((s) => s.updateScheduleBlock)
  const removeScheduleBlock = useProjectStore((s) => s.removeScheduleBlock)
  const toggleScheduleBlockDone = useProjectStore((s) => s.toggleScheduleBlockDone)
  const moveScheduleBlock = useProjectStore((s) => s.moveScheduleBlock)

  const [adding, setAdding] = useState(false)
  const [newDraft, setNewDraft] = useState<DraftValues>(EMPTY_DRAFT)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editDraft, setEditDraft] = useState<DraftValues>(EMPTY_DRAFT)

  const completedCount = schedule.filter((item) => item.done).length
  const totalCount = schedule.length
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const startEdit = (block: SessionBlock) => {
    setEditingId(block.id)
    setEditDraft({
      label: block.label,
      start: block.start,
      end: block.end,
      location: block.location,
      notes: block.notes ?? '',
    })
  }

  const handleSaveEdit = (event: React.FormEvent, id: string) => {
    event.preventDefault()
    if (!editDraft.label.trim()) return
    updateScheduleBlock(id, {
      label: editDraft.label.trim(),
      start: editDraft.start.trim() || '00:00',
      end: editDraft.end.trim() || '00:00',
      location: editDraft.location.trim() || 'Estudio',
      notes: editDraft.notes.trim(),
    })
    setEditingId(null)
  }

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault()
    if (!newDraft.label.trim()) return
    addScheduleBlock({
      label: newDraft.label.trim(),
      start: newDraft.start.trim() || '12:00',
      end: newDraft.end.trim() || '12:30',
      location: newDraft.location.trim() || 'Estudio A',
      notes: newDraft.notes.trim(),
      done: false,
    })
    setNewDraft(EMPTY_DRAFT)
    setAdding(false)
  }

  return (
    <section aria-labelledby="plan-title" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 id="plan-title" className="tabular font-mono-ui text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">
            Plan de rodaje y tareas
          </h3>
          <p className="mt-0.5 tabular font-mono-ui text-[10px] text-[var(--accent-2)]">
            {completedCount}/{totalCount} ejecutadas · {progressPct}%
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAdding((prev) => !prev)}
          className={`rounded-[6px] border px-2.5 py-1.5 font-mono-ui text-[10px] uppercase tracking-[.12em] transition-colors ${
            adding
              ? 'border-[var(--line-strong)] bg-[var(--panel-3)] text-[var(--text)]'
              : 'border-[var(--line-accent)] bg-[var(--accent-soft)] text-[var(--accent-2)] hover:border-[var(--accent)]'
          }`}
        >
          {adding ? 'Cerrar' : '+ Nueva tarea'}
        </button>
      </div>

      {/* Barra de progreso */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[rgba(244,237,232,0.07)]" aria-hidden="true">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#FFB469] via-[#F5B895] to-[#5CE1E6] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Formulario para añadir nueva tarea */}
      {adding && (
        <form
          onSubmit={handleCreate}
          className="space-y-2.5 rounded-[var(--radius-sm)] border border-[var(--line-accent)] bg-[var(--panel-2)] p-3"
        >
          <p className="font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--accent)]">
            Añadir bloque o tarea
          </p>
          <label className="block">
            <span className="sr-only">Nombre de la tarea</span>
            <input
              type="text"
              required
              placeholder="Ej. Cambio de modificador a Snoot"
              value={newDraft.label}
              onChange={(e) => setNewDraft((d) => ({ ...d, label: e.target.value }))}
              className="w-full rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2 text-xs text-[var(--text)] placeholder:text-[var(--muted-2)] focus:border-[var(--accent-cyan)] focus:outline-none"
            />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="block">
              <span className="font-mono-ui text-[8px] uppercase tracking-[.14em] text-[var(--muted-2)]">Inicio</span>
              <input
                type="time"
                value={newDraft.start}
                onChange={(e) => setNewDraft((d) => ({ ...d, start: e.target.value }))}
                className="mt-0.5 w-full rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-2 py-1.5 font-mono-ui text-xs text-[var(--text)] focus:border-[var(--accent-cyan)] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="font-mono-ui text-[8px] uppercase tracking-[.14em] text-[var(--muted-2)]">Fin</span>
              <input
                type="time"
                value={newDraft.end}
                onChange={(e) => setNewDraft((d) => ({ ...d, end: e.target.value }))}
                className="mt-0.5 w-full rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-2 py-1.5 font-mono-ui text-xs text-[var(--text)] focus:border-[var(--accent-cyan)] focus:outline-none"
              />
            </label>
          </div>
          <label className="block">
            <span className="sr-only">Ubicación o zona</span>
            <input
              type="text"
              placeholder="Zona / Set (ej. Estudio A)"
              value={newDraft.location}
              onChange={(e) => setNewDraft((d) => ({ ...d, location: e.target.value }))}
              className="w-full rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--text)] placeholder:text-[var(--muted-2)] focus:border-[var(--accent-cyan)] focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="sr-only">Notas técnicas</span>
            <input
              type="text"
              placeholder="Nota técnica opcional"
              value={newDraft.notes}
              onChange={(e) => setNewDraft((d) => ({ ...d, notes: e.target.value }))}
              className="w-full rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--text)] placeholder:text-[var(--muted-2)] focus:border-[var(--accent-cyan)] focus:outline-none"
            />
          </label>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setAdding(false)
                setNewDraft(EMPTY_DRAFT)
              }}
              className="rounded-[6px] border border-[var(--line)] px-2.5 py-1.5 font-mono-ui text-[10px] uppercase tracking-[.12em] text-[var(--muted)] hover:text-[var(--text)]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-[6px] bg-[var(--accent-warm)] px-3 py-1.5 font-mono-ui text-[10px] font-semibold uppercase tracking-[.12em] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
            >
              Guardar tarea
            </button>
          </div>
        </form>
      )}

      {/* Lista editable y ejecutable de bloques */}
      <ol className="grid gap-2">
        {schedule.map((block, index) => {
          const isEditing = editingId === block.id
          const isDone = Boolean(block.done)

          if (isEditing) {
            return (
              <li
                key={block.id}
                className="rounded-[var(--radius-sm)] border border-[var(--line-cyan)] bg-[var(--panel-2)] p-3"
              >
                <form onSubmit={(e) => handleSaveEdit(e, block.id)} className="space-y-2">
                  <input
                    type="text"
                    required
                    aria-label="Editar nombre de tarea"
                    value={editDraft.label}
                    onChange={(e) => setEditDraft((d) => ({ ...d, label: e.target.value }))}
                    className="w-full rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--text)] focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="time"
                      aria-label="Hora de inicio"
                      value={editDraft.start}
                      onChange={(e) => setEditDraft((d) => ({ ...d, start: e.target.value }))}
                      className="rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-2 py-1 font-mono-ui text-xs text-[var(--text)] focus:border-[var(--accent-cyan)] focus:outline-none"
                    />
                    <input
                      type="time"
                      aria-label="Hora de fin"
                      value={editDraft.end}
                      onChange={(e) => setEditDraft((d) => ({ ...d, end: e.target.value }))}
                      className="rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-2 py-1 font-mono-ui text-xs text-[var(--text)] focus:border-[var(--accent-cyan)] focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    aria-label="Ubicación"
                    placeholder="Ubicación / zona"
                    value={editDraft.location}
                    onChange={(e) => setEditDraft((d) => ({ ...d, location: e.target.value }))}
                    className="w-full rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--text)] focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                  <input
                    type="text"
                    aria-label="Nota técnica"
                    placeholder="Nota técnica"
                    value={editDraft.notes}
                    onChange={(e) => setEditDraft((d) => ({ ...d, notes: e.target.value }))}
                    className="w-full rounded-[6px] border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--text)] focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="rounded-[6px] border border-[var(--line)] px-2.5 py-1 font-mono-ui text-[10px] uppercase tracking-[.12em] text-[var(--muted)]"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="rounded-[6px] bg-[var(--accent-cyan)] px-2.5 py-1 font-mono-ui text-[10px] font-semibold uppercase tracking-[.12em] text-[#140F0D]"
                    >
                      Actualizar
                    </button>
                  </div>
                </form>
              </li>
            )
          }

          return (
            <li
              key={block.id}
              className={`rounded-[var(--radius-xs)] border px-3 py-2.5 transition-colors ${
                isDone
                  ? 'border-[var(--line-cyan)] bg-[rgba(92,225,230,0.06)] opacity-80'
                  : 'border-[var(--line)] bg-[var(--panel-2)] hover:border-[var(--line-strong)]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleScheduleBlockDone(block.id)}
                  aria-pressed={isDone}
                  aria-label={isDone ? `Marcar "${block.label}" como pendiente` : `Marcar "${block.label}" como completada`}
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[5px] border text-[11px] transition-colors ${
                    isDone
                      ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan)] text-[#140F0D]'
                      : 'border-[var(--line-strong)] bg-[var(--bg)] text-transparent hover:border-[var(--accent)]'
                  }`}
                >
                  ✓
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="tabular font-mono-ui text-[10px] text-[var(--accent)]">
                      {block.start} – {block.end}
                    </span>
                    <span className="truncate font-mono-ui text-[9px] uppercase tracking-[.12em] text-[var(--muted-2)]">
                      {block.location}
                    </span>
                  </div>

                  <p
                    className={`mt-1 text-[13px] font-medium leading-snug ${
                      isDone ? 'line-through text-[var(--muted)]' : 'text-[var(--text)]'
                    }`}
                  >
                    {block.label}
                  </p>

                  {block.notes && (
                    <p className="mt-1 text-[11px] leading-snug text-[var(--muted)]">{block.notes}</p>
                  )}

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-1.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => moveScheduleBlock(block.id, 'up')}
                        aria-label={`Subir ${block.label}`}
                        className="rounded border border-[var(--line)] px-1.5 py-0.5 font-mono-ui text-[9px] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--text)] disabled:opacity-30"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={index === schedule.length - 1}
                        onClick={() => moveScheduleBlock(block.id, 'down')}
                        aria-label={`Bajar ${block.label}`}
                        className="rounded border border-[var(--line)] px-1.5 py-0.5 font-mono-ui text-[9px] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--text)] disabled:opacity-30"
                      >
                        ↓
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEdit(block)}
                        className="rounded border border-[var(--line)] px-2 py-0.5 font-mono-ui text-[9px] uppercase tracking-[.1em] text-[var(--muted)] transition-colors hover:border-[var(--line-accent)] hover:text-[var(--accent-2)]"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => removeScheduleBlock(block.id)}
                        aria-label={`Eliminar ${block.label}`}
                        className="rounded border border-[var(--line)] px-2 py-0.5 font-mono-ui text-[9px] uppercase tracking-[.1em] text-[var(--muted)] transition-colors hover:border-[var(--danger)] hover:text-[var(--danger)]"
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          )
        })}

        {schedule.length === 0 && (
          <li className="rounded-[var(--radius-sm)] border border-dashed border-[var(--line)] p-4 text-center text-xs text-[var(--muted)]">
            No hay tareas en el plan. Pulsa «+ Nueva tarea» para organizar tu sesión.
          </li>
        )}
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
