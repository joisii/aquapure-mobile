import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    elevation: 2,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  orderIdLabel: {
    fontSize: 11,
    color: '#64748B',
  },

  orderId: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 3,
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },

  date: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 12,
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 14,
  },

  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  productImage: {
    width: 55,
    height: 55,
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
  },

  productInfo: {
    flex: 1,
    marginLeft: 12,
  },

  productName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },

  quantity: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
  },

  productPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  paymentMethod: {
    fontSize: 12,
    color: '#64748B',
  },

  totalContainer: {
    alignItems: 'flex-end',
  },

  totalLabel: {
    fontSize: 11,
    color: '#64748B',
  },

  totalAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#087EAA',
    marginTop: 3,
  },
});