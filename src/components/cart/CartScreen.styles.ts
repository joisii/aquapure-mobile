
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9FC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    fontSize: 32,
    color: '#087EAA',
    width: 35,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#203746',
  },
  headerPlaceholder: {
    width: 35,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 25,
  },
  itemCount: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 15,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 35,
  },
  emptyIcon: {
    fontSize: 65,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#203746',
  },
  emptyDescription: {
    fontSize: 13,
    color: '#718096',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 21,
  },
  shopButton: {
    backgroundColor: '#087EAA',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 22,
  },
  shopButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
});
