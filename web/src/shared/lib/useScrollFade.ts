import { useCallback, useEffect, useRef, useState } from 'react'

interface ScrollFadeState {
  start: boolean
  end: boolean
}

/**
 * Detecta si un contenedor con scroll horizontal tiene contenido oculto
 * a la izquierda o a la derecha, para mostrar los degradados de `.scroll-fade`.
 */
export function useScrollFade<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [fade, setFade] = useState<ScrollFadeState>({ start: false, end: false })

  const measure = useCallback(() => {
    const el = ref.current
    if (!el) return

    const max = el.scrollWidth - el.clientWidth
    const next = {
      start: el.scrollLeft > 2,
      end: max > 2 && el.scrollLeft < max - 2,
    }

    setFade((prev) => (prev.start === next.start && prev.end === next.end ? prev : next))
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    measure()
    el.addEventListener('scroll', measure, { passive: true })
    const observer = new ResizeObserver(measure)
    observer.observe(el)

    return () => {
      el.removeEventListener('scroll', measure)
      observer.disconnect()
    }
  }, [measure])

  return { ref, fade }
}
