import { useQuery } from '@tanstack/react-query';
import { getGenres } from '@/services/rawg/genres.service';
import { queryKeys } from '@/constants/query-keys';

export function useGenresQuery() {
  return useQuery({ queryKey: queryKeys.genres.all, queryFn: getGenres, staleTime: Infinity });
}
