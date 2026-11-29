import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, shadow, spacing } from '../../constants/theme';

export function DemoBadge() {
  return (
    <View style={styles.badge} accessibilityLabel="Demo data">
      <Text style={styles.badgeText}>Demo data</Text>
    </View>
  );
}

interface CardProps {
  title?: string;
  demo?: boolean;
  children: ReactNode;
  flex?: boolean;
}

export function Card({ title, demo = false, children, flex = false }: CardProps) {
  return (
    <View style={[styles.card, flex && styles.flex]}>
      {title ? (
        <View style={styles.titleRow}>
          <Text style={styles.title} accessibilityRole="header">{title}</Text>
          {demo && <DemoBadge />}
        </View>
      ) : null}
      {children}
    </View>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.h1} accessibilityRole="header">{title}</Text>
      {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadow,
  },
  flex: { flexGrow: 1, flexBasis: 320 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  title: { fontSize: 16, fontWeight: '700', color: colors.navy, flexShrink: 1 },
  badge: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FDE68A',
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  badgeText: { fontSize: 11, fontWeight: '700', color: '#92400E' },
  sectionTitle: { gap: spacing.xs },
  h1: { fontSize: 24, fontWeight: '700', color: colors.navy },
  sub: { fontSize: 14, color: colors.textMuted },
});