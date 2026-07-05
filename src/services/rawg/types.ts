/** Raw RAWG API response shapes — never used directly outside this folder. */

export interface RawgPlatformWrapper {
  platform: { id: number; name: string; slug: string };
}

export interface RawgGenre {
  id: number;
  name: string;
  slug: string;
  image_background?: string;
}

export interface RawgGame {
  id: number;
  slug: string;
  name: string;
  background_image: string | null;
  rating: number;
  esrb_rating: { name: string; slug: string } | null;
  released: string | null;
  genres: RawgGenre[];
  platforms: RawgPlatformWrapper[] | null;
  tags: { id: number; name: string }[];
  description_raw?: string;
  website?: string;
  developers?: { id: number; name: string }[];
  publishers?: { id: number; name: string }[];
}

export interface RawgListResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface RawgScreenshot {
  id: number;
  image: string;
}

export interface RawgMovie {
  id: number;
  name: string;
  preview: string;
  data: { 480: string; max: string };
}
