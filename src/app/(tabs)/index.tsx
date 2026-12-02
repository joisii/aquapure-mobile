
import { useEffect, useState } from 'react';
import { router } from 'expo-router';

import { useAuth } from '@/context/AuthContext';
import { Alert } from 'react-native';

import {
  ScrollView,
  StyleSheet,
  StatusBar,
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import HomeHeader from '@/components/home/HomeHeader';
import SearchBar from '@/components/home/SearchBar';
import PromoBanner from '@/components/home/PromoBanner';
import CategorySection from '@/components/home/CategorySection';
import ProductSection from '@/components/home/ProductSection';

import { categories } from '@/data/homeData';
import { getProducts } from '@/services/product.service';

import type { Product } from '@/types/product';

export default function HomeScreen() {
  // Stores the products received from Firestore
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Tracks whether products are currently being fetched
  const [loading, setLoading] = useState(true);

  // Stores an error message if fetching products fails
  const [error, setError] = useState<string | null>(null);
  const { user, logout } = useAuth();

const handleLogout = async () => {
  try {
    await logout();
    Alert.alert('Success', 'You have been logged out.');
  } catch (error: any) {
    Alert.alert('Logout failed', error.message);
  }
};

  // Fetch products when the Home screen first loads
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError(null);

        // Get products from Firestore
        const fetchedProducts = await getProducts();

        // Save the received products in React state
        setProducts(fetchedProducts);
      } catch (err) {
        console.error('Failed to load products:', err);
        setError('Unable to load products. Please try again.');
      } finally {
        // Stop showing the loading indicator
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Retry fetching products if an error occurs
  const handleRetry = async () => {
    try {
      setLoading(true);
      setError(null);

      const fetchedProducts = await getProducts();

      setProducts(fetchedProducts);
    } catch (err) {
      console.error('Failed to load products:', err);
      setError('Unable to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = selectedCategory
  ? products.filter((product) => {
      const productCategory = product.category
        .trim()
        .toLowerCase()
        .replace(/[_-]+/g, ' ')
        .replace(/\s+/g, ' ');

      const selected = selectedCategory
        .trim()
        .toLowerCase();

      if (selected === 'spare parts') {
        return ['spares', 'spare', 'spare parts', 'spare part']
          .includes(productCategory);
      }

      return (
        productCategory === selected ||
        productCategory === selected.slice(0, -1)
      );
    })
  : products;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <HomeHeader />
       <TouchableOpacity
  style={{
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 10,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE8F0',
  }}
  onPress={() => router.push('/orders')}
>
  <Text
    style={{
      color: '#087EAA',
      fontSize: 15,
      fontWeight: '700',
      textAlign: 'center',
    }}
  >
    📦 My Orders
  </Text>
</TouchableOpacity>

<TouchableOpacity
  style={{
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE8F0',
  }}
  onPress={() => router.push('/profile')}
>
  <Text
    style={{
      color: '#087EAA',
      fontSize: 15,
      fontWeight: '700',
      textAlign: 'center',
    }}
  >
    👤 My Profile
  </Text>
</TouchableOpacity>

        <SearchBar />

        <PromoBanner />

        <CategorySection
  categories={categories}
  selectedCategory={selectedCategory}
  onCategoryPress={setSelectedCategory}
/>

        {loading ? (
          <View style={styles.messageContainer}>
            <ActivityIndicator size="large" color="#087EAA" />
            <Text style={styles.messageText}>
              Loading products...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.messageContainer}>
            <Text style={styles.errorText}>{error}</Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={handleRetry}
            >
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
) : filteredProducts.length === 0 ? (
            <View style={styles.messageContainer}>
            <Text style={styles.messageText}>
  No products available in this category.
</Text>
          </View>
        ) : (
         <ProductSection products={filteredProducts} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9FC',
  },

  messageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 35,
    paddingHorizontal: 20,
  },

  messageText: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 12,
  },

  errorText: {
    color: '#DC2626',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 15,
  },

  retryButton: {
    backgroundColor: '#087EAA',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },

  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
