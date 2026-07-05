import { cn } from '@/lib/cn';
import type { AgeRating } from '@/types/game';

type BadgeVariant = 'age-mature' | 'age-teen' | 'age-neutral' | 'genre' | 'count';

const AGE_RATING_VARIANT: Record<AgeRating, BadgeVariant> = {
  '18+': 'age-mature',
  '17+': 'age-mature',
  '16+': 'age-mature',
  '13+': 'age-teen',
  '12+': 'age-teen',
  '7+': 'age-neutral',
  '3+': 'age-neutral',
  'N/A': 'age-neutral',
};

const variantClasses: Record<BadgeVariant, string> = {
  'age-mature': 'bg-danger text-white',
  'age-teen': 'bg-amber text-[#3a2e00]',
  'age-neutral': 'bg-text-secondary/70 text-white',
  genre: 'bg-bg-surface text-text-secondary border border-border-subtle',
  count: 'bg-text-primary text-bg-base',
};

export function Badge({
  children,
  variant = 'genre',
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill px-2.5 py-1 text-label-sm font-semibold leading-none',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function AgeRatingBadge({ rating }: { rating: AgeRating }) {
  if (rating === 'N/A') return <Badge variant="age-neutral">N/A</Badge>;
  return <Badge variant={AGE_RATING_VARIANT[rating]}>{rating}</Badge>;
}
