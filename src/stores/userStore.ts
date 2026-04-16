import { create } from 'zustand'

interface UserInfo {
  id: string
  name: string
  role: string
}

interface UserRecord {
  id: string
  username: string
  email: string
  role: string
  status: 'active' | 'banned'
  createTime: string
}

interface UserState {
  userInfo: UserInfo | null
  users: UserRecord[]
  setUserInfo: (info: UserInfo) => void
  clearUserInfo: () => void
}

const mockUsers: UserRecord[] = [
  { id: '1', username: 'admin', email: 'admin@example.com', role: 'admin', status: 'active', createTime: '2024-01-01' },
  { id: '2', username: 'player1', email: 'player1@example.com', role: 'user', status: 'active', createTime: '2024-01-15' },
  { id: '3', username: 'player2', email: 'player2@example.com', role: 'user', status: 'banned', createTime: '2024-02-01' },
]

export const useUserStore = create<UserState>((set) => ({
  userInfo: null,
  users: mockUsers,
  setUserInfo: (info) => set({ userInfo: info }),
  clearUserInfo: () => set({ userInfo: null }),
}))
