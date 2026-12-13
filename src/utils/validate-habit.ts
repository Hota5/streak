import type { HabitFormValues } from '@/utils/habit-form';

export type HabitErrors = {
  name?: string;
  days?: string;
  category?: string;
};

export function validateHabit(values: HabitFormValues): HabitErrors {
  const errors: HabitErrors = {};

  if (values.name.trim() === '') {
    errors.name = 'Enter a name for the habit.';
  }

  if (values.days.length === 0) {
    errors.days = 'Choose at least one day.';
  }

  if (values.category === '') {
    errors.category = 'Choose a category.';
  }

  return errors;
}
