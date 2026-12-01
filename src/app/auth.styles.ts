
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#F4F9FD',
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F4F9FD',
  },

  logo: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0878C9',
    marginBottom: 35,
  },

  heading: {
    fontSize: 27,
    fontWeight: '700',
    color: '#172B4D',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: '#718096',
    marginBottom: 30,
  },

  button: {
    height: 54,
    backgroundColor: '#0878C9',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },

  footerText: {
    color: '#718096',
    fontSize: 14,
  },

  link: {
    color: '#0878C9',
    fontWeight: '700',
    fontSize: 14,
  },
});

export default styles;
