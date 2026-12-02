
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
    fontSize: 18,
    fontWeight: '700',
    color: '#123B65',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 23,
    fontWeight: '700',
    color: '#123B65',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
    marginBottom: 22,
    lineHeight: 21,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#26384D',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE5EF',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 13,
    fontSize: 14,
    color: '#172B43',
  },
  multiline: {
    minHeight: 85,
    textAlignVertical: 'top',
  },
  descriptionInput: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#DCE5EF',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#123B65',
    borderColor: '#123B65',
  },
  typeText: {
    fontSize: 12,
    color: '#42546A',
    fontWeight: '600',
  },
  typeTextActive: {
    color: '#FFFFFF',
  },
  submitButton: {
    marginTop: 26,
    padding: 16,
    borderRadius: 10,
    backgroundColor: '#0878C9',
    alignItems: 'center',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  disabledButton: {
    opacity: 0.6,
  },
});
