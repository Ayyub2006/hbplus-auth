import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../../constants/theme';
import { formatDate, type AccountInfo } from '../../hooks/useAccountInfo';
import type { AppUser } from '../../types/auth';
import { Avatar } from '../Avatar';
import { Card, SectionTitle } from './Card';
import { computeProfileCompletion } from './OverviewSection';



function Row({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, good && styles.good]} selectable>{value}</Text>
    </View>
  );
}

export function ProfileSection({ user, account }: { user: AppUser; account: AccountInfo }) {
  const completion = computeProfileCompletion(user, account);

  return (
    <View style={styles.stack}>
      <SectionTitle
        title="My Profile"
        subtitle="Details from your Google account, as provided to Firebase Authentication."
      />
      <Card>
        <View style={styles.head}>
          <Avatar uri={user.photoURL} name={user.name} size={96} />
          <View style={styles.headText}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.email} numberOfLines={1}>{user.email}</Text>
          </View>
        </View>

        <Row label="Full name" value={user.name} />
        <Row label="Email" value={user.email} />
        <Row
          label="Email verification"
          value={account.emailVerified ? '✓ Verified' : 'Not verified'}
          good={account.emailVerified}
        />
        <Row label="Sign-in method" value={account.provider} />
        <Row label="Account created" value={formatDate(account.createdAt)} />
        <Row label="Last sign-in" value={formatDate(account.lastSignIn)} />
        <Row label="User ID" value={user.uid} />
      </Card>

      <Card title="Profile completion">
        {completion.checks.map((c) => (
          <Text key={c.label} style={[styles.check, c.done && styles.good]}>
            {c.done ? '✓' : '○'} {c.label}
          </Text>
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.md },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  headText: { flex: 1, gap: spacing.xs },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  email: { fontSize: 14, color: colors.textMuted },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  label: { fontSize: 13, color: colors.textMuted, minWidth: 140 },
  value: { fontSize: 14, color: colors.text, fontWeight: '500', flexShrink: 1 },
  good: { color: colors.success, fontWeight: '600' },
  check: { fontSize: 14, color: colors.textMuted, borderRadius: radius.sm },
});