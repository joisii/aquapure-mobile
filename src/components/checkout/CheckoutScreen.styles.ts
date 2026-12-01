import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9FC',
  },

  header: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    backgroundColor: '#FFFFFF',
  },

  backButton: {
    fontSize: 34,
    color: '#087EAA',
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#0F172A',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 35,
  },

  paymentContainer: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 18,
  },

  paymentTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 15,
  },

  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#087EAA',
    borderRadius: 10,
    padding: 13,
  },

  paymentIcon: {
    fontSize: 25,
    marginRight: 12,
  },

  paymentName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },

  paymentDescription: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },

  selectedText: {
    color: '#087EAA',
    fontSize: 12,
    fontWeight: '700',
  },

  placeOrderButton: {
    backgroundColor: '#087EAA',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.6,
  },

  placeOrderText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});