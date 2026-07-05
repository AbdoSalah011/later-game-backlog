import { useState } from 'react';
import { Filter, X } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { SearchBar } from '@/components/ui/SearchBar';
import { SortDropdown } from '@/components/ui/SortDropdown';
import { ViewToggle } from '@/components/ui/ViewToggle';
import { Pagination } from '@/components/ui/Pagination';
import { GameCard } from '@/components/shared/GameCard';
import { SkeletonGrid } from '@/components/ui/SkeletonCard';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { useUiStore } from '@/store';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useLibraryMutations } from '@/features/library/hooks/useLibraryMutations';
import { debounce } from '@/utils/debounce';
import { FilterSidebar } from './components/FilterSidebar';
import { useExploreFilters } from './hooks/useExploreFilters';
import { useGamesQuery } from './hooks/useGamesQuery';

const SORT_OPTIONS = [
  { value: 'popularity', label: 'Popularity' },
  { value: '-rating', label: 'Top Rated' },
  { value: '-released', label: 'Newest' },
  { value: 'name', label: 'Name (A-Z)' },
];

export default function ExplorePage() {
  const { filters, updateFilter, setPage } = useExploreFilters();
  const { data, isLoading, isError, refetch } = useGamesQuery(filters);
  const viewMode = useUiStore((s) => s.exploreViewMode);
  const setViewMode = useUiStore((s) => s.setExploreViewMode);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(filters.search ?? '');

  const { isAuthenticated } = useAuth();
  const { addToLibrary, isAdding } = useLibraryMutations();

  const debouncedSearch = debounce(
    (value: string) => updateFilter('search', value || undefined),
    400,
  );

  function handleSearchChange(value: string) {
    setSearchInput(value);
    debouncedSearch(value);
  }

  return (
    <PageContainer className="py-10">
      <div className="flex flex-col gap-10 lg:flex-row">
        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar
            activeGenre={filters.genre}
            activePlatform={filters.platform}
            onGenreChange={(v) => updateFilter('genre', v)}
            onPlatformChange={(v) => updateFilter('platform', v)}
          />
        </div>

        {/* Mobile filter drawer */}
        <Button
          variant="secondary"
          size="sm"
          className="lg:hidden"
          onClick={() => setIsMobileFiltersOpen(true)}
          aria-haspopup="dialog"
        >
          <Filter className="h-4 w-4" aria-hidden="true" /> Filters
        </Button>

        {isMobileFiltersOpen && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
          >
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setIsMobileFiltersOpen(false)}
              aria-hidden="true"
            />
            <div className="relative ml-auto flex h-full w-80 max-w-full flex-col overflow-y-auto bg-bg-base p-6">
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="mb-4 self-end p-2"
              >
                <X className="h-5 w-5" />
              </button>
              <FilterSidebar
                activeGenre={filters.genre}
                activePlatform={filters.platform}
                onGenreChange={(v) => updateFilter('genre', v)}
                onPlatformChange={(v) => updateFilter('platform', v)}
              />
            </div>
          </div>
        )}

        <div className="flex-1">
          <h1 className="text-heading-lg text-text-primary">All Games</h1>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchBar
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search…"
              aria-label="Search games"
              containerClassName="sm:max-w-md"
            />
            <div className="flex items-center gap-3">
              <SortDropdown
                value={filters.ordering ?? 'popularity'}
                onChange={(v) => updateFilter('sort', v)}
                options={SORT_OPTIONS}
              />
              <ViewToggle value={viewMode} onChange={setViewMode} />
            </div>
          </div>

          {data && (
            <p className="mt-4 text-body-sm text-text-secondary">
              Showing {new Intl.NumberFormat().format(data.count)} results
            </p>
          )}

          <div className="mt-6">
            {isLoading && <SkeletonGrid count={12} />}

            {isError && (
              <ErrorState onRetry={() => refetch()} message="We couldn't load games right now." />
            )}

            {!isLoading && !isError && data && data.items.length === 0 && (
              <EmptyState title="No games found" message="Try adjusting your search or filters." />
            )}

            {!isLoading && !isError && data && data.items.length > 0 && (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                    : 'flex flex-col gap-4'
                }
              >
                {data.items.map((game) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    variant="default"
                    isAdding={isAdding}
                    onAddToLibrary={() => isAuthenticated && addToLibrary(game.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {data && (
            <div className="mt-10">
              <Pagination
                currentPage={filters.page ?? 1}
                totalPages={data.totalPages}
                onPageChange={setPage}
              />
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
