import { useEffect, useState } from 'react';
import { navigation } from '../data/data.js';
const valid = id => navigation.some(n => n.id === id) ? id : 'overview';
export default function useNavigation() {
  const [view, setView] = useState(() => valid(window.location.hash.slice(1)));
  useEffect(() => { const update = () => setView(valid(window.location.hash.slice(1))); window.addEventListener('hashchange', update); return () => window.removeEventListener('hashchange', update); }, []);
  function navigate(id) { const next = valid(id); if (window.location.hash !== `#${next}`)
    window.location.hash = next; setView(next); }
  return [view, navigate];
}
