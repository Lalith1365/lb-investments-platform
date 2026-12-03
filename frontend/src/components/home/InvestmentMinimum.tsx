import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';

const InvestmentMinimum: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Your Investment Journey with Just ₹5 Lakhs</h2>
            <p className="text-lg text-blue-100 mb-8">
              At LB Investments, we believe in making startup investments accessible to a wider audience. Our platform allows you to start building your portfolio with a minimum investment of just ₹5 lakhs.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <svg className="w-6 h-6 text-yellow-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Diversify across multiple startups with smaller investment amounts</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-yellow-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Full transparency with legal documentation and equity agreements</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-yellow-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Access expert guidance and mentorship for your investment decisions</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-yellow-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Join a community of like-minded investors and entrepreneurs</span>
              </li>
            </ul>
            <Link to="/signup">
              <Button variant="secondary" size="lg" className="mt-2">
                Start Investing Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-square w-full max-w-md mx-auto bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/10 flex flex-col items-center justify-center">
              <div className="text-center">
                <span className="text-7xl font-bold text-white">₹5L</span>
                <p className="text-xl font-medium text-blue-100 mt-2">Minimum Investment</p>
                
                <div className="mt-8 grid grid-cols-2 gap-4 text-center">
                  <div className="p-4 bg-white/10 rounded-lg">
                    <div className="text-2xl font-bold text-white">15%</div>
                    <div className="text-sm text-blue-100">Avg. Annual Return</div>
                  </div>
                  <div className="p-4 bg-white/10 rounded-lg">
                    <div className="text-2xl font-bold text-white">100+</div>
                    <div className="text-sm text-blue-100">Curated Startups</div>
                  </div>
                  <div className="p-4 bg-white/10 rounded-lg">
                    <div className="text-2xl font-bold text-white">1000+</div>
                    <div className="text-sm text-blue-100">Investors</div>
                  </div>
                  <div className="p-4 bg-white/10 rounded-lg">
                    <div className="text-2xl font-bold text-white">12+</div>
                    <div className="text-sm text-blue-100">Sectors</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-yellow-400/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-blue-400/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestmentMinimum;