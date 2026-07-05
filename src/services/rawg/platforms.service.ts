import { rawgClient } from '@/api/axiosClient';
import type { Platform } from '@/types/game';
import type { RawgListResponse } from './types';

interface RawgPlatform {
  id: number;
  name: string;
  slug: string;
}

export async function getPlatforms(): Promise<Platform[]> {
  const { data } = await rawgClient.get<RawgListResponse<RawgPlatform>>('/platforms/lists/parents');
  return data.results.map((p) => ({ id: p.id, name: p.name, slug: p.slug }));
}
