export type LibraryStatus = 'backlog' | 'played';

export interface LibraryEntry {
  id: string;
  gameId: number;
  game: import('./game').Game;
  status: LibraryStatus;
  addedAt: string;
  playedAt?: string;
}
