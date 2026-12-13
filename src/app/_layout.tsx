import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';
import { useHabitsStore } from '@/store/habits';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();
  const base = useColorScheme() === 'dark' ? DarkTheme : DefaultTheme;
  const navTheme = { ...base, colors: { ...base.colors, background: theme.background } };
  const load = useHabitsStore((state) => state.load);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <ThemeProvider value={navTheme}>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: 'About Streak' }} />
        <Stack.Screen
          name="add-habit"
          options={{ presentation: 'modal', title: 'New habit' }}
        />
        <Stack.Screen
          name="edit-habit/[id]"
          options={{ presentation: 'modal', title: 'Edit habit' }}
        />
      </Stack>
    </ThemeProvider>
  );
}
