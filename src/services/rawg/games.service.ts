import { rawgClient } from '@/api/axiosClient';
import { GAMES_PAGE_SIZE } from '@/constants/app';
import type { Game, GamesQueryParams, PaginatedResult, Screenshot, Trailer } from '@/types/game';
import { mapGame, mapPaginated, mapScreenshot, mapTrailer } from './mappers';
import type { RawgGame, RawgListResponse, RawgMovie, RawgScreenshot } from './types';

const ORDERING_MAP: Record<NonNullable<GamesQueryParams['ordering']>, string> = {
  popularity: '-added',
  '-rating': '-rating',
  '-released': '-released',
  name: 'name',
};

export async function getGames(params: GamesQueryParams): Promise<PaginatedResult<Game>> {
  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? GAMES_PAGE_SIZE;

  const { data } = await rawgClient.get<RawgListResponse<RawgGame>>('/games', {
    params: {
      page,
      page_size: pageSize,
      search: params.search || undefined,
      genres: params.genre || undefined,
      platforms: params.platform || undefined,
      ordering: params.ordering ? ORDERING_MAP[params.ordering] : ORDERING_MAP.popularity,
    },
  });

  return mapPaginated(data, mapGame, page, pageSize);
}

export async function getGameById(id: string | number): Promise<Game> {
  const { data } = await rawgClient.get<RawgGame>(`/games/${id}`);
  return mapGame(data);
}

export async function getGameScreenshots(id: string | number): Promise<Screenshot[]> {
  const { data } = await rawgClient.get<RawgListResponse<RawgScreenshot>>(
    `/games/${id}/screenshots`,
  );
  return data.results.map(mapScreenshot);
}

export async function getGameTrailers(id: string | number): Promise<Trailer[]> {
  const { data } = await rawgClient.get<RawgListResponse<RawgMovie>>(`/games/${id}/movies`);
  return data.results.map(mapTrailer);
}

export async function getSuggestedGames(id: string | number): Promise<Game[]> {
  const { data } = await rawgClient.get<RawgListResponse<RawgGame>>(`/games/${id}/suggested`, {
    params: { page_size: 4 },
  });
  return data.results.map(mapGame);
}
