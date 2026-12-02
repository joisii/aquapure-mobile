
import {
  addDoc,
  collection,
  onSnapshot,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '@/config/firebase';

export type ServiceBooking = {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  serviceType: string;
  productModel: string;
  address: string;
  preferredDate: string;
  description: string;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'rejected';
  createdAt?: any;
};

export type ServiceBookingInput = Omit<
  ServiceBooking,
  'id' | 'createdAt'
>;

export async function createServiceBooking(
  data: ServiceBookingInput
) {
  return addDoc(collection(db, 'serviceBookings'), {
    ...data,
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export function subscribeToMyServiceBookings(
  customerId: string,
  callback: (bookings: ServiceBooking[]) => void,
  onError: (error: Error) => void
) {
  const bookingsQuery = query(
    collection(db, 'serviceBookings'),
    where('customerId', '==', customerId),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(
    bookingsQuery,
    (snapshot) => {
      const bookings = snapshot.docs.map((item) => ({
        ...item.data(),
        id: item.id,
      })) as ServiceBooking[];

      callback(bookings);
    },
    onError
  );
}
