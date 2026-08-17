import React, { useState } from 'react';
import { CheckIcon, XIcon } from 'lucide-react';
import { PRICING_PLANS } from '../data/mockData';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const getDiscountedPrice = (price: number): number => {
    return billingCycle === 'yearly' ? price * 10 : price;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Choose the plan that fits your investment goals. All plans include access to our curated startups and expert guidance.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="mt-8 flex justify-center">
            <div className="relative bg-gray-200 dark:bg-gray-700 rounded-full p-1 flex w-64">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`w-1/2 py-2 text-sm font-medium rounded-full transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`w-1/2 py-2 text-sm font-medium rounded-full transition-colors ${
                  billingCycle === 'yearly'
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                Yearly
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 rounded-full">
                  Save 17%
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {PRICING_PLANS.map((plan) => (
            <Card
              key={plan.id}
              className={`h-full flex flex-col overflow-hidden transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg ${
                plan.recommended
                  ? 'border-2 border-blue-500 dark:border-blue-400 relative'
                  : ''
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 right-0">
                  <div className="bg-blue-500 text-white text-xs font-bold uppercase py-1 px-4 transform translate-x-8 rotate-45 origin-bottom-left">
                    Recommended
                  </div>
                </div>
              )}
              
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline mt-4 mb-6">
                  <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                    ₹{getDiscountedPrice(plan.price).toLocaleString('en-IN')}
                  </span>
                  <span className="ml-1 text-lg text-gray-500 dark:text-gray-400">
                    {billingCycle === 'monthly' ? '/month' : '/year'}
                  </span>
                </div>
                <Button 
                  variant={plan.recommended ? 'primary' : 'outline'} 
                  className="w-full"
                >
                  {plan.price === 0 ? 'Sign Up Free' : 'Get Started'}
                </Button>
              </div>
              
              <div className="p-6 flex-grow">
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  What's included:
                </h4>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                What is the minimum investment amount?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                The minimum investment amount for any startup on our platform is ₹5 lakhs. This helps ensure serious investors while keeping the barrier to entry relatively accessible.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                How are startups vetted before listing?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We have a rigorous due diligence process. Our team evaluates the business model, team credentials, market potential, financials, and legal compliance before any startup is listed on our platform.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                What are the transaction fees?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We charge a 2% transaction fee on all investments. Premium and Enterprise plans offer reduced transaction fees of 1.5% and 1% respectively. There are no hidden charges.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                How do I exit my investments?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Exits typically occur during fundraising rounds, acquisitions, or IPOs. We also facilitate secondary sales through our platform for Premium and Enterprise members, subject to regulatory compliance.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Can I cancel my subscription?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Yes, you can cancel your subscription at any time. Your benefits will continue until the end of your billing cycle. Note that cancelling doesn't affect your existing investments.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Is my data secure?
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We take data security very seriously. All personal and financial information is encrypted using bank-grade security protocols, and we never share your data with third parties without your consent.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-800 to-blue-900 rounded-2xl overflow-hidden shadow-xl">
          <div className="px-8 py-12 md:px-12 md:py-16 md:flex items-center justify-between">
            <div className="mb-8 md:mb-0 md:max-w-xl">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to start your investment journey?</h2>
              <p className="text-blue-100 text-lg">
                Join thousands of investors who are building their wealth through startup investments. Our experts are ready to guide you.
              </p>
            </div>
            <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
              <Button variant="secondary" size="lg">
                Sign Up Now
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="bg-transparent text-white border-white/20 hover:bg-white/10"
              >
                Schedule a Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;