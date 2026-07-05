import { Monitor, Gamepad2, Joystick } from 'lucide-react';
import type { Platform } from '@/types/game';

/**
 * Maps RAWG platform slugs to a small line-icon set (Lucide covers the
 * generic cases well; console-brand marks are approximated with generic
 * icons rather than shipping trademarked brand logos).
 */
function iconFor(slug: string) {
  if (slug.includes('playstation')) return Gamepad2;
  if (slug.includes('xbox')) return Joystick;
  if (slug.includes('pc')) return Monitor;
  return Gamepad2;
}

export function PlatformIcons({ platforms }: { platforms: Platform[] }) {
  if (!platforms.length) return null;

  const unique = Array.from(new Map(platforms.map((p) => [p.slug.split('-')[0], p])).values());

  return (
    <div className="flex items-center gap-2 text-text-secondary" aria-label="Available platforms">
      {unique.slice(0, 5).map((platform) => {
        const Icon = iconFor(platform.slug);
        return (
          <span key={platform.id} title={platform.name}>
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        );
      })}
    </div>
  );
}
