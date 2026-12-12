import { useEffect, useState } from 'react';
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setLoading(true); setError('');
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to load data (status ' + res.status + ')');
        const json = await res.json();
        if (active) setData(json);
      } catch (e) { if (active) setError(e.message); }
      finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, [url]);
  return { data, loading, error };
}
