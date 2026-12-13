import { create } from 'zustand';
import * as api from '@/data/api';
import type { Habit, HabitData } from '@/types';
import { today } from '@/utils/dates';

type HabitsState = {
  habits: Habit[];
  status: 'idle' | 'loading' | 'error' | 'ready';
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addHabit: (data: HabitData) => Promise<Habit>;
  updateHabit: (id: string, data: HabitData) => Promise<Habit>;
  deleteHabit: (id: string) => void;
  toggleDone: (id: string) => void;
};

export const useHabitsStore = create<HabitsState>()((set, get) => ({
  habits: [],
  status: 'idle',

  load: async () => {
    if (get().status === 'loading') return;
    set({ status: 'loading' });
    try {
      const habits = await api.fetchHabits();
      set({ habits, status: 'ready' });
    } catch {
      set({ status: 'error' });
    }
  },

  refresh: async () => {
    try {
      const habits = await api.fetchHabits();
      set({ habits });
    } catch {}
  },

  addHabit: async (data) => {
    const habit = await api.saveHabit(data);
    set((state) => ({ habits: [habit, ...state.habits] }));
    return habit;
  },

  updateHabit: async (id, data) => {
    const updated = await api.updateHabit(id, data);
    set((state) => ({
      habits: state.habits.map((h) => (h.id === id ? updated : h)),
    }));
    return updated;
  },

  deleteHabit: (id) => {
    api.deleteHabit(id);
    set((state) => ({ habits: state.habits.filter((h) => h.id !== id) }));
  },

  toggleDone: (id) => {
    const updated = api.toggleDone(id, today());
    if (!updated) return;
    set((state) => ({
      habits: state.habits.map((h) => (h.id === id ? updated : h)),
    }));
  },
}));

export function useHabit(id: string) {
  return useHabitsStore((state) => state.habits.find((h) => h.id === id));
}
