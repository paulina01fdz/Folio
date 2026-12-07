export type SpeciesBehavior = 'timido' | 'esquivo' | 'camuflado'

export interface Species {
  id: string
  name: string
  emoji: string
  behavior: SpeciesBehavior
  behaviorLabel: string
  palette: string[]
  hint: string
  lore: string
  /** Multiplicador de velocidad al huir (respecto a la velocidad base del avatar). */
  fleeSpeed: number
  /** Distancia a la que empieza a huir. */
  alertRadius: number
  /** Tamaño del emoji en píxeles. */
  size: number
  /** Velocidad de deambular cuando no se siente amenazado. */
  wanderSpeed: number
}

export interface Photographer {
  id: string
  name: string
  role: string
  glyph: string
  accent: string
  perk: string
  quote: string
  /** Multiplicador del cono de encuadre. */
  coneMultiplier: number
  /** Multiplicador del alcance de captura. */
  rangeMultiplier: number
  /** Multiplicador de velocidad del avatar. */
  speedMultiplier: number
}

export const SPECIES: Species[] = [
  {
    id: 'ambar',
    name: 'Ámbar',
    emoji: '🦊',
    behavior: 'timido',
    behaviorLabel: 'Tímido',
    palette: ['#F2C48B', '#C97A4A', '#6E4B35'],
    hint: 'Huye en cuanto te acercas. Acorrálalo contra un borde y gírate hacia él.',
    lore: 'Habita los sets al atardecer. Solo se deja ver cuando la luz cae en ámbar.',
    fleeSpeed: 0.68,
    alertRadius: 150,
    size: 46,
    wanderSpeed: 52,
  },
  {
    id: 'noctiluca',
    name: 'Noctiluca',
    emoji: '🪼',
    behavior: 'esquivo',
    behaviorLabel: 'Esquivo',
    palette: ['#4D7CFF', '#7C5CFF', '#DCE6FF'],
    hint: 'Es la más rápida. Acorrala contra una esquina antes de disparar.',
    lore: 'Una medusa de luz fría que solo existe en la penumbra del estudio.',
    fleeSpeed: 0.82,
    alertRadius: 215,
    size: 40,
    wanderSpeed: 68,
  },
  {
    id: 'kroma',
    name: 'Kroma',
    emoji: '🦎',
    behavior: 'camuflado',
    behaviorLabel: 'Camuflado',
    palette: ['#5B7A99', '#94A9BF', '#22303F'],
    hint: 'Es lento pero se pega al fondo. No lo pierdas de vista.',
    lore: 'Se mimetiza con la paleta del set. La cámara lo delata al encuadrarlo.',
    fleeSpeed: 0.6,
    alertRadius: 170,
    size: 50,
    wanderSpeed: 44,
  },
]

export const PHOTOGRAPHERS: Photographer[] = [
  {
    id: 'lucia',
    name: 'Lucía Marín',
    role: 'Luz natural',
    glyph: '◈',
    accent: '#e8d8c3',
    perk: 'Encuadre amplio: su cono de captura es más generoso.',
    quote: 'La luz no se improvisa: se escucha.',
    coneMultiplier: 1.35,
    rangeMultiplier: 1,
    speedMultiplier: 1,
  },
  {
    id: 'vera',
    name: 'Vera Cruz',
    role: 'Acción',
    glyph: '⟡',
    accent: '#c89b6d',
    perk: 'Piernas de acción: se mueve más rápido que el resto.',
    quote: 'El instante no espera dos veces.',
    coneMultiplier: 1,
    rangeMultiplier: 1,
    speedMultiplier: 1.2,
  },
  {
    id: 'nadia',
    name: 'Nadia Cruz',
    role: 'Nocturna',
    glyph: '◐',
    accent: '#8fb3ff',
    perk: 'Alcance nocturno: captura desde más lejos.',
    quote: 'En la sombra también hay retrato.',
    coneMultiplier: 1,
    rangeMultiplier: 1.3,
    speedMultiplier: 1,
  },
]

export const CHASE = {
  /** Velocidad base del avatar en px/s. */
  baseSpeed: 205,
  /** Alcance de captura en px (con un encuadre válido). */
  captureRange: 120,
  /** Cono total de encuadre, en grados. */
  captureCone: 78,
  /** Duración del sobresalto cuando fallas un disparo. */
  startleMs: 1500,
  /** Enfriamiento entre disparos. */
  cooldownMs: 500,
  /** Margen para que los personajes no toquen el borde. */
  entityMargin: 36,
} as const

export const EXPEDITION = {
  /** Meta: registrar las 3 especies. Sin límite de disparos. */
  speciesIds: SPECIES.map((species) => species.id),
} as const

export function getSpecies(id: string): Species {
  return SPECIES.find((species) => species.id === id) ?? SPECIES[0]
}

export function getPhotographer(id: string): Photographer {
  return PHOTOGRAPHERS.find((photographer) => photographer.id === id) ?? PHOTOGRAPHERS[0]
}
