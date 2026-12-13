import type { Category, Habit, HabitData } from '@/types';

export type HabitFormValues = {
  name: string;
  days: number[];
  category: Category | '';
};

export const emptyHabitForm: HabitFormValues = {
  name: '',
  days: [],
  category: '',
};

export function toFormValues(habit: Habit): HabitFormValues {
  return {
    name: habit.name,
    days: habit.days,
    category: habit.category,
  };
}

export function toHabitData(values: HabitFormValues): HabitData {
  return {
    name: values.name.trim(),
    days: [...values.days].sort(),
    category: values.category === '' ? 'Other' : values.category,
  };
}
