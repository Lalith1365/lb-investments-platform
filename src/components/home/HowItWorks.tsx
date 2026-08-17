import React from 'react';
import { SearchIcon, Briefcase, TrendingUp, BadgeCheck } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <SearchIcon className="h-12 w-12 text-blue-600 dark:text-blue-400" />,
      title: 'Discover Startups',
      description: 'Browse through our curated list of high-potential startups across various sectors'
    },
    {
      icon: <Briefcase className="h-12 w-12 text-blue-600 dark:text-blue-400" />,
      title: 'Invest Securely',
      description: 'Invest as little as ₹5 lakhs with complete legal documentation and transparency'
    },
    {
      icon: <TrendingUp className="h-12 w-12 text-blue-600 dark:text-blue-400" />,
      title: 'Track Your Portfolio',
      description: 'Monitor your investments and get regular updates about startup performance'
    },
    {
      icon: <BadgeCheck className="h-12 w-12 text-blue-600 dark:text-blue-400" />,
      title: 'Realize Returns',
      description: 'Earn returns through exits, acquisitions, or IPOs as your startups grow and succeed'
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Our simple four-step process makes startup investing accessible to everyone
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative p-8 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="mb-4 flex justify-center">{step.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 text-center">
                {step.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                {step.description}
              </p>
              
              {/* Connector line between steps - only for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 w-8 border-t-2 border-dashed border-gray-300 dark:border-gray-600"></div>
              )}
              
              {/* Step number */}
              <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;