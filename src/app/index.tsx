import { Platform, StyleSheet, Text, View } from 'react-native';
import { APP_CONFIG } from '../constants/config';

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{APP_CONFIG.appName} Auth</Text>
        <Text style={styles.body}>Phase 1 setup complete.</Text>
        <Text style={styles.meta}>Running on: {Platform.OS}</Text>
        <Text style={styles.meta}>Authorized domain: {APP_CONFIG.authorizedDomain}</Text>
      </View>
    </View>
  );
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