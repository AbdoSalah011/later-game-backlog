import { Star } from 'lucide-react';

export function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`Rating: ${rating.toFixed(1)} out of 5`}>
      <Star className="h-4 w-4 fill-amber text-amber" aria-hidden="true" />
      <span className="text-body-sm font-medium text-text-secondary">{rating.toFixed(1)}</span>
    </div>
  );
}
