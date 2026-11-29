import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../../constants/theme';
import type { AppUser } from '../../types/auth';
import { Card, SectionTitle } from './Card';
import { DEMO_NOTICE, demoAttendance, demoLeave, demoTasks } from './demoData';
import { EmptyState } from './EmptyState';

function Notice() {
  return <Text style={styles.notice}>{DEMO_NOTICE} Backend integration is not implemented.</Text>;
}

export function AttendanceSection() {
  return (
    <View style={styles.stack}>
      <SectionTitle title="Attendance" subtitle="Preview of how attendance will appear." />
      <Notice />
      <Card title="This week" demo>
        {demoAttendance.week.map((d) => (
          <View key={d.day} style={styles.row}>
            <Text style={styles.strong}>{d.day}</Text>
            <Text style={styles.muted}>{d.status}</Text>
          </View>
        ))}
      </Card>
    </View>
  );
}

export function TasksSection() {
  return (
    <View style={styles.stack}>
      <SectionTitle title="My Tasks" subtitle="Preview of a task list." />
      <Notice />
      <Card title="Sample tasks" demo>
        {demoTasks.map((t) => (
          <View key={t.id} style={styles.row}>
            <View style={styles.grow}>
              <Text style={styles.strong}>{t.title}</Text>
              <Text style={styles.muted}>{t.due}</Text>
            </View>
            <Text style={styles.pill}>{t.status}</Text>
          </View>
        ))}
      </Card>
    </View>
  );
}

export function LeaveSection() {
  return (
    <View style={styles.stack}>
      <SectionTitle title="Leave Management" subtitle="Preview of leave balances." />
      <Notice />
      <Card title="Sample leave balances" demo>
        {demoLeave.map((l) => (
          <View key={l.type} style={styles.leave}>
            <View style={styles.row}>
              <Text style={styles.strong}>{l.type}</Text>
              <Text style={styles.muted}>{l.total - l.used} of {l.total} days left</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${(l.used / l.total) * 100}%` }]} />
            </View>
          </View>
        ))}
      </Card>
    </View>
  );
}

export function SettingsSection({ user }: { user: AppUser }) {
  return (
    <View style={styles.stack}>
      <SectionTitle title="Settings" subtitle="Account and preferences." />
      <Card title="Account">
        <Text style={styles.muted}>Signed in as {user.email}</Text>
        <Text style={styles.muted}>Use the Logout button in the header to end your session.</Text>
      </Card>
      <Card title="Preferences">
        <EmptyState
          icon="options-outline"
          title="No preferences yet"
          message="Notification and display preferences are not implemented. This is a placeholder."
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.md },
  notice: {
    fontSize: 13,
    color: '#92400E',
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: spacing.sm + 4,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  grow: { flex: 1 },
  strong: { fontSize: 14, fontWeight: '600', color: colors.text },
  muted: { fontSize: 13, color: colors.textMuted },
  pill: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.navy,
    backgroundColor: colors.navySoft,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    overflow: 'hidden',
  },
  leave: { gap: spacing.xs },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: 6, backgroundColor: colors.navy },
});