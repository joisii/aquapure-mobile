
import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { Alert } from 'react-native';

import { useAuth } from '@/context/AuthContext';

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
import { getDealerPrices } from '@/services/dealerPricing.service';

import type { Product } from '@/types/product';

export default function HomeScreen() {
  // Stores products received from Firestore
  const [products, setProducts] = useState<Product[]>([]);

  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);

  // Tracks product loading state
  const [loading, setLoading] = useState(true);

  // Stores product-fetching errors
  const [error, setError] = useState<string | null>(null);

  // Get authentication state and user role
  const {
    role,
    loading: authLoading,
    logout,
  } = useAuth();

  // Identify whether the logged-in user is a Dealer
  const isDealer = role === 'dealer';

  // Logout handler
  const handleLogout = async () => {
    try {
      await logout();

      Alert.alert(
        'Success',
        'You have been logged out.'
      );
    } catch (error: any) {
      Alert.alert(
        'Logout failed',
        error.message || 'Something went wrong.'
      );
    }
  };

  // Fetch products after authentication is ready
  useEffect(() => {
    if (authLoading) {
      return;
    }

    async function fetchProducts() {
      try {
        setLoading(true);
        setError(null);

        // Fetch regular product information
        const fetchedProducts = await getProducts();

        // Fetch wholesale prices only for Dealers
        if (role === 'dealer') {
          const dealerPrices = await getDealerPrices();

          const updatedProducts = fetchedProducts.map(
            (product) => ({
              ...product,
              dealerPrice: dealerPrices[product.id],
            })
          );

          setProducts(updatedProducts);
        } else {
          // Customers continue to see regular product data
          setProducts(fetchedProducts);
        }
      } catch (err) {
        console.error(
          'Failed to load products:',
          err
        );

        setError(
          'Unable to load products. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [role, authLoading]);

  // Retry fetching products
  const handleRetry = async () => {
    try {
      setLoading(true);
      setError(null);

      const fetchedProducts = await getProducts();

      if (role === 'dealer') {
        const dealerPrices = await getDealerPrices();

        const updatedProducts = fetchedProducts.map(
          (product) => ({
            ...product,
            dealerPrice: dealerPrices[product.id],
          })
        );

        setProducts(updatedProducts);
      } else {
        setProducts(fetchedProducts);
      }
    } catch (err) {
      console.error(
        'Failed to load products:',
        err
      );

      setError(
        'Unable to load products. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Filter products by selected category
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
          return [
            'spares',
            'spare',
            'spare parts',
            'spare part',
          ].includes(productCategory);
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

        {/* Dealer Account Indicator */}
        {isDealer && (
          <View style={styles.dealerBanner}>
            <Text style={styles.dealerTitle}>
              ✓ Dealer Account
            </Text>

            <Text style={styles.dealerSubtitle}>
              You are viewing wholesale product prices.
            </Text>
          </View>
        )}

        {/* My Orders */}
        <TouchableOpacity
          style={styles.navigationButton}
          onPress={() => router.push('/orders')}
        >
          <Text style={styles.navigationButtonText}>
            📦 My Orders
          </Text>
        </TouchableOpacity>

        {/* My Profile */}
        <TouchableOpacity
          style={styles.navigationButton}
          onPress={() => router.push('/profile')}
        >
          <Text style={styles.navigationButtonText}>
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

        {/* Product loading, error, and display states */}
        {authLoading || loading ? (
          <View style={styles.messageContainer}>
            <ActivityIndicator
              size="large"
              color="#087EAA"
            />

            <Text style={styles.messageText}>
              Loading products...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.messageContainer}>
            <Text style={styles.errorText}>
              {error}
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={handleRetry}
            >
              <Text style={styles.retryButtonText}>
                Try Again
              </Text>
            </TouchableOpacity>
          </View>
        ) : filteredProducts.length === 0 ? (
          <View style={styles.messageContainer}>
            <Text style={styles.messageText}>
              No products available in this category.
            </Text>
          </View>
        ) : (
          <ProductSection
            products={filteredProducts}
          />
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

  // Dealer Account Banner
  dealerBanner: {
    backgroundColor: '#E0F2FE',
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 10,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#7DD3FC',
  },

  dealerTitle: {
    color: '#0369A1',
    fontSize: 16,
    fontWeight: '700',
  },

  dealerSubtitle: {
    color: '#075985',
    fontSize: 12,
    marginTop: 4,
  },

  navigationButton: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 10,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE8F0',
  },

  navigationButtonText: {
    color: '#087EAA',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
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
