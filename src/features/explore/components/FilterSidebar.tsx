import { useState } from 'react';
import { Monitor, Gamepad2, Joystick, Puzzle, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useGenresQuery } from '../hooks/useGenresQuery';
import { usePlatformsQuery } from '../hooks/usePlatformsQuery';

function platformIcon(slug: string) {
  if (slug.includes('playstation')) return Gamepad2;
  if (slug.includes('xbox')) return Joystick;
  if (slug.includes('nintendo')) return Puzzle;
  return Monitor;
}

interface FilterSidebarProps {
  activeGenre?: string;
  activePlatform?: string;
  onGenreChange: (slug: string | undefined) => void;
  onPlatformChange: (slug: string | undefined) => void;
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <div className="border-b border-border-subtle pb-6">
      <button
        onClick={() => setExpanded((v) => !v)}
        className="mb-3 flex w-full items-center justify-between text-heading-md text-text-primary"
        aria-expanded={expanded}
      >
        {title}
        <ChevronDown
          className={cn('h-4 w-4 transition-transform', !expanded && '-rotate-90')}
          aria-hidden="true"
        />
      </button>
      {expanded && <div className="flex flex-col gap-3">{children}</div>}
    </div>
  );
}

export function FilterSidebar({
  activeGenre,
  activePlatform,
  onGenreChange,
  onPlatformChange,
}: FilterSidebarProps) {
  const { data: genres = [] } = useGenresQuery();
  const { data: platforms = [] } = usePlatformsQuery();

  return (
    <aside className="flex w-full flex-col gap-6 lg:w-64 lg:shrink-0" aria-label="Filters">
      <h2 className="text-heading-lg text-text-primary">Explore</h2>

      <FilterGroup title="Platforms">
        {platforms.slice(0, 5).map((platform) => {
          const Icon = platformIcon(platform.slug);
          const isActive = activePlatform === String(platform.id);
          return (
            <label
              key={platform.id}
              className="flex cursor-pointer items-center gap-2 text-body-md"
            >
              <input
                type="checkbox"
                checked={isActive}
                onChange={() => onPlatformChange(isActive ? undefined : String(platform.id))}
                className="h-4 w-4 accent-text-primary"
              />
              <Icon className="h-4 w-4 text-text-secondary" aria-hidden="true" />
              <span
                className={isActive ? 'font-semibold text-text-primary' : 'text-text-secondary'}
              >
                {platform.name}
              </span>
            </label>
          );
        })}
      </FilterGroup>

      <FilterGroup title="Genres">
        {genres.slice(0, 5).map((genre) => {
          const isActive = activeGenre === String(genre.id);
          return (
            <label key={genre.id} className="flex cursor-pointer items-center gap-2 text-body-md">
              <input
                type="checkbox"
                checked={isActive}
                onChange={() => onGenreChange(isActive ? undefined : String(genre.id))}
                className="h-4 w-4 accent-text-primary"
              />
              <span
                className={isActive ? 'font-semibold text-text-primary' : 'text-text-secondary'}
              >
                {genre.name}
              </span>
            </label>
          );
        })}
      </FilterGroup>
    </aside>
  );
}
