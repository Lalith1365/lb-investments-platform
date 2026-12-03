import React, { useEffect, useState } from 'react';
import StartupFilters from '../components/startups/StartupFilters';
import StartupList from '../components/startups/StartupList';
import Button from '../components/ui/Button';
import { fetchStartups } from '../api';
import { Startup } from '../types';

interface Filters {
  search: string;
  sectors: string[];
  fundingRange: [number, number];
  sortBy: string;
}

const PAGE_SIZE = 9;
const CRORE = 10_000_000;
const MAX_SLIDER_CRORES = 10;

const DEFAULT_FILTERS: Filters = { search: '', sectors: [], fundingRange: [0, MAX_SLIDER_CRORES], sortBy: 'newest' };

const Startups: React.FC = () => {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [startups, setStartups] = useState<Startup[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const handleFilterChange = (next: Filters) => {
    setFilters(next);
    setPage(1);
  };

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError('');

    // Wait briefly after the last keystroke so typing does not fire a request per letter.
    const timer = setTimeout(() => {
      fetchStartups({
        q: filters.search.trim() || undefined,
        sectors: filters.sectors,
        minRaised: filters.fundingRange[0] > 0 ? filters.fundingRange[0] * CRORE : undefined,
        maxRaised: filters.fundingRange[1] < MAX_SLIDER_CRORES ? filters.fundingRange[1] * CRORE : undefined,
        sortBy: filters.sortBy,
        page,
        pageSize: PAGE_SIZE,
      })
        .then((res) => {
          if (cancelled) return;
          setStartups(res.items);
          setTotal(res.total);
          setPages(res.pages);
        })
        .catch((err: Error) => {
          if (!cancelled) setError(err.message);
        })
        .finally(() => {
          if (!cancelled) setIsLoading(false);
        });
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [filters, page]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Explore Startups</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Discover and invest in high-potential startups across various sectors
          </p>
        </div>

        <StartupFilters onFilterChange={handleFilterChange} />

        {error ? (
          <div className="p-4 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300">{error}</div>
        ) : (
          <>
            {!isLoading && (
              <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                {total} {total === 1 ? 'startup' : 'startups'} found
              </p>
            )}
            <StartupList startups={startups} isLoading={isLoading} />
            {pages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button variant="outline" size="sm" disabled={page <= 1 || isLoading} onClick={() => setPage(page - 1)}>
                  Previous
                </Button>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Page {page} of {pages}
                </span>
                <Button variant="outline" size="sm" disabled={page >= pages || isLoading} onClick={() => setPage(page + 1)}>
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Startups;
