import { useQuery } from '@tanstack/react-query';
import { getPlatforms } from '@/services/rawg/platforms.service';
import { queryKeys } from '@/constants/query-keys';

export function usePlatformsQuery() {
  return useQuery({
    queryKey: queryKeys.platforms.all,
    queryFn: getPlatforms,
    staleTime: Infinity,
  });
}
