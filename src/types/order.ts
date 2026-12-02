
import type { CartItem } from '@/context/CartContext';
import type { Timestamp } from 'firebase/firestore';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'cod';

export type OrderType = 'customer' | 'dealer';

export type DeliveryDetails = {
  name: string;
  phone: string;
  address: string;
};

export type OrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type CreateOrderData = {
  customerId: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  deliveryAddress: string;
  items: OrderItem[];
  subtotal: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;

  // Dealer order details
  orderType?: OrderType;
  dealerId?: string;
};

export function convertCartToOrderItems(
  cartItems: CartItem[]
): OrderItem[] {
  return cartItems.map((item) => ({
    productId: item.id,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    image: item.image,
  }));
}

export type OrderRecord = CreateOrderData & {
  id: string;
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
};
