import React, { useState, useEffect } from 'react';
import { ALL_STARTUPS } from '../data/mockData';
import StartupFilters from '../components/startups/StartupFilters';
import StartupList from '../components/startups/StartupList';
import { Startup } from '../types';

const Startups: React.FC = () => {
  const [filteredStartups, setFilteredStartups] = useState<Startup[]>(ALL_STARTUPS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = (filters: {
    search: string;
    sectors: string[];
    fundingRange: [number, number];
    sortBy: string;
  }) => {
    setIsLoading(true);

    // Convert funding range from crores to actual values
    const minFunding = filters.fundingRange[0] * 10000000;
    const maxFunding = filters.fundingRange[1] * 10000000;

    setTimeout(() => {
      let results = [...ALL_STARTUPS];

      // Filter by search term
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        results = results.filter(
          startup => 
            startup.name.toLowerCase().includes(searchLower) || 
            startup.description.toLowerCase().includes(searchLower)
        );
      }

      // Filter by sectors
      if (filters.sectors.length > 0) {
        results = results.filter(startup => 
          filters.sectors.includes(startup.sector)
        );
      }

      // Filter by funding range
      results = results.filter(
        startup => 
          startup.funding.raised >= minFunding && 
          startup.funding.raised <= maxFunding
      );

      // Sort results
      switch (filters.sortBy) {
        case 'newest':
          results.sort((a, b) => b.foundedYear - a.foundedYear);
          break;
        case 'oldest':
          results.sort((a, b) => a.foundedYear - b.foundedYear);
          break;
        case 'funding-high':
          results.sort((a, b) => b.funding.raised - a.funding.raised);
          break;
        case 'funding-low':
          results.sort((a, b) => a.funding.raised - b.funding.raised);
          break;
        case 'name-asc':
          results.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'name-desc':
          results.sort((a, b) => b.name.localeCompare(a.name));
          break;
      }

      setFilteredStartups(results);
      setIsLoading(false);
    }, 500); // Simulate delay for filtering
  };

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
        <StartupList startups={filteredStartups} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Startups;