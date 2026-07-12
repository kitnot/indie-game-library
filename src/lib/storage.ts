import type { Game, Theme } from '../types'

const FAV_KEY = 'indie-lib:favorites:v1'
const CUSTOM_KEY = 'indie-lib:custom-games:v1'
const THEME_KEY = 'indie-lib:theme:v1'

export function loadFavorites(): string[] {
  return readJson<string[]>(FAV_KEY, [])
}
export function saveFavorites(ids: string[]): void {
  writeJson(FAV_KEY, ids)
}

export function loadCustomGames(): Game[] {
  return readJson<Game[]>(CUSTOM_KEY, [])
}
export function saveCustomGames(games: Game[]): void {
  writeJson(CUSTOM_KEY, games)
}

export function loadTheme(): Theme {
  const v = localStorage.getItem(THEME_KEY)
  if (v === 'light' || v === 'dark' || v === 'pirate') return v
  // Default to the OS preference.
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}
export function saveTheme(t: Theme): void {
  localStorage.setItem(THEME_KEY, t)
}

export function uid(): string {
  return 'u' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3)
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}
function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore quota / unavailable */
  }
}
