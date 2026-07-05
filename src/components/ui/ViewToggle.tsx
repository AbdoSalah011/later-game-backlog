import { LayoutGrid, List } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { ViewMode } from '@/store/useUiStore';

export function ViewToggle({
  value,
  onChange,
}: {
  value: ViewMode;
  onChange: (v: ViewMode) => void;
}) {
  return (
    <div
      className="inline-flex overflow-hidden rounded-sm border border-border-subtle"
      role="group"
      aria-label="Toggle layout"
    >
      <button
        aria-label="Grid view"
        aria-pressed={value === 'grid'}
        onClick={() => onChange('grid')}
        className={cn(
          'p-2.5',
          value === 'grid'
            ? 'bg-action-primary-bg text-action-primary-text'
            : 'text-text-secondary',
        )}
      >
        <LayoutGrid className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        aria-label="List view"
        aria-pressed={value === 'list'}
        onClick={() => onChange('list')}
        className={cn(
          'p-2.5',
          value === 'list'
            ? 'bg-action-primary-bg text-action-primary-text'
            : 'text-text-secondary',
        )}
      >
        <List className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
