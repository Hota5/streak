import { StyleSheet, Text, View } from 'react-native';
import type { Habit } from '@/types';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { getStreak, getWeek, today } from '@/utils/dates';

type HabitDetailsProps = {
  habit: Habit;
};

export default function HabitDetails({ habit }: HabitDetailsProps) {
  const theme = useTheme();

  const facts = [
    { value: `${habit.days.length}x`, label: 'per week' },
    { value: String(getStreak(habit.doneDates)), label: 'day streak' },
    { value: String(habit.doneDates.length), label: 'days done' },
  ];

  return (
    <View style={styles.content}>
      <View style={styles.body}>
        <Text style={[styles.title, { color: theme.text }]}>{habit.name}</Text>
        <Text style={{ color: theme.muted }}>{habit.category}</Text>
        <View style={styles.facts}>
          {facts.map((fact) => (
            <View
              key={fact.label}
              style={[
                styles.fact,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.factValue, { color: theme.primary }]}>
                {fact.value}
              </Text>
              <Text style={{ color: theme.muted }}>{fact.label}</Text>
            </View>
          ))}
        </View>
        <Text style={[styles.heading, { color: theme.text }]}>This week</Text>
        <View style={styles.week}>
          {getWeek().map((day, index) => {
            const done = habit.doneDates.includes(day.date);
            return (
              <View key={day.date} style={styles.day}>
                <Text style={{ color: theme.muted }}>{day.letter}</Text>
                <View
                  style={[
                    styles.box,
                    {
                      backgroundColor: done ? theme.primary : theme.card,
                      borderColor: day.date === today() ? theme.primary : theme.border,
                    },
                  ]}
                />
              </View>
            );
          })}
        </View>
        <Text style={[styles.heading, { color: theme.text }]}>Done on</Text>
        {habit.doneDates.length > 0 ? (
          habit.doneDates.map((date) => (
            <Text key={date} style={{ color: theme.text }}>
              {date}
            </Text>
          ))
        ) : (
          <Text style={{ color: theme.muted }}>No days done yet.</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 600, alignSelf: 'center' },
  body: { padding: Spacing.md, gap: Spacing.sm },
  title: { fontSize: FontSize.hero, fontWeight: 'bold' },
  facts: { flexDirection: 'row', gap: Spacing.sm },
  fact: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  factValue: { fontSize: FontSize.title, fontWeight: 'bold' },
  week: { flexDirection: 'row', gap: Spacing.sm },
  day: { flex: 1, alignItems: 'center', gap: Spacing.xs },
  box: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: Radius.sm,
    borderWidth: 2,
  },
  heading: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
    marginTop: Spacing.sm,
  },
});
