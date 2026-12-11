import { create } from 'zustand'
import { defaultProject } from './mock'
import { loadState, saveState } from '@/shared/lib/storage'
import type { HeroProject, LightConfig, LightType, PhotoItem, Project, SessionBlock } from '@/shared/types'

interface ProjectState {
  project: Project
  updateLight: (id: string, patch: Partial<LightConfig>) => void
  applyLightingPreset: (values: Partial<Record<LightType, Partial<LightConfig>>>) => void
  togglePhoto: (id: string) => void
  ratePhoto: (id: string, rating: number) => void
  setCrop: (id: string, crop: PhotoItem['crop']) => void
  addScheduleBlock: (block: Omit<SessionBlock, 'id'>) => void
  updateScheduleBlock: (id: string, patch: Partial<SessionBlock>) => void
  removeScheduleBlock: (id: string) => void
  toggleScheduleBlockDone: (id: string) => void
  moveScheduleBlock: (id: string, direction: 'up' | 'down') => void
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
  addScheduleBlock: (block) => set((s) => {
    const id = `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`
    const nextBlock: SessionBlock = { ...block, id, done: Boolean(block.done) }
    const project = { ...s.project, schedule: [...s.project.schedule, nextBlock] }
    saveState(project)
    return { project }
  }),
  updateScheduleBlock: (id, patch) => set((s) => {
    const project = {
      ...s.project,
      schedule: s.project.schedule.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }
    saveState(project)
    return { project }
  }),
  removeScheduleBlock: (id) => set((s) => {
    const project = {
      ...s.project,
      schedule: s.project.schedule.filter((item) => item.id !== id),
    }
    saveState(project)
    return { project }
  }),
  toggleScheduleBlockDone: (id) => set((s) => {
    const project = {
      ...s.project,
      schedule: s.project.schedule.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    }
    saveState(project)
    return { project }
  }),
  moveScheduleBlock: (id, direction) => set((s) => {
    const list = [...s.project.schedule]
    const index = list.findIndex((item) => item.id === id)
    if (index === -1) return s
    const target = direction === 'up' ? index - 1 : index + 1
    if (target < 0 || target >= list.length) return s
    const [moved] = list.splice(index, 1)
    list.splice(target, 0, moved)
    const project = { ...s.project, schedule: list }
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
