import type { ReactNode } from 'react';
import { ErrorBoundary } from '@/providers/ErrorBoundary';
import { QueryProvider } from '@/providers/QueryProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { AuthProvider } from '@/providers/AuthProvider';

/**
 * Single, documented composition root. Provider order (outermost → innermost):
 * ErrorBoundary → QueryProvider → ThemeProvider → AuthProvider → app.
 * Adding a new provider later (e.g. an i18n provider) is a one-line addition here.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <QueryProvider>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </QueryProvider>
    </ErrorBoundary>
  );
}
