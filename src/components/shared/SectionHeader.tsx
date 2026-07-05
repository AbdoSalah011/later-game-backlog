import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function SectionHeader({ title, seeAllHref }: { title: string; seeAllHref?: string }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-heading-lg text-text-primary">{title}</h2>
      {seeAllHref && (
        <Link
          to={seeAllHref}
          className="flex items-center gap-1 text-body-sm font-semibold text-text-secondary hover:text-text-primary"
        >
          See All <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
