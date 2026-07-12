import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Game, Theme } from './types'
import { SEED_GAMES } from './data/games'
import {
  loadCustomGames,
  loadFavorites,
  loadTheme,
  saveCustomGames,
  saveFavorites,
  saveTheme,
  uid,
} from './lib/storage'

export type SortKey = 'rating' | 'year' | 'title'

export function useLibrary() {
  const [custom, setCustom] = useState<Game[]>(() => loadCustomGames())
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites())
  const [theme, setTheme] = useState<Theme>(() => loadTheme())

  useEffect(() => saveCustomGames(custom), [custom])
  useEffect(() => saveFavorites(favorites), [favorites])
  useEffect(() => {
    saveTheme(theme)
    const root = document.documentElement
    // Pirate rides on top of the dark palette, so keep `dark` on for it too.
    root.classList.toggle('dark', theme === 'dark' || theme === 'pirate')
    root.classList.toggle('pirate', theme === 'pirate')
  }, [theme])

  const allGames = useMemo<Game[]>(() => [...custom, ...SEED_GAMES], [custom])

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
  }, [])

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites])

  const addGame = useCallback((g: Omit<Game, 'id' | 'custom'>) => {
    const game: Game = { ...g, id: uid(), custom: true }
    setCustom((c) => [game, ...c])
    return game.id
  }, [])

  const updateGame = useCallback((id: string, patch: Omit<Game, 'id' | 'custom'>) => {
    setCustom((c) => c.map((g) => (g.id === id ? { ...g, ...patch, id, custom: true } : g)))
  }, [])

  const deleteGame = useCallback((id: string) => {
    setCustom((c) => c.filter((g) => g.id !== id))
    setFavorites((f) => f.filter((x) => x !== id))
  }, [])

  // Single theme control: cycles light → dark → pirate → light. The pirate
  // theme is purely cosmetic — it shows the same full library as the others.
  const cycleTheme = useCallback(
    () =>
      setTheme((t) => (t === 'light' ? 'dark' : t === 'dark' ? 'pirate' : 'light')),
    [],
  )

  return {
    allGames,
    favorites,
    theme,
    cycleTheme,
    toggleFavorite,
    isFavorite,
    addGame,
    updateGame,
    deleteGame,
  }
}
