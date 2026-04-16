import { create } from 'zustand'

import type { BusinessType } from '@/stores/settingsStore'

export interface ReviewVersion {
  id: string
  title: string
  createdAt: string
  previewCode: string
  conversationId: string
  business: BusinessType
}

interface ReviewState {
  versions: ReviewVersion[]
  addVersion: (version: Omit<ReviewVersion, 'id' | 'createdAt'>) => void
  removeVersion: (id: string) => void
  clearVersions: () => void
}

export const useReviewStore = create<ReviewState>((set) => ({
  versions: [],
  addVersion: (version) =>
    set((state) => ({
      versions: [
        {
          ...version,
          id: `version-${Date.now()}`,
          createdAt: new Date().toLocaleString('zh-CN'),
        },
        ...state.versions,
      ],
    })),
  removeVersion: (id) =>
    set((state) => ({
      versions: state.versions.filter((v) => v.id !== id),
    })),
  clearVersions: () => set({ versions: [] }),
}))
