import { lazy, Suspense, useState } from 'react'

const ConceptAtlas = lazy(() => import('./ConceptAtlas'))
const ConceptChromatic = lazy(() => import('./ConceptChromatic'))
const ConceptIndex = lazy(() => import('./ConceptIndex'))

const concepts = [
  { id: 'atlas', label: '01 · Archivo', Component: ConceptAtlas },
  { id: 'chromatic', label: '02 · Nocturno', Component: ConceptChromatic },
  { id: 'index', label: '03 · Índice', Component: ConceptIndex },
]

export function ShowcasePage() {
  const [activeId, setActiveId] = useState(concepts[0].id)
  const activeConcept = concepts.find((concept) => concept.id === activeId) ?? concepts[0]
  const ActiveConcept = activeConcept.Component

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <header className="mb-8 max-w-3xl">
        <p className="section-label">Laboratorio visual · solo frontend</p>
        <h1 className="editorial-serif mt-3 text-4xl leading-tight md:text-6xl">
          Tres miradas. Un mismo estudio.
        </h1>
        <p className="muted mt-4 leading-relaxed">
          Propuestas independientes creadas con skills de dirección visual y frontend ligero.
          Elige una para explorarla.
        </p>
      </header>

      <nav aria-label="Elegir concepto visual" className="mb-8 flex flex-wrap gap-2">
        {concepts.map((concept) => (
          <button
            key={concept.id}
            type="button"
            aria-pressed={activeId === concept.id}
            onClick={() => setActiveId(concept.id)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              activeId === concept.id
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            {concept.label}
          </button>
        ))}
      </nav>

      <Suspense
        fallback={
          <p className="muted min-h-64 py-12 text-center" role="status">
            Preparando concepto…
          </p>
        }
      >
        <ActiveConcept />
      </Suspense>
    </div>
  )
}
