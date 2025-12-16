import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { BudgetsProvider } from '@/hooks/use-budgets';
import { ProfileProvider } from '@/hooks/use-profile';
import { CurrencyProvider } from '@/hooks/use-currency';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <CurrencyProvider>
      <ProfileProvider>
        <BudgetsProvider>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            {/* Make the splash route the entry point so it renders on launch */}
            <Stack initialRouteName="screens/SplashScreen" screenOptions={{ headerShown: false }}>
              <Stack.Screen name="screens/SplashScreen" />
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal', headerShown: true }} />
            </Stack>
            <StatusBar style="auto" />
          </ThemeProvider>
        </BudgetsProvider>
      </ProfileProvider>
    </CurrencyProvider>
  );
}
