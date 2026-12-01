
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    marginTop: 5,
    marginBottom: 25,
  },
  heading: {
    fontSize: 17,
    fontWeight: '800',
    color: '#203746',
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    color: '#718096',
  },
  value: {
    fontSize: 13,
    color: '#203746',
    fontWeight: '600',
  },
  delivery: {
    fontSize: 11,
    color: '#718096',
  },
  divider: {
    height: 1,
    backgroundColor: '#E8EEF2',
    marginVertical: 5,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: '#203746',
  },
  totalValue: {
    fontSize: 19,
    fontWeight: '800',
    color: '#087EAA',
  },
  checkoutButton: {
    backgroundColor: '#087EAA',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  checkoutText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
