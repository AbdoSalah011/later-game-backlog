import { Link } from 'react-router-dom';
import { ExternalLink, Trash2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { AgeRatingBadge } from '@/components/ui/Badge';
import { StarRating } from '@/components/ui/StarRating';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import type { Game } from '@/types/game';
import { formatDate } from '@/utils/format';

export type GameCardVariant = 'default' | 'library-backlog' | 'library-played' | 'related';

interface GameCardProps {
  game: Game;
  variant?: GameCardVariant;
  onAddToLibrary?: () => void;
  onMarkAsPlayed?: () => void;
  onRemove?: () => void;
  isAdding?: boolean;
  addedAt?: string;
  playedAt?: string;
}

export function GameCard({
  game,
  variant = 'default',
  onAddToLibrary,
  onMarkAsPlayed,
  onRemove,
  isAdding,
  addedAt,
  playedAt,
}: GameCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.15 }}
      className="group flex flex-col overflow-hidden rounded-md"
    >
      <Link
        to={ROUTES.gameDetail(game.id)}
        className="relative block aspect-[3/4] w-full overflow-hidden rounded-md bg-bg-surface"
      >
        {game.backgroundImage ? (
          <img
            src={game.backgroundImage}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-bg-surface text-text-secondary">
            No image
          </div>
        )}
        {variant === 'default' && (
          <span
            className="absolute right-2 top-2 rounded-sm bg-bg-base/90 p-1.5 text-text-primary opacity-0 shadow-hover transition-opacity group-hover:opacity-100"
            aria-hidden="true"
          >
            <ExternalLink className="h-4 w-4" />
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-1 pt-3">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={ROUTES.gameDetail(game.id)}
            className="line-clamp-1 text-heading-md text-text-primary hover:underline"
          >
            {game.name}
          </Link>
          <AgeRatingBadge rating={game.ageRating} />
        </div>
        <p className="text-body-sm text-text-secondary">
          {game.genres[0]?.name ?? 'Uncategorized'}
        </p>
        <StarRating rating={game.rating} />

        {(variant === 'library-backlog' || variant === 'library-played') && addedAt && (
          <p className="text-label-sm text-text-secondary">
            {variant === 'library-played' && playedAt
              ? `Played on ${formatDate(playedAt)}`
              : `Added ${formatDate(addedAt)}`}
          </p>
        )}

        <div className="mt-2 flex gap-2">
          {variant === 'default' && (
            <Button size="sm" className="flex-1" onClick={onAddToLibrary} isLoading={isAdding}>
              Add to Library
            </Button>
          )}
          {variant === 'related' && (
            <Button size="sm" className="flex-1" onClick={onAddToLibrary} isLoading={isAdding}>
              Add to Library
            </Button>
          )}
          {variant === 'library-backlog' && (
            <>
              <Button size="sm" className="flex-1" onClick={onMarkAsPlayed}>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Mark as Played
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={onRemove}
                aria-label={`Remove ${game.name} from backlog`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </Button>
            </>
          )}
          {variant === 'library-played' && (
            <Button size="sm" variant="danger" className="flex-1" onClick={onRemove}>
              <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
