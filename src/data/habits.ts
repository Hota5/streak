import type { Habit } from '@/types';
import { daysAgo } from '@/utils/dates';

export const habits: Habit[] = [
  {
    id: '1',
    name: 'Drink water',
    days: [0, 1, 2, 3, 4, 5, 6],
    category: 'Health',
    doneDates: [daysAgo(4), daysAgo(3), daysAgo(2), daysAgo(1)],
  },
  {
    id: '2',
    name: 'Read 20 pages',
    days: [0, 1, 2, 3, 4],
    category: 'Study',
    doneDates: [daysAgo(4), daysAgo(2), daysAgo(1)],
  },
  {
    id: '3',
    name: 'Gym',
    days: [0, 2, 4],
    category: 'Fitness',
    doneDates: [daysAgo(4), daysAgo(2)],
  },
  {
    id: '4',
    name: 'No sugar',
    days: [0, 1, 2, 3, 4, 5, 6],
    category: 'Health',
    doneDates: [daysAgo(2), daysAgo(1), daysAgo(0)],
  },
  {
    id: '5',
    name: 'Walk on Trebević',
    days: [5, 6],
    category: 'Fitness',
    doneDates: [daysAgo(3)],
  },
];
