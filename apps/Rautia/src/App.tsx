import { useEffect, useState } from 'react';
import PublicSite from './pages/PublicSite';
import Admin from './pages/Admin';
import { UI, type Lang } from './i18n';

// Hash routing so the site works from any static host with no rewrites:
//   #/        public site
//   #/admin   admin portal
function route(): 'site' | 'admin' {
  return window.location.hash.startsWith('#/admin') ? 'admin' : 'site';
}

const LANG_KEY = 'rautia-lang';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'hi' || saved === 'or') return saved;
  } catch {
    // Private mode / storage blocked — fall back to English.
  }
  return 'en';
}

export default function App() {
  const [page, setPage] = useState(route);
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    // Only reset the scroll when the ROUTE changes (#/ <-> #/admin).
    // Fragment hashes (#meetings, #gallery, …) must keep the browser's
    // native fragment scroll — scrollTo(0, 0) here used to cancel it.
    let prev = route();
    const onHash = () => {
      const next = route();
      setPage(next);
      if (next !== prev) window.scrollTo(0, 0);
      prev = next;
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    // The public site's language: <html lang> for screen readers and
    // font selection, the document title, the meta description, and
    // the remembered choice.
    document.documentElement.lang = lang;
    document.title = UI[lang].docTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', UI[lang].metaDescription);
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Storage blocked — the choice just lasts for this visit.
    }
  }, [lang]);

  return page === 'admin' ? (
    <Admin />
  ) : (
    <PublicSite lang={lang} onLangChange={setLang} />
  );
}
