import { useEffect, useRef, useState } from 'react'

/**
 * Observa la entrada en viewport para animaciones escalonadas de aparición.
 * Respeta `prefers-reduced-motion` y revela de inmediato elementos visibles al montar.
 */
export function useReveal<T extends HTMLElement>(threshold = 0.05) {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.98) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold, rootMargin: '0px 0px -16px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, visible])

  return { ref, visible }
}
