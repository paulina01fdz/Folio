import type { Project } from '@/shared/types'

export const defaultProject: Project = {
  id: 'aurora-editorial',
  name: 'Aurora Editorial',
  client: 'Maison Lune',
  concept: 'Retrato editorial con contraste suave, acentos ámbar y sombras cinematográficas.',
  palette: ['#1C1714', '#E8D8C3', '#C89B6D', '#8A5A44', '#F5F1EA'],
  lights: [
    { id: 'key', type: 'key', enabled: true, intensity: 2.4, color: '#ffd7a8', temperature: 4200, x: 2.5, y: 3.2, z: 2.2, angle: 34 },
    { id: 'fill', type: 'fill', enabled: true, intensity: 1.1, color: '#cfe3ff', temperature: 5600, x: -2.8, y: 2.2, z: 2.4, angle: 52 },
    { id: 'rim', type: 'rim', enabled: true, intensity: 1.8, color: '#ffb36b', temperature: 3600, x: 0.2, y: 3.4, z: -3.2, angle: 24 },
  ],
  moodboard: [
    { id: 'm1', title: 'Luz lateral', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=80', note: 'Sombra suave sobre mejilla.' },
    { id: 'm2', title: 'Textura textil', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80', note: 'Tonos cálidos y tela mate.' },
    { id: 'm3', title: 'Encuadre editorial', image: 'https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=900&q=80', note: 'Negativo amplio y pose firme.' },
    { id: 'm4', title: 'Color de fondo', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', note: 'Contraste ámbar/negro.' },
  ],
  schedule: [
    { id: 's1', label: 'Montaje de set y trípode', start: '09:00', end: '09:40', location: 'Estudio A', done: false, notes: 'Calibrar altura de cámara y pedestal.' },
    { id: 's2', label: 'Pruebas de luz 3200K / 5600K', start: '09:40', end: '10:15', location: 'Estudio A', done: false, notes: 'Medir ratio key/fill con fotómetro.' },
    { id: 's3', label: 'Sesión principal', start: '10:15', end: '11:30', location: 'Set editorial', done: false, notes: '3 cambios de vestuario y primer plano.' },
    { id: 's4', label: 'Selección rápida con cliente', start: '11:30', end: '12:00', location: 'Mesa de revisión', done: false, notes: 'Marcar favoritas antes de desmontar.' },
  ],
  photos: [
    { id: 'p1', src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80', title: 'Retrato 01', tags: ['editorial', 'closeup'], rating: 5, selected: true, crop: 'portrait' },
    { id: 'p2', src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=80', title: 'Retrato 02', tags: ['perfil', 'key light'], rating: 4, selected: true, crop: 'full' },
    { id: 'p3', src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80', title: 'Retrato 03', tags: ['fashion'], rating: 4, selected: false, crop: 'square' },
    { id: 'p4', src: 'https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1200&q=80', title: 'Retrato 04', tags: ['campaña'], rating: 5, selected: true, crop: 'portrait' },
    { id: 'p5', src: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80', title: 'Retrato 05', tags: ['movimiento'], rating: 3, selected: false, crop: 'full' },
    { id: 'p6', src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80', title: 'Retrato 06', tags: ['color'], rating: 4, selected: false, crop: 'square' },
  ],
}
