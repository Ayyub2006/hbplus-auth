import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BrandMark } from '../components/BrandMark';
import { ErrorMessage } from '../components/ErrorMessage';
import { GoogleLoginButton } from '../components/GoogleLoginButton';
import { APP_CONFIG } from '../constants/config';
import { colors, radius, spacing } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';

export default function LoginScreen() {
  const { signIn, busy, error } = useAuth();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <BrandMark />
        <Text style={styles.title} accessibilityRole="header">
          Welcome to {APP_CONFIG.appName}
        </Text>
        <Text style={styles.subtitle}>
          Sign in with your official HB+ Google account to access your workspace.
        </Text>

        <ErrorMessage message={error} />
        <GoogleLoginButton onPress={signIn} loading={busy} />

        <Text style={styles.hint}>
          Access is limited to @{APP_CONFIG.authorizedDomain} accounts.
        </Text>
      </View>

      <Text style={styles.footer}>
        © {new Date().getFullYear()} {APP_CONFIG.appName} · Internal use only
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    minHeight: '100%',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xl,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '700',
    color: colors.navy,
    textAlign: 'center',
  },
  subtitle: {
    maxWidth: 340,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textMuted,
    textAlign: 'center',
  },
  hint: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textMuted,
    textAlign: 'center',
  },
  footer: {
    marginTop: spacing.lg,
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
  },
});