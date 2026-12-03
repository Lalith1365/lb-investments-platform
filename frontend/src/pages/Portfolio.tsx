import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PieChart, BarChart, Briefcase, ArrowUpRight, Calendar, Trash2 } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import Button from '../components/ui/Button';

const Portfolio: React.FC = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Mock investment data
  const investments = [
    {
      id: 1,
      startup: 'Big Bam Boom Solutions',
      investmentDate: '2024-09-15',
      amount: 1500000,
      currentValue: 1950000,
      status: 'active',
      logo: 'https://images.pexels.com/photos/3184290/pexels-photo-3184290.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      sector: 'Defense Tech',
    },
    {
      id: 2,
      startup: 'Idea Forge',
      investmentDate: '2024-11-20',
      amount: 1000000,
      currentValue: 1100000,
      status: 'active',
      logo: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      sector: 'AI & ML',
    },
    {
      id: 3,
      startup: 'Axio Bio Solutions',
      investmentDate: '2024-07-05',
      amount: 2000000,
      currentValue: 2800000,
      status: 'active',
      logo: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      sector: 'Healthcare',
    },
    {
      id: 4,
      startup: 'Prost',
      investmentDate: '2025-01-10',
      amount: 800000,
      currentValue: 840000,
      status: 'active',
      logo: 'https://images.pexels.com/photos/1089930/pexels-photo-1089930.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      sector: 'Food & Beverage',
    },
  ];

  // Format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Calculate portfolio metrics
  const totalInvestment = investments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalCurrentValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalReturn = ((totalCurrentValue - totalInvestment) / totalInvestment) * 100;
  
  // Group investments by sector for the pie chart
  const sectorDistribution = investments.reduce((acc: {[key: string]: number}, inv) => {
    acc[inv.sector] = (acc[inv.sector] || 0) + inv.amount;
    return acc;
  }, {});

  // Format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Investment Portfolio</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track your investments and monitor their performance over time
          </p>
        </div>

        {/* Portfolio Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-500 dark:text-gray-400 text-sm">Total Investment</p>
              <Briefcase className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(totalInvestment)}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Across {investments.length} startups</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-500 dark:text-gray-400 text-sm">Current Value</p>
              <BarChart className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(totalCurrentValue)}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Last updated: Today</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-500 dark:text-gray-400 text-sm">Total Returns</p>
              <ArrowUpRight className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {totalReturn.toFixed(2)}%
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {formatCurrency(totalCurrentValue - totalInvestment)} profit
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-500 dark:text-gray-400 text-sm">Sectors</p>
              <PieChart className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {Object.keys(sectorDistribution).length}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Diversified portfolio</p>
          </div>
        </div>

        {/* Portfolio Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sector Distribution</h2>
              <PieChart className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </CardHeader>
            <CardBody className="h-64 flex items-center justify-center">
              <div className="text-center text-gray-500 dark:text-gray-400">
                <svg className="w-40 h-40 mx-auto mb-4" viewBox="0 0 100 100">
                  {/* Simple SVG pie chart */}
                  <circle cx="50" cy="50" r="40" fill="#f0f0f0" />
                  
                  {/* Defense Tech - 28% */}
                  <path d="M50 10 A40 40 0 0 1 85.6 72.8 L50 50 Z" fill="#3B82F6" />
                  
                  {/* AI & ML - 19% */}
                  <path d="M85.6 72.8 A40 40 0 0 1 50 90 L50 50 Z" fill="#10B981" />
                  
                  {/* Healthcare - 38% */}
                  <path d="M50 90 A40 40 0 1 1 22.6 19.8 L50 50 Z" fill="#8B5CF6" />
                  
                  {/* Food & Beverage - 15% */}
                  <path d="M22.6 19.8 A40 40 0 0 1 50 10 L50 50 Z" fill="#F59E0B" />
                </svg>
                
                <div className="flex flex-wrap justify-center gap-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span>Defense Tech (28%)</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span>AI & ML (19%)</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                    <span>Healthcare (38%)</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                    <span>Food & Beverage (15%)</span>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Portfolio Growth</h2>
              <BarChart className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </CardHeader>
            <CardBody className="h-64 flex items-center justify-center">
              <div className="w-full h-full flex items-end justify-between px-4">
                {/* Simple bar chart */}
                <div className="flex flex-col items-center">
                  <div className="w-12 bg-blue-100 dark:bg-blue-900/50 rounded-t-md" style={{ height: '40%' }}>
                    <div className="bg-blue-500 h-full w-full rounded-t-md"></div>
                  </div>
                  <span className="text-xs mt-2 text-gray-500 dark:text-gray-400">Q3 2024</span>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-12 bg-blue-100 dark:bg-blue-900/50 rounded-t-md" style={{ height: '60%' }}>
                    <div className="bg-blue-500 h-full w-full rounded-t-md"></div>
                  </div>
                  <span className="text-xs mt-2 text-gray-500 dark:text-gray-400">Q4 2024</span>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-12 bg-blue-100 dark:bg-blue-900/50 rounded-t-md" style={{ height: '75%' }}>
                    <div className="bg-blue-500 h-full w-full rounded-t-md"></div>
                  </div>
                  <span className="text-xs mt-2 text-gray-500 dark:text-gray-400">Q1 2025</span>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-12 bg-blue-100 dark:bg-blue-900/50 rounded-t-md" style={{ height: '90%' }}>
                    <div className="bg-blue-500 h-full w-full rounded-t-md"></div>
                  </div>
                  <span className="text-xs mt-2 text-gray-500 dark:text-gray-400">Q2 2025</span>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Investments Table */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">My Investments</h2>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Startup
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Sector
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Date
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Current Value
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Returns
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {investments.map((investment) => {
                  const returnPercentage = ((investment.currentValue - investment.amount) / investment.amount) * 100;
                  const isPositive = returnPercentage >= 0;
                  
                  return (
                    <tr key={investment.id} className="hover:bg-gray-50 dark:hover:bg-gray-750">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <img 
                              className="h-10 w-10 rounded-full object-cover" 
                              src={investment.logo} 
                              alt={investment.startup} 
                            />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {investment.startup}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                          {investment.sector}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(investment.investmentDate)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {formatCurrency(investment.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {formatCurrency(investment.currentValue)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {isPositive ? '+' : ''}{returnPercentage.toFixed(2)}%
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-3">
                          View
                        </button>
                        <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Investment Opportunities */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recommended Investments</h2>
            <Button variant="outline" size="sm">
              View All
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card 
                key={i}
                hover={true}
                className="overflow-hidden"
              >
                <div className="h-40 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <img 
                    src={`https://images.pexels.com/photos/${5673000 + i}/pexels-photo-${5673000 + i}.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1`}
                    alt="Startup"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardBody>
                  <div className="flex justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {["CleanEnergy", "AgriTech Solutions", "CyberDefend"][i-1]}
                    </h3>
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full">
                      {["Clean Energy", "AgriTech", "Cybersecurity"][i-1]}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {[
                      "Renewable energy solutions for residential and commercial buildings.",
                      "Smart farming technology to maximize crop yields and reduce water usage.",
                      "AI-powered cybersecurity platform for small and medium businesses."
                    ][i-1]}
                  </p>
                  <div className="mt-4 flex justify-between items-center">
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {["85%", "70%", "60%"][i-1]}
                      </span> funded
                    </div>
                    <Button variant="outline" size="sm">View Details</Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        {/* Download Reports */}
        <div className="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="md:flex items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Portfolio Reports
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Download detailed reports of your investment portfolio performance.
              </p>
            </div>
            <div className="flex flex-col md:flex-row gap-3">
              <Button variant="outline" size="sm" className="flex items-center">
                <Calendar className="mr-2 h-4 w-4" />
                Monthly Report
              </Button>
              <Button variant="outline" size="sm" className="flex items-center">
                <Calendar className="mr-2 h-4 w-4" />
                Quarterly Report
              </Button>
              <Button variant="outline" size="sm" className="flex items-center">
                <Calendar className="mr-2 h-4 w-4" />
                Annual Report
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;