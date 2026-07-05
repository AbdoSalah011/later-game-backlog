import { rawgClient } from '@/api/axiosClient';
import type { Genre } from '@/types/game';
import { mapGenre } from './mappers';
import type { RawgGenre, RawgListResponse } from './types';

export async function getGenres(): Promise<Genre[]> {
  const { data } = await rawgClient.get<RawgListResponse<RawgGenre>>('/genres');
  return data.results.map(mapGenre);
}
