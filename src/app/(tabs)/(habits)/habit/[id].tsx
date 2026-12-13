import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import HabitDetails from '@/components/HabitDetails';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useHabit, useHabitsStore } from '@/store/habits';
import { today } from '@/utils/dates';

export default function HabitDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const habit = useHabit(id);
  const status = useHabitsStore((state) => state.status);
  const toggleDone = useHabitsStore((state) => state.toggleDone);
  const deleteHabit = useHabitsStore((state) => state.deleteHabit);

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  function confirmDelete() {
    Alert.alert('Delete habit?', `"${habit?.name}" will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteHabit(id);
          goBack();
        },
      },
    ]);
  }

  if (status === 'idle' || status === 'loading') {
    return <ActivityIndicator style={{ flex: 1 }} color={theme.primary} />;
  }

  if (!habit) {
    return (
      <EmptyState
        title="Habit not found"
        message="This habit does not exist or was removed."
      />
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Link
              href={`/edit-habit/${habit.id}`}
              style={{ color: theme.primary, fontSize: 16 }}
            >
              Edit
            </Link>
          ),
        }}
      />
      <ScrollView
        contentContainerStyle={{ paddingBottom: Spacing.md + insets.bottom }}
      >
        <HabitDetails habit={habit} />
        <View style={styles.footer}>
          <Pressable
            onPress={() => toggleDone(habit.id)}
            style={[styles.button, { backgroundColor: theme.primary, borderColor: theme.primary }]}
          >
            <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
              {habit.doneDates.includes(today())
                ? 'Done today (tap to undo)'
                : 'Mark done today'}
            </Text>
          </Pressable>
          <Pressable
            onPress={confirmDelete}
            style={[styles.button, { borderColor: theme.danger }]}
          >
            <Text style={[styles.buttonText, { color: theme.danger }]}>
              Delete habit
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  footer: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  button: {
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  buttonText: { fontSize: FontSize.body, fontWeight: 'bold' },
});
