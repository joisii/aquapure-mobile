
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCart } from '@/context/CartContext';

import CartProductItem from '@/components/cart/CartProductItem';
import CartSummary from '@/components/cart/CartSummary';

import { styles } from '@/components/cart/CartScreen.styles';

export default function CartScreen() {
  const router = useRouter();

  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    subtotal,
  } = useCart();

 const handleCheckout = () => {
  router.push('/checkout');
};

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Cart</Text>

        <View style={styles.headerPlaceholder} />
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛒</Text>

          <Text style={styles.emptyTitle}>
            Your cart is empty
          </Text>

          <Text style={styles.emptyDescription}>
            Discover our products and add something you like.
          </Text>

          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => router.replace('/')}
          >
            <Text style={styles.shopButtonText}>
              Continue Shopping
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.itemCount}>
            {cartItems.length} different product(s)
          </Text>

          {cartItems.map((item) => (
            <CartProductItem
              key={item.id}
              item={item}
              onIncrease={() =>
                updateQuantity(item.id, item.quantity + 1)
              }
              onDecrease={() =>
                updateQuantity(item.id, item.quantity - 1)
              }
              onRemove={() => removeFromCart(item.id)}
            />
          ))}

          <CartSummary
            subtotal={subtotal}
            onCheckout={handleCheckout}
          />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
