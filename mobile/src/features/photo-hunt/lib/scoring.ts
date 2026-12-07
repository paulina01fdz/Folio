import type { Species } from '@/entities/game/model'

export interface CatchScore {
  /** Precisión de la captura 0-100 (qué tan cerca se tomó). */
  total: number
  stars: number
  /** Distancia en píxeles al momento del disparo. */
  distance: number
  critique: string
}

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value))
}

export function scoreCatch(species: Species, distance: number, maxRange: number): CatchScore {
  const closeness = clamp(1 - distance / maxRange)
  const stars = closeness >= 0.6 ? 3 : closeness >= 0.32 ? 2 : 1
  const total = Math.round(closeness * 100)

  const critique =
    stars === 3
      ? `La ${species.name} llena el encuadre. Una captura de portada.`
      : stars === 2
        ? `Buena captura de ${species.name}, aunque pedía un paso más.`
        : `Registrada al límite del alcance. Casi se escapa.`

  return { total, stars, distance, critique }
}

export function formatStars(stars: number): string {
  return '★'.repeat(stars) + '☆'.repeat(3 - stars)
}

/** Convierte píxeles de arena a una distancia legible para la ficha. */
export function formatDistance(distance: number): string {
  return `${(Math.max(distance, 0) / 28).toFixed(1)} m`
}
