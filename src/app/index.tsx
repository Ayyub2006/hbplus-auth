import { Platform, StyleSheet, Text, View } from 'react-native';
import { APP_CONFIG } from '../constants/config';

import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/login" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 24,
    gap: 8,
  },
  title: { fontSize: 24, fontWeight: '700', color: '#0B2545' },
  body: { fontSize: 16, color: '#111827' },
  meta: { fontSize: 14, color: '#4B5563' },
});