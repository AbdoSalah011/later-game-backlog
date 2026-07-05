import { useAuthStore } from '@/store';

/** Thin convenience hook — the single point features use to read auth state. */
export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const isInitializing = useAuthStore((s) => s.isInitializing);
  return { user, isAuthenticated: !!user, isInitializing };
}
