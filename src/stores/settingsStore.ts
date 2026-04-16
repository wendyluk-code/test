import { create } from 'zustand'

export type BusinessType = 'tuijian'

export const businessOptions: { value: BusinessType; label: string }[] = [
  { value: 'tuijian', label: '推栏' },
]

interface SettingsState {
  defaultBusiness: BusinessType
  setDefaultBusiness: (business: BusinessType) => void
}

export const useSettingsStore = create<SettingsState>((set) => ({
  defaultBusiness: 'tuijian',
  setDefaultBusiness: (business) => set({ defaultBusiness: business }),
}))
