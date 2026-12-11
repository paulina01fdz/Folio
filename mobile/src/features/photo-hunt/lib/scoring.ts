import type { CaptureCard, MonsterDef } from '@/entities/game/model'
import { formatCardTime, GAME } from '@/entities/game/model'

export interface FlashResult {
  hit: boolean
  defeated: boolean
  nitida: boolean
  points: number
  distance: number
}

/** Evalúa un impacto de flash contra un monstruo. */
export function evaluateFlash(
  distance: number,
  maxRange: number,
  monster: MonsterDef,
  willDefeat: boolean,
): FlashResult {
  const ratio = maxRange > 0 ? distance / maxRange : 1
  const nitida = willDefeat && ratio >= GAME.nitidaMin && ratio <= GAME.nitidaMax
  const base = willDefeat ? monster.points : Math.round(monster.points * 0.15)
  const points = base + (nitida ? GAME.nitidaBonus : 0)
  return { hit: true, defeated: willDefeat, nitida, points, distance }
}

export function makeCaptureCard(monster: MonsterDef, nitida: boolean, points: number): CaptureCard {
  return {
    id: `${monster.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: monster.name,
    emoji: monster.emoji,
    kind: monster.kind,
    points,
    when: formatCardTime(new Date()),
    nitida,
  }
}

export function formatScore(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(4, '0')
}

export function hearts(lives: number, max = 3): string {
  const safe = Math.max(0, Math.min(max, lives))
  return '❤'.repeat(safe) + '♡'.repeat(max - safe)
}
