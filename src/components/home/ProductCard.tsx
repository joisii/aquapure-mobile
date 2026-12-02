
import { View, Text, Image, TouchableOpacity } from 'react-native';

import type { Product } from '@/types/product';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

import { styles } from './ProductCard.styles';

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();
  const { role } = useAuth();

  const isDealer = role === 'dealer';

  const displayedPrice = isDealer
    ? product.dealerPrice
    : product.price;

  const canAddToCart =
    typeof displayedPrice === 'number';

  const formattedPrice = canAddToCart
    ? displayedPrice.toLocaleString('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      })
    : 'Dealer price not set';

  const handleAddToCart = () => {
    if (!canAddToCart) return;

    // Store the correct price in the cart
    addToCart({
      ...product,
      price: displayedPrice,
    });
  };

  return (
    <View style={styles.productCard}>
      <Image
        source={{ uri: product.image }}
        style={styles.productImage}
        resizeMode="contain"
      />

      <Text style={styles.productName}>
        {product.name}
      </Text>

      <Text style={styles.productDescription}>
        {product.description}
      </Text>

      <View style={styles.productFooter}>
        <View>
          <Text style={styles.productPrice}>
            {formattedPrice}
          </Text>

          {isDealer && (
            <Text style={{ color: '#087EAA', fontSize: 11 }}>
              Wholesale Price
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={[
            styles.addButton,
            !canAddToCart && { opacity: 0.4 },
          ]}
          disabled={!canAddToCart}
          onPress={handleAddToCart}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
