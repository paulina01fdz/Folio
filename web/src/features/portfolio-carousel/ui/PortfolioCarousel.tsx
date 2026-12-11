import { useCallback, useEffect, useRef, useState } from 'react'
import type { PortfolioWork } from '@/entities/portfolio/model/data'

interface PortfolioCarouselProps {
  works: PortfolioWork[]
  onOpenWork: (work: PortfolioWork) => void
}

const AUTOPLAY_MS = 7000

export function PortfolioCarousel({ works, onOpenWork }: PortfolioCarouselProps) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const pointerStart = useRef<number | null>(null)
  const count = works.length
  const current = Math.min(active, Math.max(count - 1, 0))
  const activeWork = works[current]

  const goTo = useCallback(
    (index: number) => {
      if (count === 0) return
      setActive(((index % count) + count) % count)
    },
    [count],
  )

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  useEffect(() => {
    if (paused || count < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setTimeout(() => {
      setActive((index) => (index + 1) % count)
    }, AUTOPLAY_MS)

    return () => window.clearTimeout(timer)
  }, [current, paused, count])

  if (!activeWork) {
    return (
      <div className="panel rounded-3xl p-10 text-center text-sm text-[var(--muted)]">
        No hay trabajos en esta categoría.
      </div>
    )
  }

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Trabajos seleccionados"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          next()
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          prev()
        }
      }}
      className="outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)]"
    >
      <div
        className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--line)] bg-[#0E0A09] shadow-[var(--shadow-frame)]"
        onPointerDown={(event) => {
          pointerStart.current = event.clientX
        }}
        onPointerUp={(event) => {
          if (pointerStart.current === null) return
          const delta = event.clientX - pointerStart.current
          pointerStart.current = null
          if (Math.abs(delta) < 48) return
          if (delta < 0) next()
          else prev()
        }}
        onPointerCancel={() => {
          pointerStart.current = null
        }}
      >
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {works.map((work, index) => {
            const isActive = index === current
            return (
              <article
                key={work.id}
                className="relative min-w-full select-none"
                aria-roledescription="slide"
                aria-label={`${index + 1} de ${count}: ${work.title}`}
                aria-hidden={!isActive}
              >
                <img
                  src={work.cover}
                  alt={work.alt}
                  draggable={false}
                  loading={isActive ? 'eager' : 'lazy'}
                  className="h-[440px] w-full object-cover sm:h-[540px] lg:h-[620px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140F0D] via-[#140F0D]/40 to-transparent" />

                <div className="absolute left-4 top-4 flex max-w-[72%] items-center gap-3 rounded-full border border-[rgba(244,237,232,0.18)] bg-[rgba(20,15,13,0.65)] px-3.5 py-1.5 font-mono-ui text-[10px] uppercase tracking-[.2em] text-[#F4EDE8]/90 backdrop-blur-md md:left-6 md:top-6">
                  <span className="text-[var(--accent)]">
                    {String(current + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </span>
                  <span className="h-3 w-px bg-white/25" />
                  <span className="truncate">{work.shotCode}</span>
                </div>

                <div className="absolute right-4 top-4 flex gap-2 md:right-6 md:top-6">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Trabajo anterior"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-[rgba(20,15,13,0.6)] text-lg text-[#F4EDE8] backdrop-blur-md transition hover:border-[var(--accent)] hover:bg-[rgba(20,15,13,0.85)]"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Trabajo siguiente"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-[rgba(20,15,13,0.6)] text-lg text-[#F4EDE8] backdrop-blur-md transition hover:border-[var(--accent-cyan)] hover:bg-[rgba(20,15,13,0.85)]"
                  >
                    →
                  </button>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-ui text-[10px] uppercase tracking-[.22em] text-[var(--accent-2)]">
                    <span>{work.category}</span>
                    <span className="text-white/35">·</span>
                    <span>{work.year}</span>
                    <span className="text-white/35">·</span>
                    <span>{work.location}</span>
                    <span className="text-white/35">·</span>
                    <span className="text-[var(--accent-cyan)]">{work.lightingScheme}</span>
                  </div>
                  <h3 className="editorial-serif mt-3 text-4xl leading-none text-[#F4EDE8] md:text-6xl">
                    {work.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F4EDE8]/80 md:text-base">
                    {work.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {work.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/[.06] px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[.16em] text-[#F4EDE8]/75"
                      >
                        {tag}
                      </span>
                    ))}
                    <button
                      type="button"
                      onClick={() => onOpenWork(work)}
                      tabIndex={isActive ? 0 : -1}
                      className="btn btn-primary ml-1 text-sm"
                    >
                      Ver ficha completa →
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="absolute bottom-0 left-0 h-0.5 w-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#F5B895] to-[#5CE1E6] transition-all duration-700"
            style={{ width: `${((current + 1) / count) * 100}%` }}
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {works.map((work, index) => {
          const isActive = index === current
          return (
            <button
              key={work.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ver ${work.title}`}
              aria-current={isActive ? 'true' : undefined}
              className={`group relative overflow-hidden rounded-xl border text-left transition ${
                isActive
                  ? 'border-[var(--accent)] opacity-100 shadow-[0_0_0_1px_rgba(245,184,149,0.35)]'
                  : 'border-[var(--line)] opacity-65 hover:opacity-100'
              }`}
            >
              <img
                src={work.cover}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#140F0D]/95 to-transparent p-2.5 font-mono-ui text-[10px] uppercase tracking-[.16em] text-[#F4EDE8]/90">
                {work.title}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
