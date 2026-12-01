
import {
  collection,
  getDocs,
  query,
  where,
} from 'firebase/firestore';

import { db } from '@/config/firebase';
import type { Product } from '@/types/product';

// Fetch all active products from Firestore
export async function getProducts(): Promise<Product[]> {
  try {
    // Reference the products collection
    const productsRef = collection(db, 'products');

    // Only retrieve products that are active
    const productsQuery = query(
      productsRef,
      where('active', '==', true)
    );

    // Execute the query
    const snapshot = await getDocs(productsQuery);

    // Convert Firestore documents into normal JavaScript objects
    const products: Product[] = snapshot.docs.map((document) => {
      const data = document.data();

      return {
        id: document.id,
        name: data.name,
        description: data.description,
        price: data.price,
        category: data.category,
        stock: data.stock,
        image: data.image,
        active: data.active,
      };
    });

    return products;

  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}
