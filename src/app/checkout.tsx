import { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { useRouter } from 'expo-router';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

import DeliveryForm from '@/components/checkout/DeliveryForm';
import OrderSummary from '@/components/checkout/OrderSummary';

import { createOrder } from '@/services/order.service';

import {
  convertCartToOrderItems,
} from '@/types/order';

import type { DeliveryDetails } from '@/types/order';

import { styles } from '@/components/checkout/CheckoutScreen.styles';

export default function CheckoutScreen() {
  const router = useRouter();

  const { user } = useAuth();

  const {
    cartItems,
    subtotal,
    clearCart,
  } = useCart();

  const [deliveryDetails, setDeliveryDetails] =
    useState<DeliveryDetails>({
      name: user?.displayName ?? '',
      phone: '',
      address: '',
    });

  const [placingOrder, setPlacingOrder] = useState(false);

  const handlePlaceOrder = async () => {
    // Check whether the customer is logged in.
    if (!user) {
      Alert.alert('Login Required', 'Please log in to continue.');
      return;
    }

    // Prevent an empty order.
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Please add products first.');
      return;
    }

    // Validate customer information.
    if (
      !deliveryDetails.name.trim() ||
      !deliveryDetails.phone.trim() ||
      !deliveryDetails.address.trim()
    ) {
      Alert.alert(
        'Missing Information',
        'Please fill in all delivery details.'
      );
      return;
    }

    if (!/^\d{10}$/.test(deliveryDetails.phone.trim())) {
      Alert.alert(
        'Invalid Phone Number',
        'Please enter a valid 10-digit phone number.'
      );
      return;
    }

    try {
      setPlacingOrder(true);

      // Prepare the order information.
      const orderData = {
        customerId: user.uid,
        customerName: deliveryDetails.name.trim(),
        customerEmail: user.email ?? '',
        phone: deliveryDetails.phone.trim(),
        deliveryAddress: deliveryDetails.address.trim(),
        items: convertCartToOrderItems(cartItems),
        subtotal,
        total: subtotal,
        paymentMethod: 'cod' as const,
        status: 'pending' as const,
      };

      // Save the order in Firestore.
      const orderId = await createOrder(orderData);

      // Clear the cart only after successful saving.
      clearCart();

      Alert.alert(
        'Order Placed Successfully!',
        `Your order has been placed.\nOrder ID: ${orderId}`,
        [
          {
            text: 'Continue Shopping',
            onPress: () => router.replace('/(tabs)'),
          },
        ]
      );

    } catch (error) {
      console.error('Order placement failed:', error);

      Alert.alert(
        'Order Failed',
        'Unable to place your order. Please try again.'
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backButton}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Checkout
          </Text>

          <View style={{ width: 30 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <DeliveryForm
            details={deliveryDetails}
            onChange={setDeliveryDetails}
          />

          <OrderSummary
            cartItems={cartItems}
            subtotal={subtotal}
          />

          <View style={styles.paymentContainer}>
            <Text style={styles.paymentTitle}>
              Payment Method
            </Text>

            <View style={styles.paymentOption}>
              <Text style={styles.paymentIcon}>💵</Text>

              <View style={{ flex: 1 }}>
                <Text style={styles.paymentName}>
                  Cash on Delivery
                </Text>

                <Text style={styles.paymentDescription}>
                  Pay when your order arrives.
                </Text>
              </View>

              <Text style={styles.selectedText}>
                Selected ✓
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.placeOrderButton,
              placingOrder && styles.disabledButton,
            ]}
            onPress={handlePlaceOrder}
            disabled={placingOrder || cartItems.length === 0}
          >
            {placingOrder ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.placeOrderText}>
                Place Order · ₹{subtotal.toLocaleString('en-IN')}
              </Text>
            )}
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}