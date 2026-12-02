
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
  Stack,
} from 'expo-router';

import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';

import AuthNavigation from '@/components/auth/AuthNavigation';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider
      value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
    >
      <AuthProvider>
        <CartProvider>

          <AnimatedSplashOverlay />

          <AuthNavigation />

          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="cart" />
            <Stack.Screen name="login" />
            <Stack.Screen name="signup" />
            <Stack.Screen
  name="dealer-application"
  options={{ headerShown: true, title: 'Dealer Application' }}
/>
          </Stack>

        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
