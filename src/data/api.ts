import type { Habit, HabitData } from '@/types';
import { habits } from './habits';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let items = [...habits];

export async function fetchHabits(
  options: { fail?: boolean } = {},
): Promise<Habit[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load habits');
  return [...items];
}

export async function saveHabit(data: HabitData): Promise<Habit> {
  await wait(600);
  const habit: Habit = { ...data, id: String(Date.now()), doneDates: [] };
  items = [habit, ...items];
  return habit;
}

export async function updateHabit(id: string, data: HabitData): Promise<Habit> {
  await wait(600);
  const old = items.find((h) => h.id === id);
  const updated: Habit = { ...data, id, doneDates: old ? old.doneDates : [] };
  items = items.map((h) => (h.id === id ? updated : h));
  return updated;
}

export function deleteHabit(id: string) {
  items = items.filter((h) => h.id !== id);
}

export function toggleDone(id: string, date: string): Habit | undefined {
  const old = items.find((h) => h.id === id);
  if (!old) return undefined;
  const doneDates = old.doneDates.includes(date)
    ? old.doneDates.filter((d) => d !== date)
    : [...old.doneDates, date];
  const updated: Habit = { ...old, doneDates };
  items = items.map((h) => (h.id === id ? updated : h));
  return updated;
}
