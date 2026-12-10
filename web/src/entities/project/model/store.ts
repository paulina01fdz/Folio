import { create } from 'zustand'
import { defaultProject } from './mock'
import { loadState, saveState } from '@/shared/lib/storage'
import type { HeroProject, LightConfig, LightType, PhotoItem, Project } from '@/shared/types'

interface ProjectState {
  project: Project
  updateLight: (id: string, patch: Partial<LightConfig>) => void
  applyLightingPreset: (values: Partial<Record<LightType, Partial<LightConfig>>>) => void
  togglePhoto: (id: string) => void
  ratePhoto: (id: string, rating: number) => void
  setCrop: (id: string, crop: PhotoItem['crop']) => void
  applyHeroProject: (hero: HeroProject) => void
  reset: () => void
}

const initial = loadState<Project>(defaultProject)

export const useProjectStore = create<ProjectState>((set) => ({
  project: initial,
  updateLight: (id, patch) => set((s) => {
    const project = { ...s.project, lights: s.project.lights.map((l) => l.id === id ? { ...l, ...patch } : l) }
    saveState(project)
    return { project }
  }),
  applyLightingPreset: (values) => set((s) => {
    const project = {
      ...s.project,
      lights: s.project.lights.map((light) =>
        values[light.type] ? { ...light, ...values[light.type] } : light,
      ),
    }
    saveState(project)
    return { project }
  }),
  togglePhoto: (id) => set((s) => {
    const project = { ...s.project, photos: s.project.photos.map((p) => p.id === id ? { ...p, selected: !p.selected } : p) }
    saveState(project)
    return { project }
  }),
  ratePhoto: (id, rating) => set((s) => {
    const project = { ...s.project, photos: s.project.photos.map((p) => p.id === id ? { ...p, rating } : p) }
    saveState(project)
    return { project }
  }),
  setCrop: (id, crop) => set((s) => {
    const project = { ...s.project, photos: s.project.photos.map((p) => p.id === id ? { ...p, crop } : p) }
    saveState(project)
    return { project }
  }),
  applyHeroProject: (hero) => set((s) => {
    const project = {
      ...s.project,
      name: hero.name,
      client: hero.client,
      palette: hero.palette,
      lights: hero.lights.map((light) => ({ ...light })),
    }
    saveState(project)
    return { project }
  }),
  reset: () => { saveState(defaultProject); set({ project: defaultProject }) },
}))
