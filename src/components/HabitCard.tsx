import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import type { Habit } from '@/types';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { today } from '@/utils/dates';

type HabitCardProps = {
  habit: Habit;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  onLongPress?: () => void;
};

export default function HabitCard({
  habit,
  style,
  onPress,
  onLongPress,
}: HabitCardProps) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel={`${habit.name}, ${habit.days.length} days per week, ${habit.doneDates.length} days done`}
      accessibilityHint="Opens the habit. Long press to delete"
      android_ripple={{ color: theme.border }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        pressed && styles.pressed,
        style,
      ]}
    >
      <View style={styles.top}>
        <Text style={[styles.title, { color: theme.text }]}>{habit.name}</Text>
        <Text
          style={[
            styles.badge,
            { backgroundColor: theme.primary, color: theme.onPrimary },
          ]}
        >
          {habit.days.length}x / week
        </Text>
      </View>
      <Text style={{ color: theme.muted }}>
        {habit.doneDates.length} {habit.doneDates.length === 1 ? 'day' : 'days'} done
        {habit.doneDates.includes(today()) ? ', done today' : ''}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.md,
    gap: Spacing.xs,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  pressed: { opacity: 0.6 },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  title: { flexShrink: 1, fontSize: FontSize.title, fontWeight: 'bold' },
  badge: {
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.pill,
    fontSize: FontSize.small,
    fontWeight: 'bold',
  },
});
