
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  header: {
    height: 58,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    fontSize: 34,
    color: '#123B65',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#123B65',
  },
  content: {
    padding: 18,
    paddingBottom: 35,
  },
  newButton: {
    backgroundColor: '#0878C9',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginBottom: 18,
  },
  newButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 55,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#123B65',
  },
  emptyText: {
    color: '#64748B',
    marginTop: 8,
  },
  error: {
    color: '#C62828',
    marginTop: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2EAF2',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  serviceType: {
    fontSize: 16,
    fontWeight: '700',
    color: '#123B65',
  },
  status: {
    color: '#0878C9',
    fontWeight: '700',
    textTransform: 'capitalize',
    fontSize: 12,
  },
  product: {
    fontSize: 14,
    fontWeight: '600',
    color: '#26384D',
    marginTop: 12,
  },
  detail: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 7,
  },
  description: {
    color: '#334155',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 12,
  },
});
