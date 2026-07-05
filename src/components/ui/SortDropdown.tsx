import { ChevronDown } from 'lucide-react';

interface SortOption {
  value: string;
  label: string;
}

export function SortDropdown({
  value,
  onChange,
  options,
  label = 'Sort',
}: {
  value: string;
  onChange: (value: string) => void;
  options: SortOption[];
  label?: string;
}) {
  return (
    <div className="relative inline-flex items-center">
      <label className="sr-only" htmlFor="sort-select">
        {label}
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-pill border border-border-subtle bg-bg-surface py-2.5 pl-4 pr-10
          text-body-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {label}: {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 h-4 w-4 text-text-secondary"
        aria-hidden="true"
      />
    </div>
  );
}
