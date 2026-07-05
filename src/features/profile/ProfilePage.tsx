import { useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { signOut } from '@/services/supabase/auth.service';
import { useUiStore } from '@/store';

export default function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const language = useUiStore((s) => s.language);
  const setLanguage = useUiStore((s) => s.setLanguage);

  async function handleSignOut() {
    await signOut();
    navigate(ROUTES.home);
  }

  if (!user) return null;

  return (
    <PageContainer className="max-w-2xl py-16">
      <h1 className="text-heading-lg text-text-primary">Profile</h1>

      <div className="mt-8 flex items-center gap-4 rounded-md border border-border-subtle bg-bg-surface p-6">
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt="" className="h-16 w-16 rounded-pill object-cover" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-pill bg-action-primary-bg text-action-primary-text">
            <UserIcon className="h-8 w-8" aria-hidden="true" />
          </div>
        )}
        <div>
          <p className="text-heading-md text-text-primary">{user.name}</p>
          <p className="text-body-sm text-text-secondary">{user.email}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-6 rounded-md border border-border-subtle bg-bg-surface p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-body-md font-semibold text-text-primary">Theme</p>
            <p className="text-body-sm text-text-secondary">Choose light or dark appearance</p>
          </div>
          <SegmentedControl
            aria-label="Theme preference"
            value={theme}
            onChange={(v) => v !== theme && toggleTheme()}
            options={[
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]}
          />
        </div>

        <div className="flex items-center justify-between border-t border-border-subtle pt-6">
          <div>
            <p className="text-body-md font-semibold text-text-primary">Language</p>
            <p className="text-body-sm text-text-secondary">
              Interface language (RTL supported for Arabic)
            </p>
          </div>
          <SegmentedControl
            aria-label="Language preference"
            value={language}
            onChange={setLanguage}
            options={[
              { value: 'en', label: 'English' },
              { value: 'ar', label: 'العربية' },
            ]}
          />
        </div>
      </div>

      <Button variant="danger" className="mt-8" onClick={handleSignOut}>
        <LogOut className="h-4 w-4" aria-hidden="true" /> Log Out
      </Button>
    </PageContainer>
  );
}
