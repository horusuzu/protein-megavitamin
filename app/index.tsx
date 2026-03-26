import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '../src/store/useAppStore';

export default function Index() {
  const router = useRouter();
  const isOnboarded = useAppStore((s) => s.isOnboarded);

  useEffect(() => {
    if (isOnboarded) {
      router.replace('/(tabs)/home');
    } else {
      router.replace('/onboarding');
    }
  }, [isOnboarded]);

  return null;
}
