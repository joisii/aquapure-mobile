
import { View, Text, TouchableOpacity } from 'react-native';

import { styles } from './CartSummary.styles';

type Props = {
  subtotal: number;
  onCheckout: () => void;
};

export default function CartSummary({
  subtotal,
  onCheckout,
}: Props) {
  const formattedTotal = subtotal.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Order Summary</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Subtotal</Text>
        <Text style={styles.value}>{formattedTotal}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Delivery</Text>
        <Text style={styles.delivery}>Calculated at checkout</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{formattedTotal}</Text>
      </View>

      <TouchableOpacity
        style={styles.checkoutButton}
        onPress={onCheckout}
      >
        <Text style={styles.checkoutText}>
          Proceed to Checkout →
        </Text>
      </TouchableOpacity>
    </View>
  );
}
