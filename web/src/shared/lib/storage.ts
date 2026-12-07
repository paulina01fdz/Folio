const KEY = 'folio-project-v1'

export function loadState<T>(fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return fallback
    return { ...fallback, ...JSON.parse(raw) } as T
  } catch {
    return fallback
  }
}

export function saveState<T>(value: T) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(KEY, JSON.stringify(value))
}
