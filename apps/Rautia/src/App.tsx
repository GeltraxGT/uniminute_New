import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import PublicSite from './pages/PublicSite';
import { UI, type Lang } from './i18n';

// The admin portal is a separate chunk, loaded only when the hash
// route is #/admin — the public site never downloads it. (2026-12-27
// perf pass: this was the biggest single cut to the first-load JS.)
const Admin = lazy(() => import('./pages/Admin'));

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
  // Language switch, staged so it never blinks: the page fades out
  // first (PublicSite gets `leaving`), the text swaps 200 ms later,
  // then the new text fades in. Rapid taps cancel the pending swap.
  const [leaving, setLeaving] = useState(false);
  const leaveTimer = useRef<number | null>(null);

  const handleLangChange = (next: Lang) => {
    if (next === lang || leaving) return;
    setLeaving(true);
    leaveTimer.current = window.setTimeout(() => {
      setLang(next);
      setLeaving(false);
    }, 200);
  };

  useEffect(
    () => () => {
      if (leaveTimer.current !== null) window.clearTimeout(leaveTimer.current);
    },
    [],
  );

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
    <Suspense fallback={<div className="admin-loading">Loading…</div>}>
      <Admin />
    </Suspense>
  ) : (
    <PublicSite lang={lang} leaving={leaving} onLangChange={handleLangChange} />
  );
}
