import { StyleSheet, Text, View } from 'react-native';
import { APP_CONFIG } from '../constants/config';
import { colors, radius, spacing } from '../constants/theme';
import type { AppUser } from '../types/auth';
import { Avatar } from './Avatar';

export function UserProfile({ user }: { user: AppUser }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Avatar uri={user.photoURL} name={user.name} />
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={2}>{user.name}</Text>
          <Text style={styles.email} numberOfLines={1} selectable>{user.email}</Text>
        </View>
      </View>

      <View
        style={styles.badge}
        accessibilityRole="text"
        accessibilityLabel="Authorized account"
      >
        <Text style={styles.badgeText}>
          ✓ Authorized account · @{APP_CONFIG.authorizedDomain}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  details: { flex: 1, gap: spacing.xs },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  email: { fontSize: 15, color: colors.textMuted },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.successBg,
    borderColor: colors.successBorder,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.sm + 4,
  },
  badgeText: { fontSize: 13, fontWeight: '600', color: colors.success },
});