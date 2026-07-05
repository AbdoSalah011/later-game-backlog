import { useQuery } from '@tanstack/react-query';
import { getGames } from '@/services/rawg/games.service';
import { queryKeys } from '@/constants/query-keys';
import type { GamesQueryParams } from '@/types/game';

export function useGamesQuery(params: GamesQueryParams) {
  return useQuery({
    queryKey: queryKeys.games.list(params),
    queryFn: () => getGames(params),
    placeholderData: (previousData) => previousData,
  });
}
