import type { HeroProject } from '@/shared/types'

export const heroProjects: HeroProject[] = [
  {
    id: 'aurora-editorial',
    name: 'Aurora Editorial',
    client: 'Maison Lune',
    selection: '12 de 48 fotos',
    lensTag: '85mm · f/1.8 · Dual Gel',
    palette: ['#1C1714', '#E8D8C3', '#C89B6D', '#8A5A44', '#F5F1EA'],
    ambient: 0.22,
    lights: [
      { id: 'key', type: 'key', enabled: true, intensity: 2.8, color: '#ffd7a8', temperature: 4200, x: 3, y: 3.4, z: 2.6, angle: -28 },
      { id: 'fill', type: 'fill', enabled: true, intensity: 1.2, color: '#cfe3ff', temperature: 5600, x: -3, y: 2.2, z: 2.4, angle: 24 },
      { id: 'rim', type: 'rim', enabled: true, intensity: 2.2, color: '#ffb36b', temperature: 3600, x: 0.4, y: 3.6, z: -3.4, angle: 12 },
    ],
    collaborators: [
      { id: 'a1', name: 'Lucía Marín', role: 'Fotógrafa', initials: 'LM', color: 'linear-gradient(135deg,#C89B6D,#6B4E3A)' },
      { id: 'a2', name: 'Iker Vidal', role: 'Director de arte', initials: 'IV', color: 'linear-gradient(135deg,#8A5A44,#4A3227)' },
      { id: 'a3', name: 'Maison Lune', role: 'Cliente', initials: 'ML', color: 'linear-gradient(135deg,#6B4E3A,#3B2A20)' },
    ],
  },
  {
    id: 'nocturna-studio',
    name: 'Nocturna Studio',
    client: 'Neon District',
    selection: '9 de 36 fotos',
    lensTag: '50mm · f/1.4 · Cobalt + Magenta',
    palette: ['#080B1A', '#4D7CFF', '#FF4FD8', '#7C5CFF', '#DCE6FF'],
    ambient: 0.12,
    lights: [
      { id: 'key', type: 'key', enabled: true, intensity: 3.4, color: '#4d7cff', temperature: 7200, x: 2.8, y: 3.2, z: 2.4, angle: -34 },
      { id: 'fill', type: 'fill', enabled: true, intensity: 2.4, color: '#ff4fd8', temperature: 5200, x: -3.2, y: 2, z: 2.2, angle: 32 },
      { id: 'rim', type: 'rim', enabled: true, intensity: 2.8, color: '#7c5cff', temperature: 6800, x: -0.5, y: 3.8, z: -3.2, angle: 8 },
    ],
    collaborators: [
      { id: 'n1', name: 'Nadia Cruz', role: 'Fotógrafa', initials: 'NC', color: 'linear-gradient(135deg,#4D7CFF,#1B2A66)' },
      { id: 'n2', name: 'Teo Navarro', role: 'Director de arte', initials: 'TN', color: 'linear-gradient(135deg,#FF4FD8,#7A1F65)' },
      { id: 'n3', name: 'Neon District', role: 'Cliente', initials: 'ND', color: 'linear-gradient(135deg,#7C5CFF,#2E1E66)' },
    ],
  },
  {
    id: 'solstice-vogue',
    name: 'Solstice Vogue',
    client: 'Atelier Sol',
    selection: '18 de 60 fotos',
    lensTag: '85mm · f/2.0 · Soft Neutral',
    palette: ['#17130F', '#F5F1EA', '#E3D5C3', '#BFA98F', '#8C7459'],
    ambient: 0.35,
    lights: [
      { id: 'key', type: 'key', enabled: true, intensity: 2, color: '#fff4e6', temperature: 5200, x: 2.2, y: 3.4, z: 3, angle: -18 },
      { id: 'fill', type: 'fill', enabled: true, intensity: 1.7, color: '#eef4ff', temperature: 6000, x: -2.6, y: 2.6, z: 2.8, angle: 20 },
      { id: 'rim', type: 'rim', enabled: true, intensity: 1.2, color: '#fff1dc', temperature: 5000, x: 0, y: 3.6, z: -3, angle: 0 },
    ],
    collaborators: [
      { id: 's1', name: 'Alba Reyes', role: 'Fotógrafa', initials: 'AR', color: 'linear-gradient(135deg,#BFA98F,#6B5844)' },
      { id: 's2', name: 'Hugo Sanz', role: 'Director de arte', initials: 'HS', color: 'linear-gradient(135deg,#8C7459,#4A3A2B)' },
      { id: 's3', name: 'Atelier Sol', role: 'Cliente', initials: 'AS', color: 'linear-gradient(135deg,#A58A6B,#5E4A35)' },
    ],
  },
  {
    id: 'kroma-lab',
    name: 'Kroma Lab',
    client: 'Kroma Collective',
    selection: '6 de 24 fotos',
    lensTag: '105mm · f/2.8 · Cold Chiaroscuro',
    palette: ['#07090C', '#E8F0FF', '#5B7A99', '#22303F', '#94A9BF'],
    ambient: 0.08,
    lights: [
      { id: 'key', type: 'key', enabled: true, intensity: 3.6, color: '#dceaff', temperature: 7000, x: 3.2, y: 3.8, z: 1.8, angle: -40 },
      { id: 'fill', type: 'fill', enabled: true, intensity: 0.5, color: '#3d5a7a', temperature: 7800, x: -3.4, y: 2.2, z: 2, angle: 40 },
      { id: 'rim', type: 'rim', enabled: true, intensity: 3, color: '#bfe3ff', temperature: 8000, x: -0.2, y: 3.6, z: -3.6, angle: 4 },
    ],
    collaborators: [
      { id: 'k1', name: 'Mara Llorens', role: 'Fotógrafa', initials: 'ML', color: 'linear-gradient(135deg,#5B7A99,#1B2733)' },
      { id: 'k2', name: 'Oriol Pons', role: 'Director de arte', initials: 'OP', color: 'linear-gradient(135deg,#94A9BF,#3C4C5C)' },
      { id: 'k3', name: 'Kroma Collective', role: 'Cliente', initials: 'KC', color: 'linear-gradient(135deg,#22303F,#0B1118)' },
    ],
  },
]
