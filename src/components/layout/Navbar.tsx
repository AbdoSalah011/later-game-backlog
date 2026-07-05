import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LaterMark } from '@/components/shared/LaterMark';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useAuthStore } from '@/store';
import { signOut } from '@/services/supabase/auth.service';
import { cn } from '@/lib/cn';

const NAV_LINKS = [
  { to: ROUTES.home, label: 'Home' },
  { to: ROUTES.explore, label: 'Explore' },
  { to: ROUTES.library, label: 'Library' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate(ROUTES.home);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-bg-base/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-16">
        <Link
          to={ROUTES.home}
          className="flex items-center gap-2 font-display text-heading-md text-text-primary"
        >
          <LaterMark className="h-7 w-7" />
          LATER
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'text-body-md font-medium',
                  isActive
                    ? 'text-text-primary font-bold'
                    : 'text-text-secondary hover:text-text-primary',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              <Link
                to={ROUTES.profile}
                className="text-body-sm font-semibold text-text-primary hover:underline"
              >
                {user.name}
              </Link>
              <Button size="sm" variant="secondary" onClick={handleSignOut}>
                Log Out
              </Button>
            </div>
          ) : (
            <Link to={ROUTES.login} className="hidden md:block">
              <Button size="sm">Login</Button>
            </Link>
          )}

          <button
            className="p-2 md:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          className="border-t border-border-subtle px-6 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="text-body-md font-medium text-text-primary"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              {user ? (
                <button onClick={handleSignOut} className="text-body-md font-medium text-danger">
                  Log Out
                </button>
              ) : (
                <Link
                  to={ROUTES.login}
                  onClick={() => setIsOpen(false)}
                  className="text-body-md font-medium text-text-primary"
                >
                  Login
                </Link>
              )}
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
