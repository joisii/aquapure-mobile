
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/config/firebase';

// Get all wholesale prices from Firestore
export async function getDealerPrices(): Promise<Record<string, number>> {
  const snapshot = await getDocs(collection(db, 'dealerPricing'));

  const prices: Record<string, number> = {};

  snapshot.forEach((document) => {
    const data = document.data();

    if (typeof data.dealerPrice === 'number') {
      prices[document.id] = data.dealerPrice;
    }
  });

  return prices;
}
