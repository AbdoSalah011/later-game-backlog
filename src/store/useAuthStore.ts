import { create } from 'zustand';
import type { AppUser } from '@/types/user';

interface AuthState {
  user: AppUser | null;
  isInitializing: boolean;
  setUser: (user: AppUser | null) => void;
  setInitializing: (value: boolean) => void;
}

/**
 * Holds the current auth session in memory. The actual source of truth is
 * Supabase's own session persistence (localStorage, handled by supabase-js);
 * this store just mirrors it for fast, synchronous reads across the app
 * (Navbar, RequireAuth, Profile page) without every consumer re-subscribing.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isInitializing: true,
  setUser: (user) => set({ user }),
  setInitializing: (isInitializing) => set({ isInitializing }),
}));
