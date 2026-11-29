import { Pressable, StyleSheet, Text, View } from 'react-native';
import { APP_CONFIG } from '../../constants/config';
import { colors, radius, spacing } from '../../constants/theme';
import { formatDate, type AccountInfo } from '../../hooks/useAccountInfo';
import type { AppUser } from '../../types/auth';
import { Avatar } from '../Avatar';
import { Card } from './Card';
import { demoActivity, demoAttendance, demoLeave, demoTasks } from './demoData';
import type { SectionKey } from './navigation';
import { StatCard } from './StatCard';

export function computeProfileCompletion(user: AppUser, account: AccountInfo) {
  const checks = [
    { label: 'Name available', done: !!user.name && user.name !== user.email },
    { label: 'Email available', done: !!user.email },
    { label: 'Profile picture available', done: !!user.photoURL },
    { label: 'Email verified', done: account.emailVerified },
  ];
  const done = checks.filter((c) => c.done).length;
  return { checks, ratio: done / checks.length };
}

interface Props {
  user: AppUser;
  account: AccountInfo;
  onNavigate: (key: SectionKey) => void;
}

export function OverviewSection({ user, account, onNavigate }: Props) {
  const firstName = user.name.split(/\s+/)[0];
  const completion = computeProfileCompletion(user, account);
  const openTasks = demoTasks.filter((t) => t.status !== 'Done').length;
  const leaveLeft = demoLeave[0].total - demoLeave[0].used;

  const actions: { label: string; to: SectionKey }[] = [
    { label: 'View my profile', to: 'profile' },
    { label: 'Open attendance', to: 'attendance' },
    { label: 'See my tasks', to: 'tasks' },
    { label: 'Manage leave', to: 'leave' },
  ];

  return (
    <View style={styles.stack}>
      <Card>
        <View style={styles.welcome}>
          <Avatar uri={user.photoURL} name={user.name} size={72} />
          <View style={styles.welcomeText}>
            <Text style={styles.hello} accessibilityRole="header">
              Welcome back, {firstName}
            </Text>
            <Text style={styles.email} numberOfLines={1}>{user.email}</Text>
            <View style={styles.status}>
              <Text style={styles.statusText}>
                ✓ Authorized account · @{APP_CONFIG.authorizedDomain}
              </Text>
            </View>
          </View>
        </View>
      </Card>

      <View style={styles.grid}>
        <StatCard
          label="Attendance (this month)"
          value={`${demoAttendance.daysPresent}/${demoAttendance.workingDays}`}
          hint="Days present"
          icon="time-outline"
          demo
          progress={demoAttendance.daysPresent / demoAttendance.workingDays}
        />
        <StatCard label="My Tasks" value={`${openTasks} open`} hint="Sample tasks" icon="checkbox-outline" demo />
        <StatCard label="Leave Balance" value={`${leaveLeft} days`} hint="Annual leave remaining" icon="calendar-outline" demo />
        <StatCard
          label="Profile Completion"
          value={`${Math.round(completion.ratio * 100)}%`}
          hint="Based on your Google account details"
          icon="person-circle-outline"
          progress={completion.ratio}
        />
      </View>

      <View style={styles.grid}>
        <Card title="Quick Actions" flex>
          <View style={styles.actions}>
            {actions.map((a) => (
              <Pressable
                key={a.to}
                onPress={() => onNavigate(a.to)}
                accessibilityRole="button"
                style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
              >
                <Text style={styles.actionText}>{a.label}</Text>
              </Pressable>
            ))}
          </View>
        </Card>

        <Card title="Recent Activity" demo flex>
          <View style={styles.activityItem}>
            <View style={[styles.dot, { backgroundColor: colors.success }]} />
            <View style={styles.activityText}>
              <Text style={styles.activityTitle}>Signed in to HB+ Workspace</Text>
              <Text style={styles.activityMeta}>Live: {formatDate(account.lastSignIn)}</Text>
            </View>
          </View>
          {demoActivity.map((text) => (
            <View key={text} style={styles.activityItem}>
              <View style={styles.dot} />
              <Text style={[styles.activityTitle, styles.activityText]}>{text}</Text>
            </View>
          ))}
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.md },
  welcome: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  welcomeText: { flex: 1, gap: spacing.xs },
  hello: { fontSize: 24, fontWeight: '700', color: colors.navy },
  email: { fontSize: 14, color: colors.textMuted },
  status: {
    alignSelf: 'flex-start',
    backgroundColor: colors.successBg,
    borderColor: colors.successBorder,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm + 2,
  },
  statusText: { fontSize: 12, fontWeight: '600', color: colors.success },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  action: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  actionPressed: { backgroundColor: colors.navySoft },
  actionText: { fontSize: 14, fontWeight: '600', color: colors.navy },
  activityItem: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm + 2 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border, marginTop: 6 },
  activityText: { flex: 1 },
  activityTitle: { fontSize: 14, color: colors.text },
  activityMeta: { fontSize: 12, color: colors.textMuted },
});