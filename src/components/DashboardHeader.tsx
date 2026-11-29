import { StyleSheet, Text, View } from 'react-native';
import { APP_CONFIG } from '../constants/config';
import { colors, spacing } from '../constants/theme';
import { BrandMark } from './BrandMark';
import { LogoutButton } from './LogoutButton';

interface Props {
  onLogout: () => void;
  loggingOut: boolean;
}

export function DashboardHeader({ onLogout, loggingOut }: Props) {
  return (
    <View style={styles.header}>
      <View style={styles.inner}>
        <View style={styles.brand}>
          <BrandMark size={40} />
          <Text style={styles.name} accessibilityRole="header">
            {APP_CONFIG.appName} Workspace
          </Text>
        </View>
        <LogoutButton onPress={onLogout} loading={loggingOut} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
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
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexShrink: 1 },
  name: { fontSize: 17, fontWeight: '700', color: colors.navy, flexShrink: 1 },
});