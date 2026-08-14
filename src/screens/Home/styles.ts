import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: '#F5F2EB', 
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#2D3748', 
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1', 
    backgroundColor: '#FFFFFF', 
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    color: '#2D3748',
  },
  button: {
    backgroundColor: '#F4F6F8', 
    borderWidth: 1,
    borderColor: '#CBD5E1', 
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#E2E8F0',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#2D3748', 
    fontWeight: 'bold',
  },
  errorText: {
    color: '#C53030',
    marginTop: 12,
  },
});