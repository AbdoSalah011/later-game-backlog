import { Search } from 'lucide-react';
import { type InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/cn';

interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ containerClassName, className, ...props }, ref) => {
    return (
      <div className={cn('relative w-full', containerClassName)}>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-secondary"
          aria-hidden="true"
        />
        <input
          ref={ref}
          type="search"
          className={cn(
            'w-full rounded-pill border border-border-subtle bg-bg-surface py-3 pl-12 pr-4',
            'text-body-md text-text-primary placeholder:text-text-secondary',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary',
            className,
          )}
          {...props}
        />
      </div>
    );
  },
);
SearchBar.displayName = 'SearchBar';
