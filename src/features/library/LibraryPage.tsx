import { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { SortDropdown } from '@/components/ui/SortDropdown';
import { ViewToggle } from '@/components/ui/ViewToggle';
import { GameCard } from '@/components/shared/GameCard';
import { SkeletonGrid } from '@/components/ui/SkeletonCard';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { Link } from 'react-router-dom';
import { PackagePlus } from 'lucide-react';
import { useUiStore } from '@/store';
import type { LibraryStatus } from '@/types/library';
import { useLibraryQuery } from './hooks/useLibraryQuery';
import { useLibraryMutations } from './hooks/useLibraryMutations';

export default function LibraryPage() {
  const [status, setStatus] = useState<LibraryStatus>('backlog');
  const viewMode = useUiStore((s) => s.libraryViewMode);
  const setViewMode = useUiStore((s) => s.setLibraryViewMode);

  const { data, isLoading, isError, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useLibraryQuery(status);
  const { markAsPlayed, remove } = useLibraryMutations();

  const entries = data?.pages.flatMap((p) => p.entries) ?? [];
  const total = data?.pages[0]?.total ?? 0;

  return (
    <PageContainer className="py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-heading-lg text-text-primary">Library</h1>
        <div className="flex items-center gap-3">
          <SortDropdown
            value="recent"
            onChange={() => undefined}
            options={[{ value: 'recent', label: 'Recently Added' }]}
            label="Sort"
          />
          <ViewToggle value={viewMode} onChange={setViewMode} />
        </div>
      </div>

      <div className="mt-6">
        <SegmentedControl
          aria-label="Library status"
          value={status}
          onChange={setStatus}
          options={[
            { value: 'backlog', label: `Backlog${status === 'backlog' ? ` (${total})` : ''}` },
            { value: 'played', label: `Played${status === 'played' ? ` (${total})` : ''}` },
          ]}
        />
      </div>

      <div className="mt-8">
        {isLoading && <SkeletonGrid count={8} />}

        {isError && (
          <ErrorState onRetry={() => refetch()} message="We couldn't load your library." />
        )}

        {!isLoading && !isError && entries.length === 0 && (
          <EmptyState
            icon={<PackagePlus className="h-12 w-12 text-text-secondary" aria-hidden="true" />}
            title={
              status === 'backlog'
                ? 'Your backlog is empty'
                : "You haven't marked anything as played"
            }
            message={
              status === 'backlog'
                ? 'Browse games and add the ones you want to play for later.'
                : 'Once you finish a game from your backlog, mark it as played to log it here.'
            }
            action={
              <Link to={ROUTES.explore}>
                <Button size="sm">Browse Games</Button>
              </Link>
            }
          />
        )}

        {!isLoading && !isError && entries.length > 0 && (
          <>
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  : 'flex flex-col gap-4'
              }
            >
              {entries.map((entry) => (
                <GameCard
                  key={entry.id}
                  game={entry.game}
                  variant={status === 'backlog' ? 'library-backlog' : 'library-played'}
                  addedAt={entry.addedAt}
                  playedAt={entry.playedAt}
                  onMarkAsPlayed={() => markAsPlayed(entry.id)}
                  onRemove={() => remove(entry.id)}
                />
              ))}
            </div>

            {hasNextPage && (
              <div className="mt-10 flex justify-center">
                <Button
                  variant="secondary"
                  onClick={() => fetchNextPage()}
                  isLoading={isFetchingNextPage}
                >
                  Load More
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </PageContainer>
  );
}
