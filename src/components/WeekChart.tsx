import { StyleSheet, Text, View } from 'react-native';
import type { Habit } from '@/types';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { getWeek } from '@/utils/dates';

type WeekChartProps = {
  habits: Habit[];
};

export default function WeekChart({ habits }: WeekChartProps) {
  const theme = useTheme();

  const week = getWeek().map((day) => ({
    letter: day.letter,
    date: day.date,
    count: habits.filter((h) => h.doneDates.includes(day.date)).length,
  }));
  const max = Math.max(1, ...week.map((day) => day.count));

  return (
    <View>
      <Text style={[styles.heading, { color: theme.text }]}>This week</Text>
      <View style={styles.chart}>
        {week.map((day) => (
          <View key={day.date} style={styles.column}>
            <Text style={{ color: theme.muted }}>{day.count}</Text>
            <View
              style={[
                styles.bar,
                {
                  height: 8 + (day.count / max) * 112,
                  backgroundColor: theme.primary,
                },
              ]}
            />
            <Text style={{ color: theme.text }}>{day.letter}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
    marginBottom: Spacing.sm,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 160,
    gap: Spacing.sm,
  },
  column: { flex: 1, alignItems: 'center', gap: Spacing.xs },
  bar: { width: '100%', borderRadius: Radius.sm },
});
