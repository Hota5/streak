function toKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function daysAgo(n: number) {
  const date = new Date();
  date.setDate(date.getDate() - n);
  return toKey(date);
}

export function today() {
  return toKey(new Date());
}

export function getStreak(doneDates: string[]) {
  const day = new Date();
  if (!doneDates.includes(toKey(day))) {
    day.setDate(day.getDate() - 1);
  }
  let count = 0;
  while (doneDates.includes(toKey(day))) {
    count++;
    day.setDate(day.getDate() - 1);
  }
  return count;
}

const letters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function getWeek() {
  const monday = new Date();
  const sinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - sinceMonday);
  return letters.map((letter, i) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    return { letter, date: toKey(day) };
  });
}

export const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function todayIndex() {
  return (new Date().getDay() + 6) % 7;
}
