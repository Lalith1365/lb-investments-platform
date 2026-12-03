import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { fetchStartups } from '../../api';
import { Startup } from '../../types';
import Card, { CardBody } from '../ui/Card';
import Button from '../ui/Button';

const FeaturedStartups: React.FC = () => {
  const [startups, setStartups] = useState<Startup[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    fetchStartups({ featured: true, pageSize: 6, sortBy: 'funding-high' })
      .then((res) => {
        if (cancelled) return;
        setStartups(res.items);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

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

  return (
    <section id="featured-startups" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Startups
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Discover high-potential startups across different sectors that are ready for funding and growth.
          </p>
        </div>

        {status !== 'ready' && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            {status === 'loading' ? 'Loading featured startups...' : 'Featured startups are unavailable right now.'}
          </p>
        )}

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
              </div>
              <CardBody className="flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{startup.name}</h3>
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 rounded-full">
                    {startup.sector}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{startup.description}</p>
                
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
        
        <div className="text-center mt-12">
          <Link to="/startups">
            <Button variant="primary">
              View All Startups
              <ArrowUpRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStartups;