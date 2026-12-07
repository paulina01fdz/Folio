export type LightType = 'key' | 'fill' | 'rim'

export interface LightConfig {
  id: string
  type: LightType
  enabled: boolean
  intensity: number
  color: string
  temperature: number
  x: number
  y: number
  z: number
  angle: number
}

export interface SessionBlock {
  id: string
  label: string
  start: string
  end: string
  location: string
}

export interface PhotoItem {
  id: string
  src: string
  title: string
  rating: number
  selected: boolean
}

export interface Project {
  id: string
  name: string
  client: string
  concept: string
  cover: string
  selection: string
  palette: string[]
  lights: LightConfig[]
  schedule: SessionBlock[]
  photos: PhotoItem[]
}

const photoPool = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
]

function photos(prefix: string, count: number): PhotoItem[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `${prefix}-${index + 1}`,
    src: photoPool[index % photoPool.length],
    title: `Retrato ${String(index + 1).padStart(2, '0')}`,
    rating: 3 + (index % 3),
    selected: index % 3 !== 1,
  }))
}

export const projects: Project[] = [
  {
    id: 'aurora-editorial',
    name: 'Aurora Editorial',
    client: 'Maison Lune',
    concept: 'Retrato editorial con contraste suave, acentos ámbar y sombras cinematográficas.',
    cover: photoPool[0],
    selection: '12 de 48 fotos',
    palette: ['#1C1714', '#E8D8C3', '#C89B6D', '#8A5A44', '#F5F1EA'],
    lights: [
      { id: 'key', type: 'key', enabled: true, intensity: 2.8, color: '#ffd7a8', temperature: 4200, x: 3, y: 3.4, z: 2.6, angle: -28 },
      { id: 'fill', type: 'fill', enabled: true, intensity: 1.2, color: '#cfe3ff', temperature: 5600, x: -3, y: 2.2, z: 2.4, angle: 24 },
      { id: 'rim', type: 'rim', enabled: true, intensity: 2.2, color: '#ffb36b', temperature: 3600, x: 0.4, y: 3.6, z: -3.4, angle: 12 },
    ],
    schedule: [
      { id: 's1', label: 'Montaje de set', start: '09:00', end: '09:40', location: 'Estudio A' },
      { id: 's2', label: 'Pruebas de luz', start: '09:40', end: '10:15', location: 'Estudio A' },
      { id: 's3', label: 'Sesión principal', start: '10:15', end: '11:30', location: 'Set editorial' },
      { id: 's4', label: 'Selección rápida', start: '11:30', end: '12:00', location: 'Mesa de revisión' },
    ],
    photos: photos('aurora', 6),
  },
  {
    id: 'nocturna-studio',
    name: 'Nocturna Studio',
    client: 'Neon District',
    concept: 'Moda nocturna con gels cruzados, reflejos húmedos y una paleta eléctrica.',
    cover: photoPool[5],
    selection: '9 de 36 fotos',
    palette: ['#080B1A', '#4D7CFF', '#FF4FD8', '#7C5CFF', '#DCE6FF'],
    lights: [
      { id: 'key', type: 'key', enabled: true, intensity: 3.4, color: '#4d7cff', temperature: 7200, x: 2.8, y: 3.2, z: 2.4, angle: -34 },
      { id: 'fill', type: 'fill', enabled: true, intensity: 2.4, color: '#ff4fd8', temperature: 5200, x: -3.2, y: 2, z: 2.2, angle: 32 },
      { id: 'rim', type: 'rim', enabled: true, intensity: 2.8, color: '#7c5cff', temperature: 6800, x: -0.5, y: 3.8, z: -3.2, angle: 8 },
    ],
    schedule: [
      { id: 's1', label: 'Set de gels', start: '17:00', end: '18:00', location: 'Nave 12' },
      { id: 's2', label: 'Pruebas de color', start: '18:00', end: '18:45', location: 'Nave 12' },
      { id: 's3', label: 'Sesión principal', start: '18:45', end: '21:00', location: 'Set neón' },
    ],
    photos: photos('nocturna', 6),
  },
  {
    id: 'solstice-vogue',
    name: 'Solstice Vogue',
    client: 'Atelier Sol',
    concept: 'Luz natural, tejidos orgánicos y una dirección de arte serena.',
    cover: photoPool[2],
    selection: '18 de 60 fotos',
    palette: ['#17130F', '#F5F1EA', '#E3D5C3', '#BFA98F', '#8C7459'],
    lights: [
      { id: 'key', type: 'key', enabled: true, intensity: 2, color: '#fff4e6', temperature: 5200, x: 2.2, y: 3.4, z: 3, angle: -18 },
      { id: 'fill', type: 'fill', enabled: true, intensity: 1.7, color: '#eef4ff', temperature: 6000, x: -2.6, y: 2.6, z: 2.8, angle: 20 },
      { id: 'rim', type: 'rim', enabled: true, intensity: 1.2, color: '#fff1dc', temperature: 5000, x: 0, y: 3.6, z: -3, angle: 0 },
    ],
    schedule: [
      { id: 's1', label: 'Montaje natural', start: '10:00', end: '10:45', location: 'Casa del Lago' },
      { id: 's2', label: 'Luz de ventana', start: '10:45', end: '11:30', location: 'Sala principal' },
      { id: 's3', label: 'Sesión editorial', start: '11:30', end: '14:00', location: 'Jardín' },
    ],
    photos: photos('solstice', 6),
  },
  {
    id: 'kroma-lab',
    name: 'Kroma Lab',
    client: 'Kroma Collective',
    concept: 'Belleza de alto contraste: piel, textura y claroscuro frío.',
    cover: photoPool[1],
    selection: '6 de 24 fotos',
    palette: ['#07090C', '#E8F0FF', '#5B7A99', '#22303F', '#94A9BF'],
    lights: [
      { id: 'key', type: 'key', enabled: true, intensity: 3.6, color: '#dceaff', temperature: 7000, x: 3.2, y: 3.8, z: 1.8, angle: -40 },
      { id: 'fill', type: 'fill', enabled: true, intensity: 0.5, color: '#3d5a7a', temperature: 7800, x: -3.4, y: 2.2, z: 2, angle: 40 },
      { id: 'rim', type: 'rim', enabled: true, intensity: 3, color: '#bfe3ff', temperature: 8000, x: -0.2, y: 3.6, z: -3.6, angle: 4 },
    ],
    schedule: [
      { id: 's1', label: 'Pruebas de piel', start: '08:30', end: '09:15', location: 'Kroma Lab' },
      { id: 's2', label: 'Beauty principal', start: '09:15', end: '12:00', location: 'Set blanco' },
      { id: 's3', label: 'Detalles y textura', start: '12:00', end: '13:00', location: 'Mesa de bodegón' },
    ],
    photos: photos('kroma', 6),
  },
]

export function getProject(id?: string) {
  return projects.find((project) => project.id === id) ?? projects[0]
}
