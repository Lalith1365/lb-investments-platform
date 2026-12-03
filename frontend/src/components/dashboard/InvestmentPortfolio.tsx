import React from 'react';
import { Pi as Pie } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../ui/Card';

const COLORS = [
  'bg-blue-500',
  'bg-green-500',
  'bg-yellow-500',
  'bg-purple-500',
  'bg-gray-500',
  'bg-red-500',
  'bg-indigo-500',
  'bg-pink-500',
];

interface AllocationItem {
  sector: string;
  amount: number;
  percent: number;
}

interface InvestmentPortfolioProps {
  className?: string;
  allocation: AllocationItem[];
  total: number;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

const InvestmentPortfolio: React.FC<InvestmentPortfolioProps> = ({ className = '', allocation, total }) => {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between py-5">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Investment Portfolio</h3>
        <Pie className="h-5 w-5 text-gray-500 dark:text-gray-400" />
      </CardHeader>
      <CardBody>
        {allocation.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">
            No completed investments yet. Browse startups to make your first investment.
          </p>
        ) : (
          <div className="flex flex-col">
            <div className="mb-6">
              <div className="h-48 flex items-center justify-center">
                <div className="relative h-36 w-36">
                  {allocation.map((item, index) => {
                    const colorClass = COLORS[index % COLORS.length];
                    if (item.percent >= 99.9) {
                      return <div key={item.sector} className={`absolute inset-0 rounded-full ${colorClass}`} />;
                    }
                    const prev = allocation.slice(0, index).reduce((sum, curr) => sum + curr.percent, 0);
                    const startAngle = (prev / 100) * 2 * Math.PI;
                    const endAngle = ((prev + item.percent) / 100) * 2 * Math.PI;
                    const x1 = 18 + 18 * Math.cos(startAngle);
                    const y1 = 18 + 18 * Math.sin(startAngle);
                    const x2 = 18 + 18 * Math.cos(endAngle);
                    const y2 = 18 + 18 * Math.sin(endAngle);
                    const largeArcFlag = item.percent > 50 ? 1 : 0;
                    return (
                      <div
                        key={item.sector}
                        className={`absolute inset-0 ${colorClass}`}
                        style={{
                          clipPath: `path('M 18 18 L ${x1} ${y1} A 18 18 0 ${largeArcFlag} 1 ${x2} ${y2} Z')`,
                          transform: 'scale(3)',
                        }}
                      />
                    );
                  })}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(total)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Invested</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {allocation.map((item, index) => (
                <div key={item.sector} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`h-3 w-3 rounded-full ${COLORS[index % COLORS.length]} mr-2`}></div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.sector}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{item.percent}%</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(item.amount)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default InvestmentPortfolio;
