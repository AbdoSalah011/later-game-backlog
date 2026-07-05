import { supabase } from '@/services/supabase/client';
import { getGameById } from '@/services/rawg/games.service';
import type { LibraryEntry, LibraryStatus } from '@/types/library';

/**
 * Library entries are stored in Supabase as { id, user_id, game_id, status, added_at, played_at }.
 * We only persist the RAWG game id + status server-side, then hydrate full game data
 * client-side via React Query's cache (games are already fetched/cached elsewhere,
 * so this avoids duplicating the entire game payload in our own database).
 */

interface LibraryRow {
  id: string;
  game_id: number;
  status: LibraryStatus;
  added_at: string;
  played_at: string | null;
}

export async function getLibraryEntries(
  userId: string,
  status: LibraryStatus,
): Promise<LibraryEntry[]> {
  const { data, error } = await supabase
    .from('library_entries')
    .select('*')
    .eq('user_id', userId)
    .eq('status', status)
    .order('added_at', { ascending: false });

  if (error) throw new Error(error.message);

  const rows = (data ?? []) as LibraryRow[];
  const games = await Promise.all(rows.map((row) => getGameById(row.game_id)));

  return rows.map((row, i) => ({
    id: row.id,
    gameId: row.game_id,
    game: games[i]!,
    status: row.status,
    addedAt: row.added_at,
    playedAt: row.played_at ?? undefined,
  }));
}

export async function addToBacklog(userId: string, gameId: number): Promise<void> {
  const { error } = await supabase
    .from('library_entries')
    .upsert(
      { user_id: userId, game_id: gameId, status: 'backlog', added_at: new Date().toISOString() },
      { onConflict: 'user_id,game_id' },
    );
  if (error) throw new Error(error.message);
}

export async function markAsPlayed(entryId: string): Promise<void> {
  const { error } = await supabase
    .from('library_entries')
    .update({ status: 'played', played_at: new Date().toISOString() })
    .eq('id', entryId);
  if (error) throw new Error(error.message);
}

export async function removeFromLibrary(entryId: string): Promise<void> {
  const { error } = await supabase.from('library_entries').delete().eq('id', entryId);
  if (error) throw new Error(error.message);
}
