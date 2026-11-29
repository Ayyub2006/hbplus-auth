import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { app } from '../services/firebase';

if (__DEV__) console.log('Firebase project:', app.options.projectId);

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}