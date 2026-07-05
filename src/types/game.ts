/**
 * Domain types used across the app. These are the "clean" internal shapes —
 * never the raw RAWG API response shapes (see services/rawg/mappers.ts).
 */

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

export interface Genre {
  id: number;
  name: string;
  slug: string;
  imageUrl?: string;
}

export interface Screenshot {
  id: number;
  imageUrl: string;
}

export interface Trailer {
  id: number;
  name: string;
  thumbnailUrl: string;
  videoUrl: string;
}

export type AgeRating = '3+' | '7+' | '12+' | '13+' | '16+' | '17+' | '18+' | 'N/A';

export interface Game {
  id: number;
  slug: string;
  name: string;
  backgroundImage: string | null;
  rating: number;
  ageRating: AgeRating;
  released: string | null;
  genres: Genre[];
  platforms: Platform[];
  tags: string[];
  description?: string;
  website?: string;
  developers?: string[];
  publishers?: string[];
  screenshots?: Screenshot[];
  trailers?: Trailer[];
}

export interface GamesQueryParams {
  search?: string;
  genre?: string;
  platform?: string;
  ordering?: 'popularity' | '-rating' | '-released' | 'name';
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  count: number;
  nextPage: number | null;
  previousPage: number | null;
  totalPages: number;
}
