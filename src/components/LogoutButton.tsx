import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

interface Props {
  onPress: () => void;
  loading?: boolean;
}

export function LogoutButton({ onPress, loading = false }: Props) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel="Log out"
      accessibilityState={{ disabled: loading, busy: loading }}
      style={({ pressed }) => [
        styles.button,
        hovered && styles.hovered,
        pressed && styles.pressed,
        focused && styles.focused,
        loading && styles.disabled,
      ]}
    >
      {loading && <ActivityIndicator size="small" color={colors.surface} />}
      <Text style={styles.label}>{loading ? 'Signing out…' : 'Logout'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    minWidth: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.navy,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.navy,
  },
  hovered: { backgroundColor: colors.navyLight, borderColor: colors.navyLight },
  pressed: { opacity: 0.85 },
  focused: { borderColor: colors.focus },
  disabled: { opacity: 0.7 },
  label: { color: colors.surface, fontSize: 15, fontWeight: '600' },
});