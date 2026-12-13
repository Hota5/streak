import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FilterChip from '@/components/FilterChip';
import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { categories } from '@/types';
import { dayNames } from '@/utils/dates';
import type { HabitFormValues } from '@/utils/habit-form';
import { validateHabit } from '@/utils/validate-habit';

type HabitFormProps = {
  initialValues: HabitFormValues;
  submitLabel: string;
  onSubmit: (values: HabitFormValues) => Promise<void>;
};

export default function HabitForm({
  initialValues,
  submitLabel,
  onSubmit,
}: HabitFormProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const errors = validateHabit(values);
  const show = submitted ? errors : {};

  function set<K extends keyof HabitFormValues>(
    key: K,
    value: HabitFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function toggleDay(index: number) {
    setValues((v) => ({
      ...v,
      days: v.days.includes(index)
        ? v.days.filter((d) => d !== index)
        : [...v.days, index],
    }));
  }

  async function save() {
    setSubmitted(true);
    if (saving || Object.keys(errors).length > 0) return;
    setSaving(true);
    try {
      await onSubmit(values);
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={{ flex: 1 }}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Spacing.lg + insets.bottom },
        ]}
      >
        <FormField
          label="Name"
          placeholder="Drink water"
          value={values.name}
          onChangeText={(text) => set('name', text)}
          error={show.name}
          autoCapitalize="sentences"
          returnKeyType="done"
        />

        <View style={styles.categoryBox}>
          <Text style={[styles.label, { color: theme.text }]}>Days</Text>
          <View style={styles.chips}>
            {dayNames.map((name, index) => (
              <FilterChip
                key={name}
                label={name}
                selected={values.days.includes(index)}
                onPress={() => toggleDay(index)}
              />
            ))}
          </View>
          {show.days ? (
            <Text style={[styles.error, { color: theme.danger }]}>
              {show.days}
            </Text>
          ) : null}
        </View>

        <View style={styles.categoryBox}>
          <Text style={[styles.label, { color: theme.text }]}>Category</Text>
          <View style={styles.chips}>
            {categories.map((c) => (
              <FilterChip
                key={c}
                label={c}
                selected={values.category === c}
                onPress={() => set('category', c)}
              />
            ))}
          </View>
          {show.category ? (
            <Text style={[styles.error, { color: theme.danger }]}>
              {show.category}
            </Text>
          ) : null}
        </View>

        <Pressable
          onPress={save}
          disabled={saving}
          accessibilityRole="button"
          style={[styles.button, { backgroundColor: theme.primary }]}
        >
          {saving ? (
            <ActivityIndicator color={theme.onPrimary} />
          ) : (
            <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
              {submitLabel}
            </Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: Spacing.md,
    gap: Spacing.md,
  },
  categoryBox: { gap: Spacing.xs },
  label: { fontSize: FontSize.body, fontWeight: 'bold' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  error: { fontSize: FontSize.small },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
  },
  buttonText: { fontSize: FontSize.body, fontWeight: 'bold' },
});
