import React from 'react';
import { Activity } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../ui/Card';
import { ApiInvestment } from '../../api';

interface RecentActivityProps {
  className?: string;
  items: ApiInvestment[];
}

const STATUS_STYLES: Record<ApiInvestment['status'], { label: string; badge: string }> = {
  completed: { label: 'Completed', badge: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' },
  pending: { label: 'Pending approval', badge: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' },
  rejected: { label: 'Rejected', badge: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' },
};

// SQLite returns timestamps without a timezone; treat those as UTC so the local time is right.
const formatDate = (dateString: string) => {
  const hasZone = /Z|[+-]\d{2}:\d{2}$/.test(dateString);
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(
    new Date(hasZone ? dateString : `${dateString}Z`)
  );
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

const RecentActivity: React.FC<RecentActivityProps> = ({ className = '', items }) => {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between py-5">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Recent Activity</h3>
        <Activity className="h-5 w-5 text-gray-500 dark:text-gray-400" />
      </CardHeader>
      <CardBody className="px-0 py-0">
        {items.length === 0 ? (
          <p className="p-6 text-center text-sm text-gray-500 dark:text-gray-400">No activity yet.</p>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{item.startup_name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Invested {formatCurrency(item.amount)} in {item.sector}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${STATUS_STYLES[item.status].badge}`}>
                  {STATUS_STYLES[item.status].label}
                </span>
                <div className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                  {formatDate(item.created_at)}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default RecentActivity;
