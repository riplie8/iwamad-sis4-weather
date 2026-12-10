import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

type RecentSearches = {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
};

const RecentSearchesContext = createContext<RecentSearches | null>(null);

// One list for every screen (Home and the weather screen see the same one).
export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);

  // Load once, when the app starts.
  useEffect(() => {
    loadRecent().then((stored) => {
      setRecent((current) => {
        if (current.length === 0) return stored;
        // A city was added before loading finished (e.g. the app opened on a deep link):
        // put it on top of the stored list instead of losing it.
        const merged = [...current].reverse().reduce(addRecent, stored);
        saveRecent(merged);
        return merged;
      });
    });
  }, []);

  // Write inside add and remove.
  const add = useCallback((city: string) => {
    setRecent((list) => {
      const next = addRecent(list, city);
      saveRecent(next);
      return next;
    });
  }, []);

  const remove = useCallback((city: string) => {
    setRecent((list) => {
      const next = removeRecent(list, city);
      saveRecent(next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ recent, add, remove }), [recent, add, remove]);

  return <RecentSearchesContext.Provider value={value}>{children}</RecentSearchesContext.Provider>;
}

export function useRecentSearches(): RecentSearches {
  const value = useContext(RecentSearchesContext);
  if (!value) throw new Error('useRecentSearches must be used inside RecentSearchesProvider');
  return value;
}
