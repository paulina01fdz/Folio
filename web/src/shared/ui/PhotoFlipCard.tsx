import { useState } from 'react'
import type { PortfolioWork } from '@/entities/portfolio/model/data'

interface PhotoFlipCardProps {
  work: PortfolioWork
  onOpenWork: (work: PortfolioWork) => void
  actionLabel?: string
  className?: string
  priority?: boolean
}

function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

/**
 * Tarjeta fotográfica 3D con giro al hover o toque.
 * Cara frontal: fotografía a sangre con etiqueta minimalista de toma.
 * Cara trasera: ficha técnica de revelado y botón de acción con shutter flash.
 */
export function PhotoFlipCard({
  work,
  onOpenWork,
  actionLabel = 'Ver galería completa',
  className = 'h-[420px] sm:h-[460px]',
  priority = false,
}: PhotoFlipCardProps) {
  const [flipped, setFlipped] = useState(false)

  return (
    <article
      className={`flip-card group relative w-full select-none ${className}`}
      data-flipped={flipped ? 'true' : 'false'}
      onMouseLeave={() => setFlipped(false)}
    >
      <div className="flip-card-inner rounded-[var(--radius-lg)]">
        {/* CARA FRONTAL: Fotografía a sangre + etiqueta minimalista de toma */}
        <div
          onClick={() => setFlipped(true)}
          role="button"
          tabIndex={0}
          aria-label={`${work.title} — ${work.shotCode}. Pulsa o pasa el puntero para ver la ficha técnica`}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              setFlipped((prev) => !prev)
            }
          }}
          className="flip-card-face flip-card-front cursor-pointer overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[#0E0A09] shadow-[var(--shadow-frame)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
        >
          <img
            src={work.cover}
            alt={work.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="flip-card-photo absolute inset-0 h-full w-full object-cover"
          />

          {/* Brillo de lente diagonal en hover */}
          <div aria-hidden="true" className="lens-flare pointer-events-none absolute inset-0" />

          {/* Viñeta sutil para lectura limpia de la etiqueta */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140F0D]/70 via-transparent to-[#140F0D]/30"
          />

          {/* Etiqueta minimalista de toma */}
          <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[rgba(244,237,232,0.22)] bg-[rgba(20,15,13,0.68)] px-3 py-1.5 font-mono-ui text-[10px] uppercase tracking-[.2em] text-[#F4EDE8] backdrop-blur-md">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent-warm)]" />
            <span>{work.shotCode}</span>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono-ui text-[9px] uppercase tracking-[.16em] text-white/75 backdrop-blur-sm md:hidden"
          >
            Tocar · Ficha ↻
          </span>
        </div>

        {/* CARA TRASERA: Ficha técnica de revelado */}
        <div
          className="flip-card-face flip-card-back flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line-accent)] bg-[linear-gradient(155deg,#241B17_0%,#140F0D_78%)] p-5 shadow-[var(--shadow-frame)] sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setFlipped(false)
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-14 -top-14 h-40 w-40 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(255,180,105,0.22), transparent 70%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -right-14 h-40 w-40 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(92,225,230,0.16), transparent 70%)' }}
          />

          <div className="relative">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-ui text-[10px] uppercase tracking-[.2em] text-[var(--accent)]">
                Ficha de revelado · {work.year}
              </span>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                aria-label={`Volver a la fotografía de ${work.title}`}
                className="rounded-full border border-[var(--line)] px-2 py-0.5 font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--text)] md:hidden"
              >
                Foto ↺
              </button>
              <span className="hidden font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--accent-cyan)] md:inline">
                {work.category}
              </span>
            </div>

            <h3 className="editorial-serif mt-3 text-2xl leading-tight text-[var(--text)] sm:text-3xl">
              {work.title}
            </h3>
            <p className="mt-1 font-mono-ui text-[10px] uppercase tracking-[.14em] text-[var(--muted-2)]">
              {work.client} · {work.location}
            </p>

            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--text-soft)]">
              {work.description}
            </p>
          </div>

          <div className="relative mt-4 space-y-4">
            <dl className="grid grid-cols-2 gap-2 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[rgba(20,15,13,0.65)] p-3">
              <div className="min-w-0">
                <dt className="font-mono-ui text-[8px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                  Cámara
                </dt>
                <dd className="mt-0.5 truncate font-mono-ui text-[11px] text-[var(--text)]">
                  {work.camera}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="font-mono-ui text-[8px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                  Lente · Apertura
                </dt>
                <dd className="mt-0.5 truncate font-mono-ui text-[11px] text-[var(--accent-2)]">
                  {work.lens} · {work.aperture}
                </dd>
              </div>
              <div className="col-span-2 min-w-0 border-t border-[var(--line)] pt-2">
                <dt className="font-mono-ui text-[8px] uppercase tracking-[.16em] text-[var(--muted-2)]">
                  Esquema de luz
                </dt>
                <dd className="mt-0.5 flex items-center justify-between gap-2 font-mono-ui text-[11px] text-[var(--accent-cyan)]">
                  <span className="truncate">{work.lightingScheme}</span>
                  <span className="flex shrink-0 gap-1" aria-hidden="true">
                    {work.palette.slice(0, 4).map((hex) => (
                      <span
                        key={hex}
                        className="h-2.5 w-2.5 rounded-full border border-white/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onOpenWork(work)
              }}
              className="btn btn-primary btn-gradient-border w-full justify-between"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
