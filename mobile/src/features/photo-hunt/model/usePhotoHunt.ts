import { useCallback, useState } from 'react'
import { addCapture, getGallery, type CaptureCard } from '@/entities/game/model'

export type HuntPhase = 'intro' | 'playing' | 'summary'

export interface RunResult {
  score: number
  captures: CaptureCard[]
  monstersDefeated: number
  shots: number
  reason: 'cleared' | 'lives'
}

export function usePhotoHunt() {
  const [phase, setPhase] = useState<HuntPhase>('intro')
  const [gallery, setGallery] = useState<CaptureCard[]>(() => getGallery())
  const [lastResult, setLastResult] = useState<RunResult | null>(null)

  const refreshGallery = useCallback(() => {
    setGallery(getGallery())
  }, [])

  const start = useCallback(() => {
    setLastResult(null)
    setPhase('playing')
  }, [])

  const finish = useCallback((result: RunResult) => {
    // persist captures to local (in-memory) gallery
    for (const card of result.captures) {
      addCapture(card)
    }
    setLastResult(result)
    setGallery(getGallery())
    setPhase('summary')
  }, [])

  const reset = useCallback(() => {
    setLastResult(null)
    setPhase('intro')
    setGallery(getGallery())
  }, [])

  return {
    phase,
    gallery,
    lastResult,
    start,
    finish,
    reset,
    refreshGallery,
  }
}
