import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { StarRating } from '@/components/ui/StarRating';
import { AgeRatingBadge, Badge } from '@/components/ui/Badge';
import { PlatformIcons } from '@/components/ui/PlatformIcons';
import { Button } from '@/components/ui/Button';
import { GameCard } from '@/components/shared/GameCard';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ErrorState } from '@/components/ui/ErrorState';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/utils/format';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useLibraryMutations } from '@/features/library/hooks/useLibraryMutations';
import { GameGallery } from './components/GameGallery';
import { useGameDetailQuery } from './hooks/useGameDetailQuery';

function DetailSkeleton() {
  return (
    <PageContainer className="animate-fade-in py-10">
      <div className="skeleton mb-6 h-6 w-40 rounded-sm" />
      <div className="skeleton mb-8 h-10 w-2/3 rounded-sm" />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <div className="skeleton aspect-video w-full rounded-md" />
        <div className="skeleton h-32 w-full rounded-md" />
      </div>
    </PageContainer>
  );
}

export default function GameDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const { gameQuery, screenshotsQuery, trailersQuery, suggestedQuery } = useGameDetailQuery(id);
  const { isAuthenticated } = useAuth();
  const { addToLibrary, isAdding } = useLibraryMutations();

  if (gameQuery.isLoading) return <DetailSkeleton />;

  if (gameQuery.isError || !gameQuery.data) {
    return (
      <PageContainer className="py-16">
        <ErrorState onRetry={() => gameQuery.refetch()} message="We couldn't load this game." />
      </PageContainer>
    );
  }

  const game = gameQuery.data;

  return (
    <PageContainer className="animate-fade-in py-10">
      <Link
        to={ROUTES.explore}
        className="mb-4 inline-flex items-center gap-1 text-body-sm font-medium text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Explore
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-display-h2 font-display text-text-primary">{game.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-body-sm text-text-secondary">
            <span>{game.genres[0]?.name ?? 'Uncategorized'}</span>
            <span aria-hidden="true">•</span>
            <StarRating rating={game.rating} />
            <span aria-hidden="true">•</span>
            <AgeRatingBadge rating={game.ageRating} />
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <GameGallery
          coverImage={game.backgroundImage}
          screenshots={screenshotsQuery.data ?? []}
          trailers={trailersQuery.data ?? []}
        />

        <div className="flex flex-col gap-6">
          <Button
            className="w-full"
            isLoading={isAdding}
            onClick={() => isAuthenticated && addToLibrary(game.id)}
          >
            Add to Library
          </Button>

          {(screenshotsQuery.data?.length ?? 0) > 4 && (
            <div>
              <h3 className="mb-3 text-heading-md text-text-primary">Gallery</h3>
              <div className="grid grid-cols-2 gap-2">
                {screenshotsQuery.data!.slice(0, 4).map((s, i) => (
                  <div
                    key={s.id}
                    className="relative aspect-square overflow-hidden rounded-sm bg-bg-surface"
                  >
                    <img src={s.imageUrl} alt="" className="h-full w-full object-cover" />
                    {i === 3 && screenshotsQuery.data!.length > 4 && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-heading-md text-white">
                        +{screenshotsQuery.data!.length - 4}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-10 max-w-3xl">
        <h2 className="text-heading-lg text-text-primary">About</h2>
        <p className="mt-3 whitespace-pre-line text-body-md text-text-secondary">
          {game.description || 'No description available for this title yet.'}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <h3 className="mb-2 text-heading-md text-text-primary">Platforms</h3>
          <PlatformIcons platforms={game.platforms} />
        </div>
        <div>
          <h3 className="mb-2 text-heading-md text-text-primary">Release</h3>
          <p className="text-body-md text-text-secondary">{formatDate(game.released)}</p>
        </div>
        {game.developers && game.developers.length > 0 && (
          <div>
            <h3 className="mb-2 text-heading-md text-text-primary">Developer</h3>
            <p className="text-body-md text-text-secondary">{game.developers.join(', ')}</p>
          </div>
        )}
        {game.publishers && game.publishers.length > 0 && (
          <div>
            <h3 className="mb-2 text-heading-md text-text-primary">Publisher</h3>
            <p className="text-body-md text-text-secondary">{game.publishers.join(', ')}</p>
          </div>
        )}
      </div>

      {game.tags.length > 0 && (
        <div className="mt-8">
          <h3 className="mb-3 text-heading-md text-text-primary">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {game.tags.slice(0, 14).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>
      )}

      {game.website && (
        <div className="mt-8">
          <h3 className="mb-2 text-heading-md text-text-primary">Website</h3>
          <a
            href={game.website}
            target="_blank"
            rel="noreferrer noopener"
            className="text-body-md text-text-primary underline"
          >
            {game.website}
          </a>
        </div>
      )}

      {(suggestedQuery.data?.length ?? 0) > 0 && (
        <div className="mt-16">
          <SectionHeader title="You Might Also Like" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {suggestedQuery.data!.map((related) => (
              <GameCard
                key={related.id}
                game={related}
                variant="related"
                onAddToLibrary={() => isAuthenticated && addToLibrary(related.id)}
              />
            ))}
          </div>
        </div>
      )}
    </PageContainer>
  );
}
