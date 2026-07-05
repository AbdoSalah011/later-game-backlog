import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(150,150,150,0.08),transparent_70%)]" />
      <h1 className="font-display text-[8rem] leading-none text-text-primary sm:text-[10rem]">
        404
      </h1>
      <p className="mt-2 text-body-md text-text-secondary">
        Maybe later. This page isn&apos;t ready to be found yet.
      </p>
      <Link to={ROUTES.home} className="mt-6">
        <Button>Take Me Back</Button>
      </Link>
    </div>
  );
}
