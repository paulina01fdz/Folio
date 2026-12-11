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

export interface MoodItem {
  id: string
  title: string
  image: string
  note: string
}

export interface SessionBlock {
  id: string
  label: string
  start: string
  end: string
  location: string
  done?: boolean
  notes?: string
}

export interface PhotoItem {
  id: string
  src: string
  title: string
  tags: string[]
  rating: number
  selected: boolean
  crop: 'full' | 'square' | 'portrait'
}

export interface Project {
  id: string
  name: string
  client: string
  concept: string
  palette: string[]
  lights: LightConfig[]
  moodboard: MoodItem[]
  schedule: SessionBlock[]
  photos: PhotoItem[]
}

export interface Collaborator {
  id: string
  name: string
  role: string
  initials: string
  color: string
}

export interface HeroProject {
  id: string
  name: string
  client: string
  selection: string
  lensTag: string
  palette: string[]
  ambient: number
  lights: LightConfig[]
  collaborators: Collaborator[]
}
