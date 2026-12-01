import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9FC',
  },

  header: {
    height: 55,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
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
    paddingBottom: 30,
  },

  orderCount: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 14,
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  message: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },

  errorText: {
    color: '#DC2626',
    fontSize: 15,
    marginBottom: 15,
  },

  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#0F172A',
  },

  retryButton: {
    backgroundColor: '#087EAA',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 9,
    marginTop: 18,
  },

  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});