import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'ar';
export type ViewMode = 'grid' | 'list';

interface UiState {
  theme: Theme;
  language: Language;
  exploreViewMode: ViewMode;
  libraryViewMode: ViewMode;
  isMobileNavOpen: boolean;
  isFilterDrawerOpen: boolean;
  toggleTheme: () => void;
  setLanguage: (language: Language) => void;
  setExploreViewMode: (mode: ViewMode) => void;
  setLibraryViewMode: (mode: ViewMode) => void;
  setMobileNavOpen: (open: boolean) => void;
  setFilterDrawerOpen: (open: boolean) => void;
}

/**
 * Pure client/UI state — theme, language, view-mode preferences.
 * Persisted to localStorage since these are user preferences with
 * no server concept (unlike Library membership, which lives in Supabase).
 */
export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      language: 'en',
      exploreViewMode: 'grid',
      libraryViewMode: 'grid',
      isMobileNavOpen: false,
      isFilterDrawerOpen: false,
      toggleTheme: () => set({ theme: get().theme === 'light' ? 'dark' : 'light' }),
      setLanguage: (language) => set({ language }),
      setExploreViewMode: (exploreViewMode) => set({ exploreViewMode }),
      setLibraryViewMode: (libraryViewMode) => set({ libraryViewMode }),
      setMobileNavOpen: (isMobileNavOpen) => set({ isMobileNavOpen }),
      setFilterDrawerOpen: (isFilterDrawerOpen) => set({ isFilterDrawerOpen }),
    }),
    {
      name: 'later-ui-preferences',
      partialize: (state) => ({ theme: state.theme, language: state.language }),
    },
  ),
);
