
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { useAuth } from '@/context/AuthContext';
import {
  ServiceBooking,
  subscribeToMyServiceBookings,
} from '@/services/serviceBooking.service';
import { styles } from '@/components/MyServices.styles';

export default function MyServicesScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [bookings, setBookings] = useState<ServiceBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const unsubscribe = subscribeToMyServiceBookings(
      user.uid,
      (data) => {
        setBookings(data);
        setLoading(false);
      },
      (err) => {
        console.error('My services error:', err);
        setError('Unable to load your service requests.');
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user]);

  const formatDate = (date?: any) => {
    if (!date?.toDate) return 'Recently submitted';
    return date.toDate().toLocaleDateString('en-IN');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Service Requests</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity
          style={styles.newButton}
          onPress={() => router.push('/service-booking')}
        >
          <Text style={styles.newButtonText}>+ Book a New Service</Text>
        </TouchableOpacity>

        {loading && (
          <ActivityIndicator
            size="large"
            color="#0878C9"
            style={{ marginTop: 35 }}
          />
        )}

        {!!error && <Text style={styles.error}>{error}</Text>}

        {!loading && !error && bookings.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No service requests yet</Text>
            <Text style={styles.emptyText}>
              Your service bookings will appear here.
            </Text>
          </View>
        )}

        {bookings.map((booking) => (
          <View key={booking.id} style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.serviceType}>{booking.serviceType}</Text>
              <Text style={styles.status}>{booking.status}</Text>
            </View>

            <Text style={styles.product}>{booking.productModel}</Text>
            <Text style={styles.detail}>
              Preferred date: {booking.preferredDate}
            </Text>
            <Text style={styles.detail}>
              Submitted: {formatDate(booking.createdAt)}
            </Text>
            <Text style={styles.detail}>Address: {booking.address}</Text>
            <Text style={styles.description}>{booking.description}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
