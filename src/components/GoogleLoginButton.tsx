import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { colors, radius, spacing } from '../constants/theme';

interface Props {
  onPress: () => void;
  loading?: boolean;
}

export function GoogleLoginButton({ onPress, loading = false }: Props) {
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
      accessibilityLabel="Continue with Google"
      accessibilityState={{ disabled: loading, busy: loading }}
      style={({ pressed }) => [
        styles.button,
        hovered && styles.hovered,
        pressed && styles.pressed,
        focused && styles.focused,
        loading && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.navy} />
      ) : (
        <AntDesign name="google" size={20} color="#4285F4" />
      )}
      <Text style={styles.label}>
        {loading ? 'Signing in…' : 'Continue with Google'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
  },
  hovered: { backgroundColor: colors.background },
  pressed: { backgroundColor: colors.border },
  focused: { borderColor: colors.focus, borderWidth: 2 },
  disabled: { opacity: 0.6 },
  label: { fontSize: 16, fontWeight: '600', color: colors.text },
});