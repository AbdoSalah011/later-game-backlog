import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ChevronDown, Search, Bookmark, ListChecks, MessageSquare } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { GameCard } from '@/components/shared/GameCard';
import { Button } from '@/components/ui/Button';
import { SkeletonGrid } from '@/components/ui/SkeletonCard';
import { ErrorState } from '@/components/ui/ErrorState';
import { ROUTES } from '@/constants/routes';
import { APP_NAME, APP_TAGLINE } from '@/constants/app';
import { queryKeys } from '@/constants/query-keys';
import { getGames } from '@/services/rawg/games.service';
import { useGenresQuery } from '@/features/explore/hooks/useGenresQuery';
import { usePlatformsQuery } from '@/features/explore/hooks/usePlatformsQuery';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useLibraryMutations } from '@/features/library/hooks/useLibraryMutations';

const HOW_IT_WORKS = [
  { icon: Search, title: 'Discover', description: 'Browse games across every platform.' },
  {
    icon: Bookmark,
    title: 'Save',
    description: 'Add anything that catches your eye to your library.',
  },
  { icon: ListChecks, title: 'Track', description: 'Mark games as played, keep a running log.' },
];

export default function HomePage() {
  const featuredQuery = useQuery({
    queryKey: queryKeys.games.list({ ordering: 'popularity', page: 1, pageSize: 3 }),
    queryFn: () => getGames({ ordering: 'popularity', page: 1, pageSize: 3 }),
  });
  const { data: genres = [] } = useGenresQuery();
  const { data: platforms = [] } = usePlatformsQuery();
  const { isAuthenticated } = useAuth();
  const { addToLibrary, isAdding } = useLibraryMutations();

  return (
    <div>
      {/* Hero */}
      <section className="flex flex-col items-center px-6 py-20 text-center lg:py-32">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-display-hero text-text-primary"
        >
          {APP_NAME}
        </motion.h1>
        <p className="mt-4 text-body-md text-text-secondary">{APP_TAGLINE}</p>
        <ChevronDown
          className="mt-6 h-6 w-6 animate-bounce-chevron text-text-secondary"
          aria-hidden="true"
        />
      </section>

      {platforms.length > 0 && (
        <div className="border-y border-border-subtle bg-bg-surface py-8">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6">
            {platforms.slice(0, 4).map((platform) => (
              <span key={platform.id} className="text-heading-md font-bold text-text-secondary">
                {platform.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <PageContainer className="flex flex-col gap-20 pb-24 pt-20">
        {/* Featured */}
        <section aria-labelledby="featured-heading">
          <SectionHeader title="Featured" seeAllHref={ROUTES.explore} />
          {featuredQuery.isLoading && <SkeletonGrid count={3} />}
          {featuredQuery.isError && <ErrorState onRetry={() => featuredQuery.refetch()} />}
          {featuredQuery.data && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredQuery.data.items.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  isAdding={isAdding}
                  onAddToLibrary={() => isAuthenticated && addToLibrary(game.id)}
                />
              ))}
            </div>
          )}
        </section>

        {/* How LATER works */}
        <section className="-mx-6 rounded-md bg-footer px-6 py-16 text-white lg:-mx-16 lg:px-16">
          <h2 className="text-center font-display text-display-h2">How LATER works</h2>
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-3">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.title} className="flex flex-col items-center text-center">
                <step.icon className="h-8 w-8 text-danger" aria-hidden="true" />
                <h3 className="mt-3 text-heading-md">{step.title}</h3>
                <p className="mt-1 text-body-sm text-white/70">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Genres */}
        <section>
          <SectionHeader title="Genres" seeAllHref={ROUTES.explore} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {genres.slice(0, 6).map((genre) => (
              <Link
                key={genre.id}
                to={`${ROUTES.explore}?genre=${genre.id}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-md bg-bg-surface"
              >
                {genre.imageUrl && (
                  <img
                    src={genre.imageUrl}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4 text-heading-md font-bold text-white">
                  {genre.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-heading-lg text-text-primary">About</h2>
          <p className="max-w-md text-body-md text-text-secondary">
            Every &ldquo;I&apos;ll play that later&rdquo; finally has a home.
          </p>
          <Button variant="secondary">Read More</Button>
        </section>

        {/* Library preview */}
        {isAuthenticated && (
          <section>
            <SectionHeader title="Your Library" seeAllHref={ROUTES.library} />
            <div className="rounded-md border border-border-subtle bg-bg-surface p-6">
              <p className="text-body-md text-text-secondary">
                Jump back into your{' '}
                <Link to={ROUTES.library} className="font-semibold text-text-primary underline">
                  Backlog and Played
                </Link>{' '}
                lists.
              </p>
            </div>
          </section>
        )}

        {/* Feedback CTA */}
        <section className="-mx-6 flex flex-col items-center gap-4 rounded-md bg-footer px-6 py-16 text-center text-white lg:-mx-16 lg:px-16">
          <MessageSquare className="h-8 w-8" aria-hidden="true" />
          <h2 className="text-heading-lg">Got feedback or found a bug?</h2>
          <p className="text-body-md text-white/70">We&apos;d love to hear from you.</p>
          <a href="mailto:hello@later.app">
            <Button variant="secondary" className="border-white text-white hover:bg-white/10">
              Contact Us
            </Button>
          </a>
        </section>
      </PageContainer>
    </div>
  );
}
