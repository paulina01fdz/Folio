export type MonsterKind = 'sombra' | 'espectro' | 'jefe'

export interface MonsterDef {
  id: string
  name: string
  kind: MonsterKind
  emoji: string
  hp: number
  points: number
  /** px/s horizontal */
  speed: number
  width: number
  height: number
  color: string
  hint: string
}

export interface PlatformDef {
  x: number
  y: number
  w: number
  h: number
}

export type ItemKind = 'bateria' | 'carrete'

export interface ItemDef {
  id: string
  kind: ItemKind
  x: number
  y: number
}

export interface MonsterSpawn {
  defId: string
  x: number
  y: number
  /** patrol range around spawn x */
  patrol: number
}

export interface LevelDef {
  length: number
  groundY: number
  platforms: PlatformDef[]
  monsters: MonsterSpawn[]
  items: ItemDef[]
}

export interface CaptureCard {
  id: string
  name: string
  emoji: string
  kind: MonsterKind
  points: number
  /** ISO-like short label */
  when: string
  nitida: boolean
}

export const MONSTERS: Record<string, MonsterDef> = {
  sombra: {
    id: 'sombra',
    name: 'Sombra Fugaz',
    kind: 'sombra',
    emoji: '👾',
    hp: 1,
    points: 120,
    speed: 145,
    width: 38,
    height: 34,
    color: '#5CE1E6',
    hint: 'Ágil: huye por las plataformas. 1 flash certero basta.',
  },
  espectro: {
    id: 'espectro',
    name: 'Espectro de Visor',
    kind: 'espectro',
    emoji: '👁',
    hp: 2,
    points: 220,
    speed: 70,
    width: 42,
    height: 42,
    color: '#F5B895',
    hint: 'Patrulla en altura. Requiere 2 flashes o encuadrarlo saltando.',
  },
  jefe: {
    id: 'jefe',
    name: 'Jefe Revelado',
    kind: 'jefe',
    emoji: '🜏',
    hp: 5,
    points: 800,
    speed: 55,
    width: 72,
    height: 72,
    color: '#FFB469',
    hint: 'Lanza ondas oscuras. Resiste varios impactos de flash.',
  },
}

export const MONSTER_LIST: MonsterDef[] = [MONSTERS.sombra, MONSTERS.espectro, MONSTERS.jefe]

/** A single horizontal level. y grows downward. groundY is the top of the ground. */
export const LEVEL: LevelDef = {
  length: 2600,
  groundY: 320,
  platforms: [
    { x: 0, y: 320, w: 2600, h: 80 }, // ground
    { x: 260, y: 250, w: 180, h: 22 },
    { x: 520, y: 200, w: 160, h: 22 },
    { x: 760, y: 255, w: 140, h: 22 },
    { x: 980, y: 190, w: 170, h: 22 },
    { x: 1220, y: 245, w: 160, h: 22 },
    { x: 1480, y: 185, w: 150, h: 22 },
    { x: 1700, y: 240, w: 180, h: 22 },
    { x: 1940, y: 200, w: 140, h: 22 },
    { x: 2140, y: 255, w: 160, h: 22 },
  ],
  monsters: [
    { defId: 'sombra', x: 420, y: 286, patrol: 140 },
    { defId: 'sombra', x: 860, y: 286, patrol: 120 },
    { defId: 'espectro', x: 560, y: 158, patrol: 60 },
    { defId: 'sombra', x: 1120, y: 286, patrol: 140 },
    { defId: 'espectro', x: 1020, y: 148, patrol: 70 },
    { defId: 'sombra', x: 1560, y: 286, patrol: 130 },
    { defId: 'espectro', x: 1520, y: 143, patrol: 60 },
    { defId: 'sombra', x: 1840, y: 286, patrol: 120 },
    { defId: 'espectro', x: 1980, y: 158, patrol: 55 },
    { defId: 'jefe', x: 2360, y: 248, patrol: 120 },
  ],
  items: [
    { id: 'b1', kind: 'bateria', x: 340, y: 218 },
    { id: 'c1', kind: 'carrete', x: 600, y: 168 },
    { id: 'b2', kind: 'bateria', x: 1060, y: 158 },
    { id: 'c2', kind: 'carrete', x: 1320, y: 213 },
    { id: 'b3', kind: 'bateria', x: 1760, y: 208 },
    { id: 'c3', kind: 'carrete', x: 2000, y: 168 },
  ],
}

export const GAME = {
  gravity: 1680,
  jumpVel: -640,
  moveSpeed: 230,
  maxFall: 900,
  playerW: 34,
  playerH: 44,
  // flash
  flashCooldownMs: 520,
  flashDurationMs: 140,
  flashRange: 170,
  flashConeHalfDeg: 28,
  flashRangeBoost: 55, // per carrete
  maxFlashBoosts: 3,
  // combat
  invulnMs: 1200,
  nitidaMin: 0.35, // distance ratio min (too close)
  nitidaMax: 0.78, // distance ratio max (sweet spot upper)
  nitidaBonus: 80,
  // visuals
  worldHeight: 400,
} as const

export const FOLIO = {
  bg: '#140F0D',
  platform: '#241B17',
  platformBorder: '#F5B895',
  cyan: '#5CE1E6',
  warm: '#FFB469',
  text: '#F5F1EA',
  muted: '#B8AB9D',
  danger: '#D45D4f',
  panel: 'rgba(36,27,23,0.82)',
} as const

// --- Galería local en memoria (persiste mientras la app esté abierta) ---
let _gallery: CaptureCard[] = []

export function getGallery(): CaptureCard[] {
  return _gallery
}

export function addCapture(card: CaptureCard): void {
  // keep latest first, cap to avoid unbounded growth
  _gallery = [card, ..._gallery].slice(0, 40)
}

export function clearGallery(): void {
  _gallery = []
}

export function formatCardTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}
