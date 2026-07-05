import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';

export function ErrorState({
  title = 'Something went wrong',
  message = 'We couldn’t load this content. Please try again.',
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-md border border-border-subtle bg-bg-surface px-6 py-16 text-center">
      <AlertTriangle className="h-10 w-10 text-danger" aria-hidden="true" />
      <div>
        <h3 className="text-heading-md text-text-primary">{title}</h3>
        <p className="mt-1 text-body-sm text-text-secondary">{message}</p>
      </div>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
}
