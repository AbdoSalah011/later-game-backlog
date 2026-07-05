import { useQuery } from '@tanstack/react-query';
import {
  getGameById,
  getGameScreenshots,
  getGameTrailers,
  getSuggestedGames,
} from '@/services/rawg/games.service';
import { queryKeys } from '@/constants/query-keys';

export function useGameDetailQuery(id: string) {
  const gameQuery = useQuery({
    queryKey: queryKeys.games.detail(id),
    queryFn: () => getGameById(id),
    enabled: !!id,
  });

  const screenshotsQuery = useQuery({
    queryKey: [...queryKeys.games.detail(id), 'screenshots'],
    queryFn: () => getGameScreenshots(id),
    enabled: !!id,
  });

  const trailersQuery = useQuery({
    queryKey: [...queryKeys.games.detail(id), 'trailers'],
    queryFn: () => getGameTrailers(id),
    enabled: !!id,
  });

  const suggestedQuery = useQuery({
    queryKey: queryKeys.games.suggested(id),
    queryFn: () => getSuggestedGames(id),
    enabled: !!id,
  });

  return { gameQuery, screenshotsQuery, trailersQuery, suggestedQuery };
}
