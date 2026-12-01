
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

import { useCart } from '@/context/CartContext';
import { styles } from './HomeHeader.styles';

export default function HomeHeader() {
  const { totalQuantity } = useCart();
  const router = useRouter();

  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.brand}>AquaPure</Text>
        <Text style={styles.subtitle}>Pure water. Healthy life.</Text>
      </View>

      <TouchableOpacity
        style={styles.cartButton}
        onPress={() => router.push('/cart')}
      >
        <Text style={styles.cartIcon}>🛒</Text>

        {totalQuantity > 0 && (
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>
              {totalQuantity}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}
