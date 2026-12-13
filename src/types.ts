export const categories = ['Health', 'Study', 'Fitness', 'Other'] as const;

export type Category = (typeof categories)[number];

export type Habit = {
  id: string;
  name: string;
  days: number[];
  category: Category;
  doneDates: string[];
};

export type HabitData = {
  name: string;
  days: number[];
  category: Category;
};
