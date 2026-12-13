import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import ErrorState from '@/components/ErrorState';
import HabitCard from '@/components/HabitCard';
import SummaryRow from '@/components/SummaryRow';
import WeekChart from '@/components/WeekChart';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useHabitsStore } from '@/store/habits';
import type { Habit } from '@/types';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'daily', label: 'Every day' },
  { value: 'weekly', label: 'Some days' },
];

const sorts = [
  { value: 'default', label: 'Default' },
  { value: 'mostDone', label: 'Most done' },
  { value: 'az', label: 'A to Z' },
];

const emptyMessages: Record<string, { title: string; message: string }> = {
  all: { title: 'No habits yet', message: 'Your habits will appear here.' },
  daily: { title: 'No daily habits', message: 'Choose another filter.' },
  weekly: { title: 'No weekly habits', message: 'Choose another filter.' },
};

export default function Index() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const habits = useHabitsStore((state) => state.habits);
  const status = useHabitsStore((state) => state.status);
  const load = useHabitsStore((state) => state.load);
  const refreshHabits = useHabitsStore((state) => state.refresh);
  const deleteHabit = useHabitsStore((state) => state.deleteHabit);
  const scheme = useColorScheme();
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('default');

  async function refresh() {
    setRefreshing(true);
    await refreshHabits();
    setRefreshing(false);
  }

  function confirmDelete(habit: Habit) {
    Alert.alert('Delete habit?', `"${habit.name}" will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteHabit(habit.id),
      },
    ]);
  }

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth =
    (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  let visible = habits;
  if (filter === 'daily') {
    visible = habits.filter((h) => h.days.length === 7);
  }
  if (filter === 'weekly') {
    visible = habits.filter((h) => h.days.length < 7);
  }
  if (sort === 'mostDone') {
    visible = [...visible].sort(
      (a, b) => b.doneDates.length - a.doneDates.length,
    );
  }
  if (sort === 'az') {
    visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
  }

  if (status === 'idle' || status === 'loading') {
    return <ActivityIndicator style={{ flex: 1 }} color={theme.primary} />;
  }

  if (status === 'error') {
    return <ErrorState message="Could not load habits" onRetry={load} />;
  }

  return (
    <FlatList
      key={columns}
      data={visible}
      keyExtractor={(habit) => habit.id}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? { gap: Spacing.md } : undefined}
      renderItem={({ item }) => (
        <HabitCard
          habit={item}
          style={{ width: cardWidth }}
          onPress={() => router.push(`/habit/${item.id}`)}
          onLongPress={() => confirmDelete(item)}
        />
      )}
      refreshing={refreshing}
      onRefresh={refresh}
      ListHeaderComponent={
        <View style={styles.header}>
          <SummaryRow habits={habits} />
          <WeekChart habits={habits} />
          <View style={styles.pickers}>
            <View style={styles.picker}>
              <DropDownPicker
                open={filterOpen}
                setOpen={setFilterOpen}
                value={filter}
                setValue={setFilter}
                items={filters}
                zIndex={2000}
                zIndexInverse={1000}
                dropDownContainerStyle={{ backgroundColor: theme.card, borderColor: theme.border }}
                theme={scheme === 'dark' ? 'DARK' : 'LIGHT'}
                style={{ backgroundColor: theme.card, borderColor: theme.border }}
                textStyle={{ color: theme.text }}
              />
            </View>
            <View style={styles.picker}>
              <DropDownPicker
                open={sortOpen}
                setOpen={setSortOpen}
                value={sort}
                setValue={setSort}
                items={sorts}
                zIndex={1000}
                zIndexInverse={2000}
                dropDownContainerStyle={{ backgroundColor: theme.card, borderColor: theme.border }}
                theme={scheme === 'dark' ? 'DARK' : 'LIGHT'}
                style={{ backgroundColor: theme.card, borderColor: theme.border }}
                textStyle={{ color: theme.text }}
              />
            </View>
          </View>
        </View>
      }
      ListHeaderComponentStyle={{ marginBottom: Spacing.md, zIndex: 10 }}
      ListEmptyComponent={
        <EmptyState
          title={emptyMessages[filter].title}
          message={emptyMessages[filter].message}
        />
      }
      ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      contentContainerStyle={{
        flexGrow: 1,
        padding: Spacing.md,
        paddingBottom: Spacing.md + insets.bottom,
      }}
    />
  );
}

const styles = StyleSheet.create({
  header: { gap: Spacing.sm },
  pickers: { flexDirection: 'row', gap: Spacing.sm, zIndex: 10 },
  picker: { flex: 1 },
});
