import { useEffect, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import { useRouter } from 'expo-router';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/context/AuthContext';

import { getMyOrders } from '@/services/order.service';

import type { OrderRecord } from '@/types/order';

import OrderCard from '@/components/orders/OrderCard';

import { styles } from '@/components/orders/OrdersScreen.styles';

export default function OrdersScreen() {
  const router = useRouter();

  const { user } = useAuth();

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchOrders = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setError(false);

      const customerOrders = await getMyOrders(user.uid);

      setOrders(customerOrders);
    } catch (err) {
      console.error('Failed to load orders:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [user?.uid]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          My Orders
        </Text>

        <View style={{ width: 30 }} />
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#087EAA" />
          <Text style={styles.message}>
            Loading your orders...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>
            Unable to load your orders.
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={fetchOrders}
          >
            <Text style={styles.retryButtonText}>
              Try Again
            </Text>
          </TouchableOpacity>
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyIcon}>📦</Text>

          <Text style={styles.emptyTitle}>
            No orders yet
          </Text>

          <Text style={styles.message}>
            Your orders will appear here after checkout.
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => router.replace('/')}
          >
            <Text style={styles.retryButtonText}>
              Start Shopping
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.orderCount}>
            {orders.length} order(s) found
          </Text>

          {orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
            />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}