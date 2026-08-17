import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { SECTORS } from '../../data/mockData';

interface StartupFiltersProps {
  onFilterChange: (filters: {
    search: string;
    sectors: string[];
    fundingRange: [number, number];
    sortBy: string;
  }) => void;
}

const StartupFilters: React.FC<StartupFiltersProps> = ({ onFilterChange }) => {
  const [search, setSearch] = useState('');
  const [sectors, setSectors] = useState<string[]>([]);
  const [minFunding, setMinFunding] = useState<number>(0);
  const [maxFunding, setMaxFunding] = useState<number>(10);
  const [sortBy, setSortBy] = useState('newest');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    applyFilters(e.target.value, sectors, [minFunding, maxFunding], sortBy);
  };

  const handleSectorChange = (sector: string) => {
    const updatedSectors = sectors.includes(sector)
      ? sectors.filter(s => s !== sector)
      : [...sectors, sector];
    
    setSectors(updatedSectors);
    applyFilters(search, updatedSectors, [minFunding, maxFunding], sortBy);
  };

  const handleFundingChange = (min: number, max: number) => {
    setMinFunding(min);
    setMaxFunding(max);
    applyFilters(search, sectors, [min, max], sortBy);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
    applyFilters(search, sectors, [minFunding, maxFunding], e.target.value);
  };

  const applyFilters = (
    searchText: string,
    selectedSectors: string[],
    fundingRange: [number, number],
    sortOption: string
  ) => {
    onFilterChange({
      search: searchText,
      sectors: selectedSectors,
      fundingRange,
      sortBy: sortOption,
    });
  };

  const clearFilters = () => {
    setSearch('');
    setSectors([]);
    setMinFunding(0);
    setMaxFunding(10);
    setSortBy('newest');
    
    onFilterChange({
      search: '',
      sectors: [],
      fundingRange: [0, 10],
      sortBy: 'newest',
    });
  };

  return (
    <div className="mb-8">
      {/* Search and mobile filter button */}
      <div className="flex items-center mb-4">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search startups by name or description"
            value={search}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
          />
        </div>
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="ml-3 md:hidden inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </button>
      </div>

      {/* Filter section - always visible on desktop, toggleable on mobile */}
      <div className={`${showMobileFilters ? 'block' : 'hidden'} md:block bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 border border-gray-200 dark:border-gray-700`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2 md:mb-0">Filters</h3>
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
          >
            Clear all filters
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sectors */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Sectors</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {SECTORS.map((sector) => (
                <div key={sector} className="flex items-center">
                  <input
                    id={`sector-${sector}`}
                    type="checkbox"
                    checked={sectors.includes(sector)}
                    onChange={() => handleSectorChange(sector)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label
                    htmlFor={`sector-${sector}`}
                    className="ml-2 text-sm text-gray-600 dark:text-gray-300"
                  >
                    {sector}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Funding Range */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Funding Range (in Cr)</h4>
            <div className="space-y-4">
              <div>
                <label htmlFor="min-funding" className="block text-xs text-gray-500 dark:text-gray-400">
                  Min: ₹{minFunding} Cr
                </label>
                <input
                  id="min-funding"
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={minFunding}
                  onChange={(e) => handleFundingChange(parseFloat(e.target.value), maxFunding)}
                  className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
              </div>
              <div>
                <label htmlFor="max-funding" className="block text-xs text-gray-500 dark:text-gray-400">
                  Max: ₹{maxFunding} Cr
                </label>
                <input
                  id="max-funding"
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={maxFunding}
                  onChange={(e) => handleFundingChange(minFunding, parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Sort By */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Sort By</h4>
            <select
              value={sortBy}
              onChange={handleSortChange}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-md shadow-sm py-2 pl-3 pr-10 text-gray-700 dark:text-white dark:bg-gray-800 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="funding-high">Highest Funding</option>
              <option value="funding-low">Lowest Funding</option>
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
            </select>
          </div>

          {/* Active Filters */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Active Filters</h4>
            <div className="flex flex-wrap gap-2">
              {sectors.map((sector) => (
                <span
                  key={sector}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                >
                  {sector}
                  <button
                    type="button"
                    onClick={() => handleSectorChange(sector)}
                    className="flex-shrink-0 ml-1.5 h-4 w-4 rounded-full inline-flex items-center justify-center text-blue-600 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800 hover:text-blue-800 dark:hover:text-blue-100 focus:outline-none"
                  >
                    <span className="sr-only">Remove filter for {sector}</span>
                    <svg className="h-2 w-2" stroke="currentColor" fill="none" viewBox="0 0 8 8">
                      <path strokeLinecap="round" strokeWidth="1.5" d="M1 1l6 6m0-6L1 7" />
                    </svg>
                  </button>
                </span>
              ))}
              
              {sectors.length === 0 && search === '' && (
                <span className="text-sm text-gray-500 dark:text-gray-400">No active filters</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartupFilters;