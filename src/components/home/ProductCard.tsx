
import { View, Text, Image, TouchableOpacity } from 'react-native';

import type { Product } from '@/types/product';
import { useCart } from '@/context/CartContext';

import { styles } from './ProductCard.styles';

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();

  const formattedPrice = product.price.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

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
        <Text style={styles.productPrice}>
          {formattedPrice}
        </Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => addToCart(product)}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
