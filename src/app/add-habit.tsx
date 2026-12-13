import { Pressable, Text } from 'react-native';
import { Stack } from 'expo-router';
import HabitForm from '@/components/HabitForm';
import { useCloseModal } from '@/hooks/use-close-modal';
import { useTheme } from '@/hooks/use-theme';
import { useHabitsStore } from '@/store/habits';
import { emptyHabitForm, toHabitData } from '@/utils/habit-form';
import type { HabitFormValues } from '@/utils/habit-form';

export default function AddHabit() {
  const theme = useTheme();
  const close = useCloseModal();
  const addHabit = useHabitsStore((state) => state.addHabit);

  async function create(values: HabitFormValues) {
    await addHabit(toHabitData(values));
    close();
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close} style={{ marginRight: 16 }}>
              <Text style={{ color: theme.primary, fontSize: 16 }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />
      <HabitForm
        initialValues={emptyHabitForm}
        submitLabel="Add habit"
        onSubmit={create}
      />
    </>
  );
}
