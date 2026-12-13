import { Link, Stack } from 'expo-router';
import { View } from 'react-native';
import { Spacing } from '@/constants/theme';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function HabitsLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();
  const link = { color: theme.primary, fontSize: 16 };

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'My habits',
          headerRight: () => (
            <View style={{ flexDirection: 'row', gap: Spacing.md }}>
              <Link href="/about" style={link}>
                About
              </Link>
              <Link href="/add-habit" style={[link, { fontWeight: '600' }]}>
                Add
              </Link>
            </View>
          ),
        }}
      />
      <Stack.Screen name="habit/[id]" options={{ title: '' }} />
    </Stack>
  );
}
