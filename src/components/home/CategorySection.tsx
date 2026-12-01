
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Category = {
  id: string;
  icon: string;
  name: string;
};

type Props = {
  categories: Category[];
};

export default function CategorySection({ categories }: Props) {
  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <View style={styles.categories}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={styles.categoryItem}
          >
            <View style={styles.categoryIcon}>
              <Text style={styles.categoryEmoji}>{category.icon}</Text>
            </View>

            <Text style={styles.categoryName}>{category.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1D3545',
  },
  seeAll: {
    color: '#087EAA',
    fontSize: 12,
    fontWeight: '600',
  },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 25,
  },
  categoryItem: {
    alignItems: 'center',
  },
  categoryIcon: {
    width: 62,
    height: 62,
    borderRadius: 18,
    backgroundColor: '#E4F4FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryEmoji: {
    fontSize: 27,
  },
  categoryName: {
    fontSize: 10,
    color: '#526675',
    marginTop: 8,
    fontWeight: '600',
  },
});
