import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, shadow, spacing, webTransition } from '../../constants/theme';
import { formatDate, type AccountInfo } from '../../hooks/useAccountInfo';
import type { AppUser } from '../../types/auth';
import { Card } from './Card';
import { demoActivity, demoAttendance, demoLeave, demoTasks } from './demoData';
import type { SectionKey } from './navigation';
import { StatCard } from './StatCard';
import { displayRole } from './userMeta';

export function computeProfileCompletion(user: AppUser, account: AccountInfo) {
  const checks = [
    { label: 'Name available', done: !!user.name && user.name !== user.email },
    { label: 'Email available', done: !!user.email },
    { label: 'Profile picture available', done: !!user.photoURL },
    { label: 'Email verified', done: account.emailVerified },
  ];
  const done = checks.filter((c) => c.done).length;
  return { checks, done, ratio: done / checks.length };
}

const QUICK_ACTIONS: {
  label: string;
  caption: string;
  to: SectionKey;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { label: 'View Profile', caption: 'Your account details', to: 'profile', icon: 'person-outline' },
  { label: 'View Attendance', caption: 'Weekly preview', to: 'attendance', icon: 'time-outline' },
  { label: 'View Tasks', caption: 'Sample task list', to: 'tasks', icon: 'checkbox-outline' },
  { label: 'Account Settings', caption: 'Preferences', to: 'settings', icon: 'settings-outline' },
];

function ActionCard({ item, onPress }: { item: (typeof QUICK_ACTIONS)[number]; onPress: () => void }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel={item.label}
      style={[styles.action, webTransition, hovered && styles.actionHover, focused && styles.actionFocus]}
    >
      <View style={styles.actionIcon}>
        <Ionicons name={item.icon} size={20} color={colors.navy} />
      </View>
      <View style={styles.actionText}>
        <Text style={styles.actionLabel}>{item.label}</Text>
        <Text style={styles.actionCaption}>{item.caption}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
    </Pressable>
  );
}

interface Props {
  user: AppUser;
  account: AccountInfo;
  onNavigate: (key: SectionKey) => void;
}

export function OverviewSection({ user, account, onNavigate }: Props) {
  const completion = computeProfileCompletion(user, account);
  const role = displayRole(user);
  const openTasks = demoTasks.filter((t) => t.status !== 'Done').length;
  const leaveLeft = demoLeave[0].total - demoLeave[0].used;

  return (
    <View style={styles.stack}>
      <View style={styles.grid}>
        <StatCard
          label="Attendance Overview"
          value={`${demoAttendance.daysPresent}/${demoAttendance.workingDays}`}
          hint="Days present this month"
          icon="time-outline"
          demo
          progress={demoAttendance.daysPresent / demoAttendance.workingDays}
          onPress={() => onNavigate('attendance')}
        />
        <StatCard
          label="My Tasks"
          value={`${openTasks} open`}
          hint="Sample tasks"
          icon="checkbox-outline"
          demo
          onPress={() => onNavigate('tasks')}
        />
        <StatCard
          label="Leave Balance"
          value={`${leaveLeft} days`}
          hint="Annual leave remaining"
          icon="calendar-outline"
          demo
          onPress={() => onNavigate('leave')}
        />
        <StatCard
          label="Profile Information"
          value={account.emailVerified ? 'Verified' : 'Not verified'}
          hint={`${role ? `${role} · ` : ''}${completion.done}/${completion.checks.length} details available`}
          icon="person-circle-outline"
          progress={completion.ratio}
          onPress={() => onNavigate('profile')}
        />
      </View>

      <Text style={styles.heading} accessibilityRole="header">Quick Actions</Text>
      <View style={styles.grid}>
        {QUICK_ACTIONS.map((item) => (
          <ActionCard key={item.to} item={item} onPress={() => onNavigate(item.to)} />
        ))}
      </View>

      <Card title="Recent Activity" demo>
        <View style={styles.item}>
          <View style={[styles.dot, { backgroundColor: colors.success }]} />
          <View style={styles.itemText}>
            <Text style={styles.itemTitle}>Login: signed in to HB+ Employee Portal</Text>
            <Text style={styles.itemMeta}>Live data · {formatDate(account.lastSignIn)}</Text>
          </View>
        </View>
        {demoActivity.map((a) => (
          <View key={a.text} style={styles.item}>
            <View style={styles.dot} />
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>{a.kind}: {a.text}</Text>
              <Text style={styles.itemMeta}>Demo data</Text>
            </View>
          </View>
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  heading: { fontSize: 16, fontWeight: '700', color: colors.navy, marginTop: spacing.sm },
  action: {
    flexGrow: 1,
    flexBasis: 240,
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 4,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  actionHover: { borderColor: colors.navy, backgroundColor: colors.navySoft },
  actionFocus: { borderColor: colors.focus, borderWidth: 2 },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.navySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: { flex: 1 },
  actionLabel: { fontSize: 14, fontWeight: '600', color: colors.navy },
  actionCaption: { fontSize: 12, color: colors.textMuted },
  item: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm + 2 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border, marginTop: 6 },
  itemText: { flex: 1 },
  itemTitle: { fontSize: 14, color: colors.text },
  itemMeta: { fontSize: 12, color: colors.textMuted },
});