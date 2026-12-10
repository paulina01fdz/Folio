import type { LightConfig, LightType } from '@/shared/types'

export interface LightingPreset {
  id: string
  name: string
  hint: string
  lights: Record<LightType, Partial<LightConfig>>
}

/**
 * Presets de previsualización. Solo describen valores de las tres luces del set;
 * la geometría y el motor 3D se mantienen desacoplados de la UI.
 */
export const lightingPresets: LightingPreset[] = [
  {
    id: 'rembrandt',
    name: 'Rembrandt',
    hint: 'contraste · triángulo',
    lights: {
      key: { enabled: true, intensity: 3, color: '#ffcf9e', temperature: 3800, x: 3, y: 3.2, z: 2.2, angle: 28 },
      fill: { enabled: true, intensity: 0.45, color: '#dceaff', temperature: 5600, x: -3, y: 1.8, z: 2, angle: 55 },
      rim: { enabled: true, intensity: 1.4, color: '#ffb36b', temperature: 4200, x: 0.4, y: 3.4, z: -3.2, angle: 26 },
    },
  },
  {
    id: 'butterfly',
    name: 'Butterfly',
    hint: 'belleza · sombra mariposa',
    lights: {
      key: { enabled: true, intensity: 2.2, color: '#fff1dc', temperature: 5000, x: 0, y: 3.4, z: 3, angle: 52 },
      fill: { enabled: true, intensity: 2, color: '#eef4ff', temperature: 5000, x: 0, y: 1.4, z: 3.4, angle: 58 },
      rim: { enabled: true, intensity: 0.5, color: '#fff4e6', temperature: 5200, x: 0, y: 3, z: -3.4, angle: 38 },
    },
  },
  {
    id: 'split',
    name: 'Split',
    hint: 'mitad luz · mitad sombra',
    lights: {
      key: { enabled: true, intensity: 3.2, color: '#ffe2bd', temperature: 3900, x: 3.4, y: 2.4, z: 0.4, angle: 24 },
      fill: { enabled: true, intensity: 0.25, color: '#e5efff', temperature: 6000, x: -3.2, y: 2, z: 0.4, angle: 50 },
      rim: { enabled: true, intensity: 1, color: '#fff1dc', temperature: 5000, x: 0, y: 3, z: -3.4, angle: 32 },
    },
  },
  {
    id: 'editorial',
    name: 'Editorial',
    hint: 'key cálida · rim ámbar',
    lights: {
      key: { enabled: true, intensity: 2.4, color: '#ffd7a8', temperature: 4200, x: 2.5, y: 3.2, z: 2.2, angle: 34 },
      fill: { enabled: true, intensity: 1.1, color: '#cfe3ff', temperature: 5600, x: -2.8, y: 2.2, z: 2.4, angle: 52 },
      rim: { enabled: true, intensity: 1.8, color: '#ffb36b', temperature: 3600, x: 0.2, y: 3.4, z: -3.2, angle: 24 },
    },
  },
  {
    id: 'contraluz',
    name: 'Contraluz',
    hint: 'rim dominante · silueta',
    lights: {
      key: { enabled: true, intensity: 1.2, color: '#ffe9cf', temperature: 4600, x: 1.5, y: 2.4, z: 3, angle: 38 },
      fill: { enabled: true, intensity: 0.35, color: '#dceaff', temperature: 5600, x: -2.4, y: 2, z: 2.6, angle: 50 },
      rim: { enabled: true, intensity: 3.4, color: '#ffd7a8', temperature: 4800, x: 0, y: 3.2, z: -3.6, angle: 20 },
    },
  },
  {
    id: 'low-key',
    name: 'Low key',
    hint: 'negros · borde frío',
    lights: {
      key: { enabled: true, intensity: 2.6, color: '#ffd0a1', temperature: 3400, x: 2.8, y: 3.4, z: 1.6, angle: 26 },
      fill: { enabled: true, intensity: 0.15, color: '#cfe3ff', temperature: 5600, x: -3, y: 1.6, z: 1.8, angle: 54 },
      rim: { enabled: true, intensity: 2.4, color: '#bfe3ff', temperature: 3200, x: -0.6, y: 3.2, z: -3.2, angle: 22 },
    },
  },
]
