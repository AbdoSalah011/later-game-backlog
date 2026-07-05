import { useEffect, type ReactNode } from 'react';
import { getCurrentUser, onAuthStateChange } from '@/services/supabase/auth.service';
import { useAuthStore } from '@/store';

/**
 * Initializes the auth session once at app boot and keeps useAuthStore in
 * sync with Supabase's own auth state changes (login/logout/token refresh).
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const setUser = useAuthStore((s) => s.setUser);
  const setInitializing = useAuthStore((s) => s.setInitializing);

  useEffect(() => {
    getCurrentUser()
      .then((user) => setUser(user))
      .finally(() => setInitializing(false));

    const unsubscribe = onAuthStateChange((user) => setUser(user));

    return () => unsubscribe?.();
  }, [setUser, setInitializing]);

  return <>{children}</>;
}
