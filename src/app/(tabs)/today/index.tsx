import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import ErrorState from '@/components/ErrorState';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useHabitsStore } from '@/store/habits';
import { getStreak, today, todayIndex } from '@/utils/dates';

export default function Today() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const habits = useHabitsStore((state) => state.habits);
  const status = useHabitsStore((state) => state.status);
  const load = useHabitsStore((state) => state.load);
  const toggleDone = useHabitsStore((state) => state.toggleDone);

  if (status === 'idle' || status === 'loading') {
    return <ActivityIndicator style={{ flex: 1 }} color={theme.primary} />;
  }

  if (status === 'error') {
    return <ErrorState message="Could not load habits" onRetry={load} />;
  }

  const planned = habits.filter((h) => h.days.includes(todayIndex()));
  const doneCount = planned.filter((h) => h.doneDates.includes(today())).length;

  return (
    <FlatList
      data={planned}
      keyExtractor={(habit) => habit.id}
      ListHeaderComponent={
        <Text style={[styles.headline, { color: theme.text }]}>
          {doneCount} of {planned.length} done today
        </Text>
      }
      ListEmptyComponent={
        <EmptyState
          title="Nothing planned today"
          message="Habits planned for today will appear here."
        />
      }
      ItemSeparatorComponent={() => <View style={{ height: Spacing.sm }} />}
      renderItem={({ item }) => {
        const done = item.doneDates.includes(today());
        return (
          <Pressable
            onPress={() => toggleDone(item.id)}
            accessibilityRole="button"
            accessibilityLabel={`${item.name}, ${done ? 'done' : 'not done'} today`}
            accessibilityHint="Marks the habit done or not done"
            style={[
              styles.row,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <View
              style={[
                styles.circle,
                {
                  borderColor: theme.primary,
                  backgroundColor: done ? theme.primary : 'transparent',
                },
              ]}
            >
              {done ? (
                <Text style={{ color: theme.onPrimary, fontWeight: 'bold' }}>
                  ✓
                </Text>
              ) : null}
            </View>
            <View style={styles.text}>
              <Text style={[styles.name, { color: theme.text }]}>
                {item.name}
              </Text>
              <Text style={{ color: theme.muted }}>
                {getStreak(item.doneDates)} day streak
              </Text>
            </View>
          </Pressable>
        );
      }}
      contentContainerStyle={{
        flexGrow: 1,
        padding: Spacing.md,
        paddingBottom: Spacing.md + insets.bottom,
      }}
    />
  );
}

const styles = StyleSheet.create({
  headline: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
    marginBottom: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  circle: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
    borderWidth: 2,
  },
  text: { flex: 1 },
  name: { fontSize: FontSize.title, fontWeight: 'bold' },
});
