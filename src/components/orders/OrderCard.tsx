import {
  View,
  Text,
  Image,
} from 'react-native';

import type { OrderRecord } from '@/types/order';

import { styles } from './OrderCard.styles';

type OrderCardProps = {
  order: OrderRecord;
};

export default function OrderCard({ order }: OrderCardProps) {
  const orderDate = order.createdAt
    ? order.createdAt.toDate().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : 'Date unavailable';

  const statusColor =
    order.status === 'delivered'
      ? '#16A34A'
      : order.status === 'cancelled'
      ? '#DC2626'
      : '#087EAA';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.orderIdLabel}>Order ID</Text>
          <Text style={styles.orderId}>
            {order.id}
          </Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            { backgroundColor: statusColor },
          ]}
        >
          <Text style={styles.statusText}>
            {order.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <Text style={styles.date}>
        Ordered on: {orderDate}
      </Text>

      <View style={styles.divider} />

      {order.items.map((item, index) => (
        <View
          key={`${item.productId}-${index}`}
          style={styles.productRow}
        >
          <Image
            source={{ uri: item.image }}
            style={styles.productImage}
            resizeMode="contain"
          />

          <View style={styles.productInfo}>
            <Text style={styles.productName}>
              {item.name}
            </Text>

            <Text style={styles.quantity}>
              Quantity: {item.quantity}
            </Text>
          </View>

          <Text style={styles.productPrice}>
            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
          </Text>
        </View>
      ))}

      <View style={styles.divider} />

      <View style={styles.footer}>
        <Text style={styles.paymentMethod}>
          Cash on Delivery
        </Text>

        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total</Text>

          <Text style={styles.totalAmount}>
            ₹{order.total.toLocaleString('en-IN')}
          </Text>
        </View>
      </View>
    </View>
  );
}