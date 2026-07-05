import { Languages } from 'lucide-react';
import { useUiStore } from '@/store';

export function LanguageToggle() {
  const language = useUiStore((s) => s.language);
  const setLanguage = useUiStore((s) => s.setLanguage);

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
      aria-label={`Switch language, currently ${language === 'en' ? 'English' : 'Arabic'}`}
      className="flex items-center gap-1 rounded-sm p-2 text-text-primary hover:bg-bg-surface"
    >
      <Languages className="h-5 w-5" aria-hidden="true" />
      <span className="text-label-sm font-semibold uppercase">{language}</span>
    </button>
  );
}
