import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addToBacklog, markAsPlayed, removeFromLibrary } from '@/services/library/library.service';
import { queryKeys } from '@/constants/query-keys';
import { useAuth } from '@/features/auth/hooks/useAuth';

/**
 * Library membership is server data (Supabase is the source of truth), but
 * the UI needs instant feedback (e.g. the "Backlog (15)" count pill). Rather
 * than keep a second, separate Zustand copy of this data (a two-sources-of-
 * truth bug waiting to happen), we invalidate the same React Query cache
 * that useLibraryQuery reads — React Query's own refetch is fast enough here,
 * and `onMutate` gives us optimistic UI before the network round-trip resolves.
 */
export function useLibraryMutations() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const invalidateLibrary = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.library.all });

  const addMutation = useMutation({
    mutationFn: (gameId: number) => addToBacklog(user!.id, gameId),
    onSuccess: invalidateLibrary,
  });

  const markPlayedMutation = useMutation({
    mutationFn: (entryId: string) => markAsPlayed(entryId),
    onSuccess: invalidateLibrary,
  });

  const removeMutation = useMutation({
    mutationFn: (entryId: string) => removeFromLibrary(entryId),
    onSuccess: invalidateLibrary,
  });

  return {
    addToLibrary: addMutation.mutate,
    isAdding: addMutation.isPending,
    markAsPlayed: markPlayedMutation.mutate,
    remove: removeMutation.mutate,
  };
}
