import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user, signOut, busy } = useAuth();
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Signed in (Phase 5 stub)</Text>
        <Text>{user?.name}</Text>
        <Text>{user?.email}</Text>
        <Pressable
          onPress={signOut}
          disabled={busy}
          accessibilityRole="button"
          style={styles.button}
        >
          <Text style={styles.buttonText}>{busy ? 'Working…' : 'Logout'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background, padding: spacing.md },
  card: { gap: spacing.sm, backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: spacing.lg },
  title: { fontSize: 18, fontWeight: '700', color: colors.navy },
  button: { minHeight: 44, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.navy, borderRadius: radius.sm, marginTop: spacing.sm },
  buttonText: { color: colors.surface, fontWeight: '600' },
});