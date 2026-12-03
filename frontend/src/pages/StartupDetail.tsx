import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Briefcase, MapPin, Calendar, Users, Globe, ArrowLeft, ChevronRight } from 'lucide-react';
import { addToWatchlist, createInvestment, fetchStartup, fetchWatchlistIds, removeFromWatchlist } from '../api';
import { useAuth } from '../context/AuthContext';
import { Startup } from '../types';
import Button from '../components/ui/Button';
import Card, { CardBody, CardHeader } from '../components/ui/Card';

const StartupDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [startup, setStartup] = useState<Startup | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [investmentAmount, setInvestmentAmount] = useState(500000); // Default ₹5L
  const [isInvesting, setIsInvesting] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isWatching, setIsWatching] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setIsLoading(true);
    setStartup(null);
    fetchStartup(id)
      .then((found) => {
        if (!cancelled) setStartup(found);
      })
      .catch(() => {
        if (!cancelled) setStartup(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!id || !isAuthenticated) {
      setIsWatching(false);
      return;
    }
    fetchWatchlistIds()
      .then((ids) => setIsWatching(ids.includes(id)))
      .catch(() => setIsWatching(false));
  }, [id, isAuthenticated]);

  const handleInvest = async () => {
    if (!id) return;
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (user?.role !== 'investor') {
      setNotice({ type: 'error', text: 'Only investor accounts can invest.' });
      return;
    }
    if (!Number.isFinite(investmentAmount) || investmentAmount < 500000) {
      setNotice({ type: 'error', text: 'Minimum investment is ₹5,00,000.' });
      return;
    }
    setIsInvesting(true);
    setNotice(null);
    try {
      await createInvestment(id, investmentAmount);
      setNotice({ type: 'success', text: 'Investment submitted. It will show as pending until it is approved.' });
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Could not submit investment.' });
    } finally {
      setIsInvesting(false);
    }
  };

  const handleWatchlist = async () => {
    if (!id) return;
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      if (isWatching) {
        await removeFromWatchlist(id);
        setIsWatching(false);
      } else {
        await addToWatchlist(id);
        setIsWatching(true);
      }
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Could not update watchlist.' });
    }
  };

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
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
            <div className="h-64 bg-gray-300 dark:bg-gray-700 rounded mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4 mb-6"></div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-16 bg-gray-200 dark:bg-gray-600 rounded"></div>
                  ))}
                </div>
                
                <div className="h-60 bg-gray-200 dark:bg-gray-600 rounded mb-6"></div>
              </div>
              <div>
                <div className="h-80 bg-gray-300 dark:bg-gray-700 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!startup) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Startup Not Found</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            The startup you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/startups">
            <Button variant="primary">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Back to Startups
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <Link to="/" className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
                Home
              </Link>
            </li>
            <ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <li>
              <Link to="/startups" className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
                Startups
              </Link>
            </li>
            <ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <li>
              <span className="text-gray-900 dark:text-white font-medium">
                {startup.name}
              </span>
            </li>
          </ol>
        </nav>

        {/* Hero Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md mb-8">
          <div className="h-64 overflow-hidden">
            <img 
              src={startup.logo} 
              alt={startup.name} 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2">
            <div className="mb-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{startup.name}</h1>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Briefcase className="h-4 w-4 mr-1" />
                      {startup.sector}
                    </div>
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
                    {startup.website && (
                      <a 
                        href={startup.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <Globe className="h-4 w-4 mr-1" />
                        Website
                      </a>
                    )}
                  </div>
                </div>
                
                {startup.featured && (
                  <span className="px-3 py-1 text-sm font-medium bg-yellow-400 text-yellow-900 rounded-full">
                    Featured
                  </span>
                )}
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                {startup.description}
              </p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Raised</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{formatCurrency(startup.funding.raised)}</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">Funding Goal</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{formatCurrency(startup.funding.goal)}</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">Investors</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{startup.funding.investors}</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">Min Investment</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">₹5 Lakhs</p>
              </div>
            </div>

            {/* Founding Team */}
            <Card className="mb-8">
              <CardHeader>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Founding Team</h2>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {startup.team.map((member, index) => (
                    <div key={index} className="flex items-center">
                      <div className="flex-shrink-0 mr-4">
                        <div className="h-16 w-16 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                          {member.image ? (
                            <img 
                              src={member.image} 
                              alt={member.name} 
                              className="h-full w-full object-cover" 
                            />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-gray-500 dark:text-gray-400">
                              <Users className="h-8 w-8" />
                            </div>
                          )}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">{member.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
            
            {/* Additional Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Milestones</h2>
                </CardHeader>
                <CardBody className="px-0 py-0">
                  <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    <div className="px-6 py-4">
                      <div className="flex items-center mb-1">
                        <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Mar 2025</p>
                      </div>
                      <p className="text-gray-900 dark:text-white">Reached 10,000 customers</p>
                    </div>
                    <div className="px-6 py-4">
                      <div className="flex items-center mb-1">
                        <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Jan 2025</p>
                      </div>
                      <p className="text-gray-900 dark:text-white">Closed Series A funding round</p>
                    </div>
                    <div className="px-6 py-4">
                      <div className="flex items-center mb-1">
                        <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Oct 2024</p>
                      </div>
                      <p className="text-gray-900 dark:text-white">Expanded to 3 new markets</p>
                    </div>
                    <div className="px-6 py-4">
                      <div className="flex items-center mb-1">
                        <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Jul 2024</p>
                      </div>
                      <p className="text-gray-900 dark:text-white">Launched MVP product</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
              
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Documents</h2>
                </CardHeader>
                <CardBody className="px-0 py-0">
                  <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    <div className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <a href="#" className="flex items-center">
                        <svg className="h-8 w-8 text-red-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                        </svg>
                        <div>
                          <p className="text-gray-900 dark:text-white font-medium">Pitch Deck</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">PDF, 4.2 MB</p>
                        </div>
                      </a>
                    </div>
                    <div className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <a href="#" className="flex items-center">
                        <svg className="h-8 w-8 text-blue-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                        </svg>
                        <div>
                          <p className="text-gray-900 dark:text-white font-medium">Financial Projections</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">XLSX, 1.8 MB</p>
                        </div>
                      </a>
                    </div>
                    <div className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <a href="#" className="flex items-center">
                        <svg className="h-8 w-8 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                        </svg>
                        <div>
                          <p className="text-gray-900 dark:text-white font-medium">Market Analysis</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">PDF, 3.5 MB</p>
                        </div>
                      </a>
                    </div>
                    <div className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <a href="#" className="flex items-center">
                        <svg className="h-8 w-8 text-yellow-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                        </svg>
                        <div>
                          <p className="text-gray-900 dark:text-white font-medium">Term Sheet</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">PDF, 570 KB</p>
                        </div>
                      </a>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>

          {/* Investment Section */}
          <div className="md:col-span-1">
            <div className="sticky top-24">
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Invest in {startup.name}</h2>
                </CardHeader>
                <CardBody>
                  <div className="mb-6">
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-2">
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
                        of <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(startup.funding.goal)}</span>
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="investment-amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Investment Amount
                    </label>
                    <div className="relative rounded-md shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 dark:text-gray-400 sm:text-sm">₹</span>
                      </div>
                      <input
                        type="number"
                        id="investment-amount"
                        min="500000"
                        step="100000"
                        value={investmentAmount}
                        onChange={(e) => setInvestmentAmount(parseInt(e.target.value))}
                        className="block w-full pl-7 pr-12 py-2 border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      />
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 dark:text-gray-400 sm:text-sm">INR</span>
                      </div>
                    </div>
                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                      Minimum investment: ₹5,00,000
                    </p>
                  </div>
                  
                  <div className="mb-6">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Investment Summary
                    </h3>
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-md p-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-500 dark:text-gray-400">Amount</span>
                        <span className="text-gray-900 dark:text-white font-medium">{formatCurrency(investmentAmount)}</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-500 dark:text-gray-400">Transaction Fee (2%)</span>
                        <span className="text-gray-900 dark:text-white font-medium">{formatCurrency(investmentAmount * 0.02)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                        <span className="text-gray-700 dark:text-gray-200 font-medium">Total</span>
                        <span className="text-gray-900 dark:text-white font-bold">{formatCurrency(investmentAmount * 1.02)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {notice && (
                      <div
                        className={`p-3 rounded text-sm ${
                          notice.type === 'success'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                        }`}
                      >
                        {notice.text}
                      </div>
                    )}
                    <Button variant="primary" className="w-full" onClick={handleInvest} isLoading={isInvesting}>
                      Invest Now
                    </Button>
                    <Button variant="outline" className="w-full" onClick={handleWatchlist}>
                      {isWatching ? 'Remove from Watchlist' : 'Add to Watchlist'}
                    </Button>
                    <Button variant="outline" className="w-full">
                      Schedule a Call
                    </Button>
                  </div>
                  
                  <div className="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">
                    <p>By investing, you agree to LB Investments' <a href="#" className="text-blue-600 dark:text-blue-400">Terms of Service</a> and acknowledge the risks involved.</p>
                  </div>
                </CardBody>
              </Card>
              
              <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border border-gray-200 dark:border-gray-700">
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Have questions?</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  Our investment advisors are here to help you with any questions you might have about this opportunity.
                </p>
                <div className="flex space-x-2">
                  <button className="text-sm flex-1 flex items-center justify-center text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    Call
                  </button>
                  <button className="text-sm flex-1 flex items-center justify-center text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z" clipRule="evenodd" />
                    </svg>
                    Chat
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartupDetail;