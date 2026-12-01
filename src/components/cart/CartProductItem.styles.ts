
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    marginBottom: 14,
  },
  image: {
    width: 105,
    height: 125,
    backgroundColor: '#F5F9FC',
    borderRadius: 12,
  },
  details: {
    flex: 1,
    marginLeft: 13,
    justifyContent: 'center',
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#203746',
  },
  description: {
    fontSize: 11,
    color: '#81909B',
    marginTop: 5,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: '#087EAA',
    marginTop: 9,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F6F9',
    borderRadius: 8,
  },
  quantityButton: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    fontSize: 19,
    color: '#087EAA',
    fontWeight: '700',
  },
  quantity: {
    fontSize: 13,
    fontWeight: '700',
    color: '#203746',
    minWidth: 25,
    textAlign: 'center',
  },
  removeText: {
    color: '#E53935',
    fontSize: 11,
    fontWeight: '600',
  },
});
