import { useSearchParams } from 'react-router-dom';
import { useCallback, useMemo } from 'react';
import type { GamesQueryParams } from '@/types/game';

/**
 * Filters/search/sort/page live in the URL, not component state —
 * this makes filtered Explore views bookmarkable/shareable and gives
 * React Query a natural, serializable cache key (see useGamesQuery).
 */
export function useExploreFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: GamesQueryParams = useMemo(
    () => ({
      search: searchParams.get('search') ?? undefined,
      genre: searchParams.get('genre') ?? undefined,
      platform: searchParams.get('platform') ?? undefined,
      ordering: (searchParams.get('sort') as GamesQueryParams['ordering']) ?? 'popularity',
      page: Number(searchParams.get('page') ?? '1'),
    }),
    [searchParams],
  );

  const updateFilter = useCallback(
    (key: string, value: string | undefined) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (value) {
          next.set(key, value);
        } else {
          next.delete(key);
        }
        if (key !== 'page') next.delete('page'); // reset pagination on any filter change
        return next;
      });
    },
    [setSearchParams],
  );

  const setPage = useCallback(
    (page: number) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set('page', String(page));
        return next;
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setSearchParams],
  );

  return { filters, updateFilter, setPage };
}
