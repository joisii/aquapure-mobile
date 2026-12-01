
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  brand: {
    fontSize: 27,
    fontWeight: '800',
    color: '#087EAA',
  },
  subtitle: {
    fontSize: 12,
    color: '#718096',
    marginTop: 3,
  },
  cartButton: {
    backgroundColor: '#E4F4FA',
    padding: 12,
    borderRadius: 14,
    position: 'relative',
  },
  cartIcon: {
    fontSize: 22,
  },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#E53935',
    width: 19,
    height: 19,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
});
