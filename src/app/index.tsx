import { Redirect } from 'expo-router';
import { useAuth } from '../hooks/useAuth';

export default function Index() {
  const { status } = useAuth();
  if (status === 'authorized') {
    return <Redirect href="/dashboard" />;
  }
  return <Redirect href="/login" />;
}