import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { APP_CONFIG } from '../constants/config';
import { colors, spacing } from '../constants/theme';
import type { AppUser } from '../types/auth';
import { Avatar } from './Avatar';
import { BrandMark } from './BrandMark';
import { LogoutButton } from './LogoutButton';

interface Props {
  user: AppUser;
  onLogout: () => void;
  loggingOut: boolean;
}

export function DashboardHeader({ user, onLogout, loggingOut }: Props) {
  const { width } = useWindowDimensions();
  const showDetails = width >= 720;
  const firstName = user.name.split(/\s+/)[0];

  return (
    <View style={styles.header}>
      <View style={styles.inner}>
        <View style={styles.brand}>
          <BrandMark size={40} />
          <View style={styles.brandText}>
            <Text style={styles.company} accessibilityRole="header">{APP_CONFIG.appName} Employee Portal</Text>
            <Text style={styles.welcome} numberOfLines={1}>Welcome back, {firstName}</Text>
          </View>
        </View>

        <View style={styles.right}>
          {showDetails && (
            <View style={styles.userText}>
              <Text style={styles.userName} numberOfLines={1}>{user.name}</Text>
              <Text style={styles.userEmail} numberOfLines={1}>{user.email}</Text>
            </View>
          )}
          <Avatar uri={user.photoURL} name={user.name} size={40} />
          <LogoutButton onPress={onLogout} loading={loggingOut} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  inner: {
    width: '100%',
    maxWidth: 1280,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm + 2, flexShrink: 1 },
  brandText: { flexShrink: 1 },
  company: { fontSize: 16, fontWeight: '700', color: colors.navy },
  welcome: { fontSize: 13, color: colors.textMuted },
  right: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm + 4 },
  userText: { alignItems: 'flex-end', maxWidth: 240 },
  userName: { fontSize: 14, fontWeight: '600', color: colors.text },
  userEmail: { fontSize: 12, color: colors.textMuted },
});