import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { useState } from 'react';
import { useRouter } from 'expo-router';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/context/AuthContext';

import { styles } from '@/components/profile/ProfileScreen.styles';

export default function ProfileScreen() {
  const router = useRouter();

  const { user, logout } = useAuth();

  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoggingOut(true);
              await logout();

              // AuthNavigation will automatically redirect
              // the user to the Login screen.
            } catch (error) {
              console.error('Logout failed:', error);

              Alert.alert(
                'Logout Failed',
                'Something went wrong. Please try again.'
              );
            } finally {
              setLoggingOut(false);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Profile</Text>

        <View style={{ width: 30 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.displayName?.charAt(0).toUpperCase() ||
                user?.email?.charAt(0).toUpperCase() ||
                'U'}
            </Text>
          </View>

          <Text style={styles.name}>
            {user?.displayName || 'AquaPure Customer'}
          </Text>

          <Text style={styles.email}>
            {user?.email}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => router.push('/orders')}
        >
          <Text style={styles.menuIcon}>📦</Text>

          <Text style={styles.menuText}>
            My Orders
          </Text>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

<TouchableOpacity
  style={styles.menuItem}
  onPress={() => router.push('/service-booking')}
>
  <Text style={styles.menuIcon}>🛠️</Text>
  <Text style={styles.menuText}>Book a Service</Text>
  <Text style={styles.arrow}>›</Text>
</TouchableOpacity>

<TouchableOpacity
  style={styles.menuItem}
  onPress={() => router.push('/my-services')}
>
  <Text style={styles.menuIcon}>📋</Text>
  <Text style={styles.menuText}>My Service Requests</Text>
  <Text style={styles.arrow}>›</Text>
</TouchableOpacity>


<TouchableOpacity
  style={styles.menuItem}
  onPress={() => router.push('/dealer-application')}
>
  <Text style={styles.menuIcon}>🏪</Text>

  <Text style={styles.menuText}>
    Become a Dealer
  </Text>

  <Text style={styles.arrow}>›</Text>
</TouchableOpacity>


        <TouchableOpacity
          style={[
            styles.logoutButton,
            loggingOut && styles.disabledButton,
          ]}
          onPress={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.logoutText}>
              Logout
            </Text>
          )}
        </TouchableOpacity>

        <Text style={styles.footer}>
          AquaPure · Your trusted water care partner
        </Text>
      </View>
    </SafeAreaView>
  );
}