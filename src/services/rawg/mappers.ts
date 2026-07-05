import type {
  AgeRating,
  Game,
  Genre,
  PaginatedResult,
  Platform,
  Screenshot,
  Trailer,
} from '@/types/game';
import type { RawgGame, RawgGenre, RawgListResponse, RawgMovie, RawgScreenshot } from './types';

const ESRB_TO_AGE_RATING: Record<string, AgeRating> = {
  everyone: '3+',
  'everyone-10-plus': '7+',
  teen: '13+',
  mature: '17+',
  'adults-only': '18+',
  'rating-pending': 'N/A',
};

export function mapGenre(raw: RawgGenre): Genre {
  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    imageUrl: raw.image_background,
  };
}

export function mapGame(raw: RawgGame): Game {
  return {
    id: raw.id,
    slug: raw.slug,
    name: raw.name,
    backgroundImage: raw.background_image,
    rating: raw.rating,
    ageRating: raw.esrb_rating ? (ESRB_TO_AGE_RATING[raw.esrb_rating.slug] ?? 'N/A') : 'N/A',
    released: raw.released,
    genres: raw.genres.map(mapGenre),
    platforms: (raw.platforms ?? []).map((p): Platform => ({
      id: p.platform.id,
      name: p.platform.name,
      slug: p.platform.slug,
    })),
    tags: raw.tags?.map((t) => t.name) ?? [],
    description: raw.description_raw,
    website: raw.website,
    developers: raw.developers?.map((d) => d.name),
    publishers: raw.publishers?.map((p) => p.name),
  };
}

export function mapScreenshot(raw: RawgScreenshot): Screenshot {
  return { id: raw.id, imageUrl: raw.image };
}

export function mapTrailer(raw: RawgMovie): Trailer {
  return { id: raw.id, name: raw.name, thumbnailUrl: raw.preview, videoUrl: raw.data.max };
}

export function mapPaginated<TRaw, TMapped>(
  raw: RawgListResponse<TRaw>,
  mapper: (item: TRaw) => TMapped,
  currentPage: number,
  pageSize: number,
): PaginatedResult<TMapped> {
  return {
    items: raw.results.map(mapper),
    count: raw.count,
    nextPage: raw.next ? currentPage + 1 : null,
    previousPage: raw.previous ? currentPage - 1 : null,
    totalPages: Math.max(1, Math.ceil(raw.count / pageSize)),
  };
}
