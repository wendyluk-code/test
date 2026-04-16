import { create } from 'zustand'

interface GameRecord {
  id: string
  name: string
  type: string
  status: 'online' | 'offline' | 'maintenance'
  players: number
  updateTime: string
}

interface GameState {
  games: GameRecord[]
  addGame: (game: GameRecord) => void
  removeGame: (id: string) => void
  updateGame: (id: string, game: Partial<GameRecord>) => void
}

const mockGames: GameRecord[] = [
  { id: '1', name: '王者荣耀', type: 'MOBA', status: 'online', players: 5200, updateTime: '2024-03-10' },
  { id: '2', name: '和平精英', type: 'FPS', status: 'online', players: 3800, updateTime: '2024-03-10' },
  { id: '3', name: '原神', type: 'RPG', status: 'maintenance', players: 0, updateTime: '2024-03-10' },
  { id: '4', name: '英雄联盟', type: 'MOBA', status: 'online', players: 2800, updateTime: '2024-03-10' },
  { id: '5', name: '梦幻西游', type: 'MMORPG', status: 'offline', players: 0, updateTime: '2024-03-09' },
]

export const useGameStore = create<GameState>((set) => ({
  games: mockGames,
  addGame: (game) => set((state) => ({ games: [...state.games, game] })),
  removeGame: (id) => set((state) => ({ games: state.games.filter((g) => g.id !== id) })),
  updateGame: (id, game) =>
    set((state) => ({
      games: state.games.map((g) => (g.id === id ? { ...g, ...game } : g)),
    })),
}))
