import type { ReactNode } from 'react';
import { PackageOpen } from 'lucide-react';

export function EmptyState({
  title,
  message,
  icon,
  action,
}: {
  title: string;
  message: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-md border border-dashed border-border-subtle px-6 py-20 text-center">
      {icon ?? <PackageOpen className="h-12 w-12 text-text-secondary" aria-hidden="true" />}
      <div>
        <h3 className="text-heading-md text-text-primary">{title}</h3>
        <p className="mt-1 max-w-sm text-body-sm text-text-secondary">{message}</p>
      </div>
      {action}
    </div>
  );
}
