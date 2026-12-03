import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Calendar, Users } from 'lucide-react';
import { Startup } from '../../types';
import Card, { CardBody } from '../ui/Card';
import Button from '../ui/Button';

interface StartupListProps {
  startups: Startup[];
  isLoading?: boolean;
}

const StartupList: React.FC<StartupListProps> = ({ startups, isLoading = false }) => {
  // Format currency
  const formatCurrency = (amount: number): string => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(1)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)} L`;
    } else {
      return `₹${amount.toLocaleString('en-IN')}`;
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <div className="h-48 bg-gray-300 dark:bg-gray-700"></div>
            <CardBody>
              <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/4 mb-3"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-2/3 mb-4"></div>
              
              <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full mb-3"></div>
              
              <div className="flex justify-between mb-4">
                <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/3"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/3"></div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/4"></div>
                <div className="h-8 bg-gray-200 dark:bg-gray-600 rounded w-1/3"></div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    );
  }

  if (startups.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No startups found</h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Try adjusting your filters or search criteria.</p>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Reset Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {startups.map((startup) => (
        <Card 
          key={startup.id} 
          hover={true} 
          className="h-full flex flex-col"
        >
          <div className="h-48 overflow-hidden">
            <img 
              src={startup.logo} 
              alt={startup.name} 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" 
            />
            {startup.featured && (
              <div className="absolute top-4 right-4">
                <span className="px-2 py-1 text-xs font-medium bg-yellow-400 text-yellow-900 rounded-full">
                  Featured
                </span>
              </div>
            )}
          </div>
          <CardBody className="flex-grow flex flex-col">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{startup.name}</h3>
              <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 rounded-full">
                {startup.sector}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{startup.description}</p>
            
            <div className="flex flex-wrap gap-3 mb-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                {startup.location}
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                Founded {startup.foundedYear}
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                {startup.team.length} team members
              </div>
            </div>
            
            <div className="mt-auto space-y-3">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full" 
                  style={{ width: `${(startup.funding.raised / startup.funding.goal) * 100}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-300">
                  <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(startup.funding.raised)}</span> raised
                </span>
                <span className="text-gray-600 dark:text-gray-300">
                  Goal: <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(startup.funding.goal)}</span>
                </span>
              </div>
              
              <div className="flex justify-between items-center mt-4">
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-medium text-gray-900 dark:text-white">{startup.funding.investors}</span> investors
                </div>
                <Link to={`/startups/${startup.id}`}>
                  <Button variant="outline" size="sm" className="flex items-center">
                    View Details
                    <ArrowUpRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
};

export default StartupList;