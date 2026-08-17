import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { IndianRupee, TrendingUp, Users, BarChart3 } from 'lucide-react';
import StatCard from '../components/dashboard/StatCard';
import InvestmentPortfolio from '../components/dashboard/InvestmentPortfolio';
import RecentActivity from '../components/dashboard/RecentActivity';
import UpcomingEvents from '../components/dashboard/UpcomingEvents';

const Dashboard: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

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

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Invested"
            value="₹50,00,000"
            subtitle="Across 8 startups"
            icon={IndianRupee}
            trend={12}
            trendLabel="from last quarter"
            iconColor="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
          />
          <StatCard
            title="Portfolio Growth"
            value="18.5%"
            subtitle="Annualized returns"
            icon={TrendingUp}
            trend={3.2}
            trendLabel="from last month"
            iconColor="bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
          />
          <StatCard
            title="Active Investments"
            value="8"
            subtitle="Across 5 sectors"
            icon={BarChart3}
            iconColor="bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300"
          />
          <StatCard
            title="Investor Network"
            value="256"
            subtitle="Connected investors"
            icon={Users}
            trend={24}
            trendLabel="new this month"
            iconColor="bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300"
          />
        </div>

        {/* Main Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <InvestmentPortfolio className="lg:col-span-2" />
          <UpcomingEvents />
          <RecentActivity className="lg:col-span-3" />
        </div>

        {/* Investment Recommendations */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Recommended for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div 
                key={i}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <img 
                    src={`https://images.pexels.com/photos/${3183150 + i}/pexels-photo-${3183150 + i}.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1`}
                    alt="Startup"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {["InnoTech Solutions", "HealthPlus", "EduSpark"][i-1]}
                    </h3>
                    <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 rounded-full">
                      {["AI & ML", "HealthTech", "EdTech"][i-1]}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {[
                      "Revolutionizing business processes with AI-powered workflow automation.",
                      "Making healthcare accessible through telemedicine and home diagnostics.",
                      "Personalized learning paths powered by adaptive learning algorithms."
                    ][i-1]}
                  </p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {["₹2.5 Cr", "₹1.8 Cr", "₹3.2 Cr"][i-1]} funding goal
                    </span>
                    <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;