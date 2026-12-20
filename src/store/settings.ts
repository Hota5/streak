import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type SettingsState = {
  filter: string;
  sort: string;
  setFilter: (change: (old: string) => string) => void;
  setSort: (change: (old: string) => string) => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      filter: 'all',
      sort: 'default',
      setFilter: (change) => set((state) => ({ filter: change(state.filter) })),
      setSort: (change) => set((state) => ({ sort: change(state.sort) })),
    }),
    {
      name: 'streak-settings',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
