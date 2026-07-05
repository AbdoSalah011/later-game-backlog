import type { ReactNode } from 'react';
import { LaterMark } from '@/components/shared/LaterMark';
import { cn } from '@/lib/cn';

/**
 * Shared split-panel shell reused by Login and Register:
 * illustration panel on the left (desktop), form on the right.
 * Stacks vertically below the `lg` breakpoint.
 *
 * The Figma used bespoke pixel-art illustrations per screen; rather than
 * ship raster assets we don't have export rights to, each panel gets a
 * distinct on-brand gradient (variant prop) so Login vs Register still
 * feel visually differentiated, exactly as in the source design.
 */
export function AuthShell({
  variant = 'login',
  children,
}: {
  variant?: 'login' | 'register';
  children: ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 py-12 lg:grid-cols-2 lg:px-16 lg:py-20">
      <div
        className={cn(
          'relative hidden overflow-hidden rounded-md lg:flex lg:min-h-[560px] lg:items-center lg:justify-center',
          variant === 'login'
            ? 'bg-[radial-gradient(circle_at_30%_20%,#1e2a4a,#0b0f1a_70%)]'
            : 'bg-[radial-gradient(circle_at_70%_30%,#2a1e4a,#0b0f1a_70%)]',
        )}
        aria-hidden="true"
      >
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="relative flex flex-col items-center gap-3 text-white">
          <LaterMark className="h-16 w-16" />
          <p className="font-display text-3xl">LATER</p>
        </div>
      </div>

      <div className="flex flex-col justify-center">{children}</div>
    </div>
  );
}
