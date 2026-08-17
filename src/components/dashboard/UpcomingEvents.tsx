import React from 'react';
import { Calendar } from 'lucide-react';
import Card, { CardHeader, CardBody } from '../ui/Card';

const MOCK_EVENTS = [
  {
    id: 1,
    title: 'Startup Pitch Day',
    date: '2025-04-10',
    time: '10:00 AM - 2:00 PM',
    location: 'Virtual Event',
    description: 'Listen to pitches from 10 promising startups across different sectors.'
  },
  {
    id: 2,
    title: 'Investor Meetup',
    date: '2025-04-15',
    time: '6:00 PM - 9:00 PM',
    location: 'Taj Bangalore',
    description: 'Network with fellow investors and discuss investment strategies.'
  },
  {
    id: 3,
    title: 'Quarterly Portfolio Review',
    date: '2025-04-25',
    time: '2:00 PM - 4:00 PM',
    location: 'Virtual Event',
    description: 'Review the performance of your portfolio with our investment advisors.'
  }
];

interface UpcomingEventsProps {
  className?: string;
}

const UpcomingEvents: React.FC<UpcomingEventsProps> = ({ className = '' }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between py-5">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Upcoming Events</h3>
        <Calendar className="h-5 w-5 text-gray-500 dark:text-gray-400" />
      </CardHeader>
      <CardBody className="px-0 py-0">
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {MOCK_EVENTS.map((event) => (
            <div key={event.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4 p-2 bg-blue-100 dark:bg-blue-900 rounded-lg text-center">
                  <div className="text-sm font-bold text-blue-800 dark:text-blue-200">
                    {formatDate(event.date).split(' ')[0]}
                  </div>
                  <div className="text-xs text-blue-600 dark:text-blue-300">
                    {formatDate(event.date).split(' ')[1]}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                    {event.title}
                  </h4>
                  <div className="mt-1 flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <svg className="flex-shrink-0 mr-1.5 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{event.time}</span>
                  </div>
                  <div className="mt-1 flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <svg className="flex-shrink-0 mr-1.5 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{event.location}</span>
                  </div>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                    {event.description}
                  </p>
                </div>
              </div>
              
              <div className="mt-3 flex justify-end space-x-2">
                <button className="text-xs font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                  Add to Calendar
                </button>
                <span className="text-gray-300 dark:text-gray-600">|</span>
                <button className="text-xs font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                  RSVP
                </button>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
};

export default UpcomingEvents;