import { ActivityIndicator, Pressable, Text } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import EmptyState from '@/components/EmptyState';
import HabitForm from '@/components/HabitForm';
import { useCloseModal } from '@/hooks/use-close-modal';
import { useTheme } from '@/hooks/use-theme';
import { useHabit, useHabitsStore } from '@/store/habits';
import { toFormValues, toHabitData } from '@/utils/habit-form';
import type { HabitFormValues } from '@/utils/habit-form';

export default function EditHabit() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const close = useCloseModal();
  const habit = useHabit(id);
  const status = useHabitsStore((state) => state.status);
  const updateHabit = useHabitsStore((state) => state.updateHabit);

  async function save(values: HabitFormValues) {
    await updateHabit(id, toHabitData(values));
    close();
  }

  const cancel = (
    <Stack.Screen
      options={{
        headerLeft: () => (
          <Pressable onPress={close} style={{ marginRight: 16 }}>
            <Text style={{ color: theme.primary, fontSize: 16 }}>Cancel</Text>
          </Pressable>
        ),
      }}
    />
  );

  if (status === 'idle' || status === 'loading') {
    return (
      <>
        {cancel}
        <ActivityIndicator style={{ flex: 1 }} color={theme.primary} />
      </>
    );
  }

  if (!habit) {
    return (
      <>
        {cancel}
        <EmptyState
          title="Habit not found"
          message="This habit does not exist or was removed."
        />
      </>
    );
  }

  return (
    <>
      {cancel}
      <HabitForm
        initialValues={toFormValues(habit)}
        submitLabel="Save changes"
        onSubmit={save}
      />
    </>
  );
}
