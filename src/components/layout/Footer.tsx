import { Link } from 'react-router-dom';
import { Instagram, Twitter, Mail } from 'lucide-react';
import { LaterMark } from '@/components/shared/LaterMark';
import { ROUTES } from '@/constants/routes';

/** Footer is fixed dark in both light and dark themes, per the Figma finding. */
export function Footer() {
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-16">
        <div className="mb-12 flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <p className="text-heading-md">Play at your own pace.</p>
            <div className="mt-4 flex gap-4">
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                className="text-white/70 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                aria-label="X (Twitter)"
                className="text-white/70 hover:text-white"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="mailto:hello@later.app"
                aria-label="Email"
                className="text-white/70 hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <p className="mb-4 text-body-sm text-white/50">Quick Links</p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link to={ROUTES.home} className="font-semibold hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link to={ROUTES.explore} className="font-semibold hover:underline">
                  Explore
                </Link>
              </li>
              <li>
                <Link to={ROUTES.library} className="font-semibold hover:underline">
                  Library
                </Link>
              </li>
              <li>
                <Link to={ROUTES.profile} className="font-semibold hover:underline">
                  Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <LaterMark className="h-12 w-12 text-white" />

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-label-sm text-white/50 md:flex-row md:justify-between">
          <a href="https://github.com" className="hover:text-white hover:underline">
            https://github.com/your-org/later
          </a>
          <p>Copyright © {new Date().getFullYear()} LATER</p>
          <p>Powered by RAWG API</p>
        </div>
      </div>
    </footer>
  );
}
