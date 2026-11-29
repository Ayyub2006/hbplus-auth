import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DashboardHeader } from '../components/DashboardHeader';
import { ErrorMessage } from '../components/ErrorMessage';
import { UserProfile } from '../components/UserProfile';
import { colors, radius, spacing } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user, signOut, busy, error } = useAuth();

  // The route guard already prevents this, but never render protected data without a user.
  if (!user) return null;

  const firstName = user.name.split(/\s+/)[0];

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <DashboardHeader onLogout={signOut} loggingOut={busy} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.welcome} accessibilityRole="header">
            Welcome, {firstName}
          </Text>
          <Text style={styles.subtitle}>
            You are signed in with your official HB+ account.
          </Text>
          <ErrorMessage message={error} />
          <UserProfile user={user} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, alignItems: 'center', padding: spacing.md, paddingTop: spacing.xl },
  card: {
    width: '100%',
    maxWidth: 720,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  welcome: { fontSize: 26, fontWeight: '700', color: colors.navy },
  subtitle: { fontSize: 15, lineHeight: 22, color: colors.textMuted },
});