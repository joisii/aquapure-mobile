
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function SearchBar() {
  return (
    <View style={styles.searchContainer}>
      <Text style={styles.searchIcon}>🔍</Text>

      <TextInput
        placeholder="Search purifiers, filters and spares"
        placeholderTextColor="#8795A1"
        style={styles.searchInput}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    paddingHorizontal: 15,
    borderRadius: 14,
    height: 50,
  },
  searchIcon: {
    fontSize: 17,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: '#243746',
  },
});
