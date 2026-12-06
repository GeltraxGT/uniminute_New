import { useEffect, useState } from 'react';
import PublicSite from './pages/PublicSite';
import Admin from './pages/Admin';

// Hash routing so the site works from any static host with no rewrites:
//   #/        public site
//   #/admin   admin portal
function route(): 'site' | 'admin' {
  return window.location.hash.startsWith('#/admin') ? 'admin' : 'site';
}

export default function App() {
  const [page, setPage] = useState(route);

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

  return page === 'admin' ? <Admin /> : <PublicSite />;
}
