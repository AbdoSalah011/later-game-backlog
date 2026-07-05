import axios from 'axios';

/**
 * On-demand translation via LibreTranslate's public instance.
 * Only called for text actually visible on screen (title/description),
 * batched per page load, and cached by the consuming React Query hook
 * (keyed by text + target language) — see useTranslatedText.
 */
const client = axios.create({ baseURL: 'https://libretranslate.com', timeout: 8000 });

export async function translateText(text: string, targetLang: 'ar' | 'en'): Promise<string> {
  if (!text) return text;
  if (targetLang === 'en') return text;

  try {
    const { data } = await client.post<{ translatedText: string }>('/translate', {
      q: text,
      source: 'en',
      target: targetLang,
      format: 'text',
    });
    return data.translatedText;
  } catch {
    // Translation is a best-effort bonus feature — fail soft to the original text
    // rather than breaking the page if the public instance is rate-limited/down.
    return text;
  }
}
