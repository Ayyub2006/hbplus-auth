import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '../../constants/theme';
import { Skeleton } from './Skeleton';

export function DashboardSkeleton() {
  return (
    <View style={styles.stack} accessibilityRole="progressbar" accessibilityLabel="Loading dashboard">
      <View style={styles.grid}>
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={styles.card}>
            <Skeleton height={36} width={36} />
            <Skeleton height={12} width="60%" />
            <Skeleton height={26} width="40%" />
          </View>
        ))}
      </View>
      <View style={styles.card}>
        <Skeleton height={16} width="30%" />
        <Skeleton />
        <Skeleton width="80%" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  card: {
    flexGrow: 1,
    flexBasis: 220,
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
});