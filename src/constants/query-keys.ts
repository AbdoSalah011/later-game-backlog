import type { GamesQueryParams } from '@/types/game';

/** Centralized React Query key factory — one source of truth for cache keys. */
export const queryKeys = {
  games: {
    all: ['games'] as const,
    list: (params: GamesQueryParams) => ['games', 'list', params] as const,
    detail: (id: string | number) => ['games', 'detail', id] as const,
    suggested: (id: string | number) => ['games', 'suggested', id] as const,
  },
  genres: {
    all: ['genres'] as const,
  },
  platforms: {
    all: ['platforms'] as const,
  },
  library: {
    all: ['library'] as const,
    list: (status: 'backlog' | 'played') => ['library', status] as const,
  },
} as const;
