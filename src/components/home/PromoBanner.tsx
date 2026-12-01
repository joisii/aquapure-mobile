
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function PromoBanner() {
  return (
    <View style={styles.banner}>
      <View style={styles.bannerContent}>
        <Text style={styles.bannerLabel}>
          PURE WATER, BETTER LIFE
        </Text>

        <Text style={styles.bannerTitle}>
          Find the perfect{'\n'}water purifier
        </Text>

        <Text style={styles.bannerDescription}>
          Discover trusted water purification solutions.
        </Text>

        <TouchableOpacity style={styles.shopButton}>
          <Text style={styles.shopButtonText}>Shop Now →</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.bannerEmoji}>💧</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#087EAA',
    margin: 20,
    borderRadius: 20,
    padding: 20,
    minHeight: 190,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  bannerContent: {
    flex: 1,
  },
  bannerLabel: {
    color: '#BDEBFA',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    marginTop: 10,
  },
  bannerDescription: {
    color: '#E0F5FC',
    fontSize: 11,
    marginTop: 8,
  },
  shopButton: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 8,
    marginTop: 14,
  },
  shopButtonText: {
    color: '#087EAA',
    fontSize: 12,
    fontWeight: '700',
  },
  bannerEmoji: {
    fontSize: 65,
    marginLeft: 5,
  },
});
