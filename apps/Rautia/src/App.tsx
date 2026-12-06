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
    const onHash = () => {
      setPage(route());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return page === 'admin' ? <Admin /> : <PublicSite />;
}
