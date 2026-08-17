import React from 'react';
import { Pi as Pie } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../ui/Card';

const MOCK_INVESTMENTS = [
  { sector: 'FinTech', amount: 1500000, percentage: 30 },
  { sector: 'HealthTech', amount: 1000000, percentage: 20 },
  { sector: 'EdTech', amount: 750000, percentage: 15 },
  { sector: 'AI & ML', amount: 1250000, percentage: 25 },
  { sector: 'Other', amount: 500000, percentage: 10 },
];

const COLORS = [
  'bg-blue-500',
  'bg-green-500',
  'bg-yellow-500',
  'bg-purple-500',
  'bg-gray-500',
];

interface InvestmentPortfolioProps {
  className?: string;
}

const InvestmentPortfolio: React.FC<InvestmentPortfolioProps> = ({ className = '' }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between py-5">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Investment Portfolio</h3>
        <Pie className="h-5 w-5 text-gray-500 dark:text-gray-400" />
      </CardHeader>
      <CardBody>
        <div className="flex flex-col">
          <div className="mb-6">
            <div className="h-48 flex items-center justify-center">
              {/* Simple pie chart visualization */}
              <div className="relative h-36 w-36">
                {MOCK_INVESTMENTS.map((item, index) => {
                  // Calculate the SVG parameters for the pie slices
                  const prevAngles = MOCK_INVESTMENTS.slice(0, index).reduce((sum, curr) => sum + curr.percentage, 0);
                  const startAngle = (prevAngles / 100) * 2 * Math.PI;
                  const endAngle = ((prevAngles + item.percentage) / 100) * 2 * Math.PI;
                  
                  // Convert to SVG arc path
                  const x1 = 18 + 18 * Math.cos(startAngle);
                  const y1 = 18 + 18 * Math.sin(startAngle);
                  const x2 = 18 + 18 * Math.cos(endAngle);
                  const y2 = 18 + 18 * Math.sin(endAngle);
                  
                  // Determine if the arc should take the long path (> 180 degrees)
                  const largeArcFlag = item.percentage > 50 ? 1 : 0;
                  
                  return (
                    <div 
                      key={item.sector}
                      className={`absolute inset-0 ${COLORS[index]}`}
                      style={{ 
                        clipPath: `path('M 18 18 L ${x1} ${y1} A 18 18 0 ${largeArcFlag} 1 ${x2} ${y2} Z')`,
                        transform: 'scale(3)' // Scale up for visibility
                      }}
                    />
                  );
                })}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {formatCurrency(MOCK_INVESTMENTS.reduce((sum, curr) => sum + curr.amount, 0))}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Total Invested</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {MOCK_INVESTMENTS.map((item, index) => (
              <div key={item.sector} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`h-3 w-3 rounded-full ${COLORS[index]} mr-2`}></div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.sector}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{item.percentage}%</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(item.amount)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default InvestmentPortfolio;