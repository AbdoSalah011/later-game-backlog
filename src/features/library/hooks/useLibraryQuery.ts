import { useInfiniteQuery } from '@tanstack/react-query';
import { getLibraryEntries } from '@/services/library/library.service';
import { queryKeys } from '@/constants/query-keys';
import { LIBRARY_PAGE_SIZE } from '@/constants/app';
import { useAuth } from '@/features/auth/hooks/useAuth';
import type { LibraryStatus } from '@/types/library';

/**
 * Library uses "Load More" (infinite query), not numbered pagination —
 * an intentional difference from Explore: users are browsing their own
 * small collection, not a huge catalog, so a continuous list feels better.
 */
export function useLibraryQuery(status: LibraryStatus) {
  const { user } = useAuth();

  return useInfiniteQuery({
    queryKey: [...queryKeys.library.list(status), user?.id],
    queryFn: async ({ pageParam }) => {
      const all = await getLibraryEntries(user!.id, status);
      const start = pageParam * LIBRARY_PAGE_SIZE;
      return {
        entries: all.slice(start, start + LIBRARY_PAGE_SIZE),
        total: all.length,
        nextPage: start + LIBRARY_PAGE_SIZE < all.length ? pageParam + 1 : undefined,
      };
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    enabled: !!user,
  });
}
