
import { useEffect } from 'react';

import {
  useRouter,
  useSegments,
  useRootNavigationState,
} from 'expo-router';

import { useAuth } from '@/context/AuthContext';

export default function AuthNavigation() {
  // Get the current customer's authentication information
  const { user, loading } = useAuth();

  // Get the navigation functions
  const router = useRouter();

  // Get the current route
  const segments = useSegments();

  // Check whether Expo Router has initialized
  const navigationState = useRootNavigationState();

  useEffect(() => {
    // Wait until Firebase finishes checking authentication
    if (loading) return;

    // Wait until the navigation system is ready
    if (!navigationState?.key) return;

    // Check whether the customer is on Login or Signup
    const isAuthScreen =
      segments[0] === 'login' ||
      segments[0] === 'signup';

    // If the customer is NOT logged in
    if (!user && !isAuthScreen) {
      router.replace('/login');
    }

    // If the customer IS logged in
    // prevent them from returning to Login or Signup
    if (user && isAuthScreen) {
      router.replace('/(tabs)');
    }

  }, [user, loading, segments, navigationState?.key]);

  // This component only controls navigation
  return null;
}
