import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LoadingScreen } from '../components/LoadingScreen';
import { AuthProvider } from '../context/AuthContext';
import { useAuth } from '../hooks/useAuth';

function RootNavigator() {
  const { status } = useAuth();

  // Wait for session restoration + validation before choosing a screen.
  if (status === 'initializing') return <LoadingScreen label="Checking session…" />;

  const authorized = status === 'authorized';
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!authorized}>
        <Stack.Screen name="login" />
      </Stack.Protected>
      <Stack.Protected guard={authorized}>
        <Stack.Screen name="dashboard" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </AuthProvider>
  );
}