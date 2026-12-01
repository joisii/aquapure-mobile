import {
  View,
  Text,
  Image,
} from 'react-native';

import type { CartItem } from '@/context/CartContext';

type OrderSummaryProps = {
  cartItems: CartItem[];
  subtotal: number;
};

export default function OrderSummary({
  cartItems,
  subtotal,
}: OrderSummaryProps) {
  return (
    <View
      style={{
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 14,
        marginBottom: 18,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: '700',
          color: '#0F172A',
          marginBottom: 16,
        }}
      >
        Order Summary
      </Text>

      {cartItems.map((item) => (
        <View
          key={item.id}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <Image
            source={{ uri: item.image }}
            style={{
              width: 55,
              height: 55,
              borderRadius: 8,
              backgroundColor: '#F1F5F9',
            }}
            resizeMode="contain"
          />

          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#1E293B',
              }}
            >
              {item.name}
            </Text>

            <Text
              style={{
                fontSize: 12,
                color: '#64748B',
                marginTop: 4,
              }}
            >
              Quantity: {item.quantity}
            </Text>
          </View>

          <Text style={{ fontWeight: '600', color: '#0F172A' }}>
            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
          </Text>
        </View>
      ))}

      <View
        style={{
          borderTopWidth: 1,
          borderTopColor: '#E2E8F0',
          paddingTop: 14,
          marginTop: 5,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <Text style={{ fontSize: 15, fontWeight: '600' }}>
          Total Amount
        </Text>

        <Text
          style={{
            fontSize: 18,
            fontWeight: '800',
            color: '#087EAA',
          }}
        >
          ₹{subtotal.toLocaleString('en-IN')}
        </Text>
      </View>
    </View>
  );
}