
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

type Category = {
  id: string;
  icon: string;
  name: string;
};

type Props = {
  categories: Category[];
  selectedCategory: string | null;
  onCategoryPress: (category: string | null) => void;
};

export default function CategorySection({
  categories,
  selectedCategory,
  onCategoryPress,
}: Props) {
  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Categories</Text>

        <TouchableOpacity onPress={() => onCategoryPress(null)}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.categories}>
        {categories.map((category) => {
          const isSelected = selectedCategory === category.name;

          return (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryItem}
              onPress={() => onCategoryPress(category.name)}
            >
              <View
                style={[
                  styles.categoryIcon,
                  isSelected && styles.selectedCategoryIcon,
                ]}
              >
                <Text style={styles.categoryEmoji}>
                  {category.icon}
                </Text>
              </View>

              <Text
                style={[
                  styles.categoryName,
                  isSelected && styles.selectedCategoryName,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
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
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#E4F4FA',
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectedCategoryIcon: {
    backgroundColor: '#BDE8F7',
    borderWidth: 2,
    borderColor: '#087EAA',
  },

  categoryEmoji: {
    fontSize: 25,
  },

  categoryName: {
    fontSize: 9,
    color: '#526675',
    marginTop: 8,
    fontWeight: '600',
  },

  selectedCategoryName: {
    color: '#087EAA',
    fontWeight: '800',
  },
});
