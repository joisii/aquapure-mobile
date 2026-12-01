
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  productCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    marginBottom: 15,
  },
  productImage: {
    width: '100%',
    height: 125,
    backgroundColor: '#F5F9FC',
    borderRadius: 12,
  },
  productName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#203746',
    marginTop: 10,
  },
  productDescription: {
    fontSize: 10,
    color: '#81909B',
    marginTop: 4,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: '#087EAA',
  },
  addButton: {
    backgroundColor: '#087EAA',
    width: 30,
    height: 30,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 22,
    color: '#FFFFFF',
    lineHeight: 25,
  },
});
