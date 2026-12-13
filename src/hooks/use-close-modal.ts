import { useRouter } from 'expo-router';

export function useCloseModal() {
  const router = useRouter();

  return function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };
}
