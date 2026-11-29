import { useLocalSearchParams } from 'expo-router';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BrandMark } from '../components/BrandMark';
import { ErrorMessage } from '../components/ErrorMessage';
import { GoogleLoginButton } from '../components/GoogleLoginButton';
import { APP_CONFIG } from '../constants/config';
import { colors, radius, spacing } from '../constants/theme';

export default function LoginScreen() {
  // DEV-ONLY visual preview: /login?preview=loading or /login?preview=error
  // This does NOT authenticate anyone. Removed in Phase 5.
  const { preview } = useLocalSearchParams<{ preview?: string }>();
  const isLoading = __DEV__ && preview === 'loading';
  const error =
    __DEV__ && preview === 'error' ? APP_CONFIG.unauthorizedMessage : null;

  // Wired to Google sign-in in Phase 5 (Firebase arrives in Phase 3).
  const handleGooglePress = () => {};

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
        <GoogleLoginButton onPress={handleGooglePress} loading={isLoading} />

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
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    gap: spacing.lg,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    gap: spacing.md,
    alignItems: 'stretch',
    ...Platform.select({
      android: { elevation: 2 },
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
      },
      default: {},
    }),
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.navy,
    marginTop: spacing.sm,
  },
  subtitle: { fontSize: 15, lineHeight: 22, color: colors.textMuted },
  hint: { fontSize: 13, color: colors.textMuted, textAlign: 'center' },
  footer: { fontSize: 12, color: colors.textMuted, textAlign: 'center' },
});