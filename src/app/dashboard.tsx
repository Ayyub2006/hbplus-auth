import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DashboardHeader } from '../components/DashboardHeader';
import { ErrorMessage } from '../components/ErrorMessage';
import { DashboardSkeleton } from '../components/portal/DashboardSkeleton';
import {
  AttendanceSection,
  LeaveSection,
  TasksSection,
} from '../components/portal/DemoSections';
import type { SectionKey } from '../components/portal/navigation';
import { OverviewSection } from '../components/portal/OverviewSection';
import { PortalNav } from '../components/portal/PortalNav';
import { ProfileSection } from '../components/portal/ProfileSection';
import { colors, spacing } from '../constants/theme';
import { useAccountInfo } from '../hooks/useAccountInfo';
import { useAuth } from '../hooks/useAuth';

const WIDE_BREAKPOINT = 900;

export default function Dashboard() {
  const { user, signOut, busy, error } = useAuth();
  const account = useAccountInfo();
  const { width } = useWindowDimensions();
  const [section, setSection] = useState<SectionKey>('overview');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 350); // cosmetic skeleton on first paint
    return () => clearTimeout(t);
  }, []);

  // The route guard already prevents this, but never render protected data without a user.
  if (!user) return null;

  const wide = width >= WIDE_BREAKPOINT;

  const content = (
    <ScrollView style={styles.main} contentContainerStyle={styles.mainContent}>
      <ErrorMessage message={error} />
      {!ready ? (
        <DashboardSkeleton />
      ) : (
        <>
          {section === 'overview' && (
            <OverviewSection user={user} account={account} onNavigate={setSection} />
          )}
          {section === 'profile' && <ProfileSection user={user} account={account} />}
          {section === 'attendance' && <AttendanceSection />}
          {section === 'tasks' && <TasksSection />}
          {section === 'leave' && <LeaveSection />}
        </>
      )}
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <DashboardHeader user={user} onLogout={signOut} loggingOut={busy} />
      {wide ? (
        <View style={styles.shell}>
          <PortalNav active={section} onSelect={setSection} layout="sidebar" />
          {content}
        </View>
      ) : (
        <>
          <PortalNav active={section} onSelect={setSection} layout="tabs" />
          {content}
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  shell: { flex: 1, flexDirection: 'row', width: '100%', maxWidth: 1280, alignSelf: 'center' },
  main: { flex: 1 },
  mainContent: { padding: spacing.md, gap: spacing.md, paddingBottom: spacing.xl },
});