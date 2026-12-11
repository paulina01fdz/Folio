import type { CSSProperties, ReactNode } from 'react'
import { useReveal } from '@/shared/lib/useReveal'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'section' | 'article' | 'header' | 'aside'
}

/**
 * Contenedor con coreografía scroll-reveal escalonada.
 */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  const style = delay > 0 ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined

  return (
    <Tag
      ref={ref as never}
      data-reveal={visible ? 'visible' : 'hidden'}
      style={style}
      className={className}
    >
      {children}
    </Tag>
  )
}
