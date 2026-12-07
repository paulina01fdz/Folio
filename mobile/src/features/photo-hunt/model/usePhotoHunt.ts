import { useCallback, useState } from 'react'
import {
  EXPEDITION,
  PHOTOGRAPHERS,
  SPECIES,
  getPhotographer,
  type Photographer,
  type Species,
} from '@/entities/game/model'
import { scoreCatch, type CatchScore } from '../lib/scoring'

export type HuntPhase = 'intro' | 'hunt' | 'result' | 'summary'

export interface HuntResult extends CatchScore {
  speciesId: string
}

export interface PhotoHuntState {
  phase: HuntPhase
  photographer: Photographer
  species: Species
  encounterIndex: number
  totalEncounters: number
  shots: number
  album: Record<string, number>
  runCaptures: string[]
  result: HuntResult | null
  start: (photographerId: string) => void
  registerShot: () => void
  capture: (distance: number, maxRange: number) => void
  next: () => void
  reset: () => void
}

export function usePhotoHunt(): PhotoHuntState {
  const [phase, setPhase] = useState<HuntPhase>('intro')
  const [photographerId, setPhotographerId] = useState(PHOTOGRAPHERS[0].id)
  const [encounterIndex, setEncounterIndex] = useState(0)
  const [shots, setShots] = useState(0)
  const [album, setAlbum] = useState<Record<string, number>>({})
  const [runCaptures, setRunCaptures] = useState<string[]>([])
  const [result, setResult] = useState<HuntResult | null>(null)

  const photographer = getPhotographer(photographerId)
  const species = SPECIES[Math.min(encounterIndex, SPECIES.length - 1)]

  const start = useCallback((id: string) => {
    setPhotographerId(id)
    setEncounterIndex(0)
    setShots(0)
    setRunCaptures([])
    setResult(null)
    setPhase('hunt')
  }, [])

  const registerShot = useCallback(() => {
    setShots((value) => value + 1)
  }, [])

  const capture = useCallback(
    (distance: number, maxRange: number) => {
      if (phase !== 'hunt') return
      const score = scoreCatch(species, distance, maxRange)
      setResult({ ...score, speciesId: species.id })
      setAlbum((previous) => ({
        ...previous,
        [species.id]: Math.max(previous[species.id] ?? 0, score.stars),
      }))
      setRunCaptures((previous) =>
        previous.includes(species.id) ? previous : [...previous, species.id],
      )
      setPhase('result')
    },
    [phase, species],
  )

  const next = useCallback(() => {
    const isLast = encounterIndex >= EXPEDITION.speciesIds.length - 1
    setResult(null)
    if (isLast) {
      setPhase('summary')
      return
    }
    setEncounterIndex((value) => value + 1)
    setPhase('hunt')
  }, [encounterIndex])

  const reset = useCallback(() => {
    setPhase('intro')
    setResult(null)
  }, [])

  return {
    phase,
    photographer,
    species,
    encounterIndex,
    totalEncounters: EXPEDITION.speciesIds.length,
    shots,
    album,
    runCaptures,
    result,
    start,
    registerShot,
    capture,
    next,
    reset,
  }
}
