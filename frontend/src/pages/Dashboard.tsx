import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';
import { IndianRupee, TrendingUp, Users, BarChart3 } from 'lucide-react';
import StatCard from '../components/dashboard/StatCard';
import InvestmentPortfolio from '../components/dashboard/InvestmentPortfolio';
import RecentActivity from '../components/dashboard/RecentActivity';
import UpcomingEvents from '../components/dashboard/UpcomingEvents';
import { DashboardSummary, fetchDashboardSummary, fetchStartups } from '../api';
import { Startup } from '../types';

const formatInr = (amount: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

const formatShort = (amount: number): string => {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`;
  return `₹${amount.toLocaleString('en-IN')}`;
};

const Dashboard: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [recommended, setRecommended] = useState<Startup[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return;
    let cancelled = false;
    fetchDashboardSummary()
      .then((res) => {
        if (!cancelled) setSummary(res);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      });
    fetchStartups({ featured: true, pageSize: 3 })
      .then((res) => {
        if (!cancelled) setRecommended(res.items);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Welcome back, {user?.name}</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Here's an overview of your investment portfolio and recent activities.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300">{error}</div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Invested"
            value={summary ? formatInr(summary.total_invested) : '...'}
            subtitle={summary ? `Across ${summary.startups_backed} startups` : ''}
            icon={IndianRupee}
            iconColor="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
          />
          <StatCard
            title="Pending Approval"
            value={summary ? formatInr(summary.pending_amount) : '...'}
            subtitle="Awaiting admin approval"
            icon={TrendingUp}
            iconColor="bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
          />
          <StatCard
            title="Active Investments"
            value={summary ? summary.active_investments : '...'}
            subtitle={summary ? `Across ${summary.sectors_count} sectors` : ''}
            icon={BarChart3}
            iconColor="bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300"
          />
          <StatCard
            title="Watchlist"
            value={summary ? summary.watchlist_count : '...'}
            subtitle="Startups you are tracking"
            icon={Users}
            iconColor="bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <InvestmentPortfolio
            className="lg:col-span-2"
            allocation={summary?.allocation ?? []}
            total={summary?.total_invested ?? 0}
          />
          <UpcomingEvents />
          <RecentActivity className="lg:col-span-3" items={summary?.recent_activity ?? []} />
        </div>

        {recommended.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Featured Startups</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommended.map((startup) => (
                <div
                  key={startup.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                    <img src={startup.logo} alt={startup.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{startup.name}</h3>
                      <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 rounded-full">
                        {startup.sector}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{startup.description}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {formatShort(startup.funding.goal)} funding goal
                      </span>
                      <Link
                        to={`/startups/${startup.id}`}
                        className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
