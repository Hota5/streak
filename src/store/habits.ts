import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { habits as sampleHabits } from '@/data/habits';
import type { Habit, HabitData } from '@/types';
import { today } from '@/utils/dates';

type HabitsState = {
  habits: Habit[];
  hydrated: boolean;
  addHabit: (data: HabitData) => void;
  updateHabit: (id: string, data: HabitData) => void;
  deleteHabit: (id: string) => void;
  toggleDone: (id: string) => void;
};

export const useHabitsStore = create<HabitsState>()(
  persist(
    (set) => ({
      habits: sampleHabits,
      hydrated: false,

      addHabit: (data) => {
        const habit: Habit = { ...data, id: String(Date.now()), doneDates: [] };
        set((state) => ({ habits: [habit, ...state.habits] }));
      },

      updateHabit: (id, data) => {
        set((state) => ({
          habits: state.habits.map((h) => (h.id === id ? { ...h, ...data } : h)),
        }));
      },

      deleteHabit: (id) => {
        set((state) => ({ habits: state.habits.filter((h) => h.id !== id) }));
      },

      toggleDone: (id) => {
        const date = today();
        set((state) => ({
          habits: state.habits.map((h) => {
            if (h.id !== id) return h;
            const doneDates = h.doneDates.includes(date)
              ? h.doneDates.filter((d) => d !== date)
              : [...h.doneDates, date];
            return { ...h, doneDates };
          }),
        }));
      },
    }),
    {
      name: 'streak-habits',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ habits: state.habits }),
      version: 1,
      onRehydrateStorage: () => () => {
        useHabitsStore.setState({ hydrated: true });
      },
    },
  ),
);

export function useHabit(id: string) {
  return useHabitsStore((state) => state.habits.find((h) => h.id === id));
}
