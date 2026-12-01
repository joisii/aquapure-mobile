import {
  addDoc,
  collection,
  serverTimestamp,
  getDocs,
  query,
  where,
} from 'firebase/firestore';

import type { OrderRecord } from '@/types/order';

import { db } from '@/config/firebase';

import type { CreateOrderData } from '@/types/order';

export async function createOrder(orderData: CreateOrderData) {
  try {
    const orderRef = await addDoc(
      collection(db, 'orders'),
      {
        ...orderData,
        paymentStatus: 'unpaid',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }
    );

    return orderRef.id;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
}

export async function getMyOrders(customerId: string) {
  try {
    const ordersQuery = query(
      collection(db, 'orders'),
      where('customerId', '==', customerId)
    );

    const snapshot = await getDocs(ordersQuery);

    const orders: OrderRecord[] = snapshot.docs.map((orderDoc) => ({
      ...orderDoc.data(),
      id: orderDoc.id,
    }) as OrderRecord);

    // Show the newest orders first.
    orders.sort((a, b) => {
      const dateA = a.createdAt?.toMillis() ?? 0;
      const dateB = b.createdAt?.toMillis() ?? 0;

      return dateB - dateA;
    });

    return orders;
  } catch (error) {
    console.error('Error fetching customer orders:', error);
    throw error;
  }
}