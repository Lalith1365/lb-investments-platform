import React from 'react';
import { LB_PORTFOLIO } from '../data/mockData';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import { Building, Award, TrendingUp } from 'lucide-react';

const LBPortfolio: React.FC = () => {
  // Format currency
  const formatCurrency = (amount: number): string => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(1)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)} L`;
    } else {
      return `₹${amount.toLocaleString('en-IN')}`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Portfolio</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            At LB Investments, we're proud of our track record in identifying and supporting high-potential startups across various sectors. Here's a glimpse of our investment portfolio.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-md border border-gray-200 dark:border-gray-700 flex items-center">
            <div className="p-4 bg-blue-100 dark:bg-blue-900/50 rounded-full mr-6">
              <Building className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-4xl font-bold text-gray-900 dark:text-white">50+</p>
              <p className="text-gray-600 dark:text-gray-300">Portfolio Companies</p>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-md border border-gray-200 dark:border-gray-700 flex items-center">
            <div className="p-4 bg-green-100 dark:bg-green-900/50 rounded-full mr-6">
              <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-4xl font-bold text-gray-900 dark:text-white">₹250Cr</p>
              <p className="text-gray-600 dark:text-gray-300">Assets Under Management</p>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-md border border-gray-200 dark:border-gray-700 flex items-center">
            <div className="p-4 bg-yellow-100 dark:bg-yellow-900/50 rounded-full mr-6">
              <Award className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-4xl font-bold text-gray-900 dark:text-white">12</p>
              <p className="text-gray-600 dark:text-gray-300">Successful Exits</p>
            </div>
          </div>
        </div>

        {/* Portfolio Companies */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Featured Investments</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {LB_PORTFOLIO.map((company) => (
              <Card 
                key={company.id}
                hover={true}
                className="overflow-hidden h-full"
              >
                <div className="h-48 bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center">
                  <h3 className="text-2xl font-bold text-white">{company.name}</h3>
                </div>
                <CardBody className="flex flex-col h-full">
                  <div className="flex justify-between mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 text-xs font-medium rounded-full">
                      {company.sector}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Invested: {company.investmentYear}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow">
                    {company.description}
                  </p>
                  
                  <div className="mt-2 grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Investment</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(company.investmentAmount)}
                      </p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Return</p>
                      <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                        {company.return}
                      </p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        {/* Investment Thesis */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Our Investment Thesis</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-md border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-6 mx-auto">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white text-center mb-4">Innovation First</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We look for startups with groundbreaking technologies or business models that can disrupt traditional industries and create new markets.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-md border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-6 mx-auto">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white text-center mb-4">Strong Teams</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We invest in exceptional founders with domain expertise, prior startup experience, and a compelling vision for their company's future.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-md border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-6 mx-auto">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white text-center mb-4">Market Potential</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We target startups addressing large, growing markets with a clear path to monetization and sustainable competitive advantages.
              </p>
            </div>
          </div>
        </div>

        {/* Sectors */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Focus Sectors</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-3xl">
            While we're sector-agnostic in our approach, we have developed expertise in several key areas where we actively seek investment opportunities.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                name: 'FinTech', 
                description: 'Payment solutions, lending platforms, wealth management, insurtech',
                icon: (
                  <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              { 
                name: 'HealthTech', 
                description: 'Telemedicine, digital health records, diagnostic solutions, biotech',
                icon: (
                  <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                )
              },
              { 
                name: 'EdTech', 
                description: 'Online learning platforms, educational content, skills assessment',
                icon: (
                  <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                )
              },
              { 
                name: 'SaaS', 
                description: 'B2B software solutions, enterprise productivity tools, AI applications',
                icon: (
                  <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                )
              },
              { 
                name: 'Consumer Internet', 
                description: 'E-commerce, social platforms, content & entertainment, marketplaces',
                icon: (
                  <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              { 
                name: 'Clean Energy', 
                description: 'Renewable solutions, energy storage, green hydrogen, carbon capture',
                icon: (
                  <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )
              },
              { 
                name: 'Deep Tech', 
                description: 'AI/ML, robotics, quantum computing, material science, space tech',
                icon: (
                  <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                )
              },
              { 
                name: 'AgriTech', 
                description: 'Precision farming, supply chain optimization, vertical farming',
                icon: (
                  <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
            ].map((sector, index) => (
              <div 
                key={index} 
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-300"
              >
                <div className="mb-4">{sector.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{sector.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{sector.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">From Our Portfolio Companies</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <blockquote className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 relative">
              <div className="absolute -top-4 -left-4 text-6xl text-blue-500 dark:text-blue-400 opacity-30">"</div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 relative z-10">
                LB Investments has been more than just a financial partner. Their strategic guidance and industry connections have been instrumental in our growth journey. They believed in our vision when others didn't.
              </p>
              <div className="flex items-center">
                <img 
                  src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                  alt="Founder" 
                  className="h-12 w-12 rounded-full object-cover mr-4" 
                />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Rahul Sharma</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Founder & CEO, ZestMoney</p>
                </div>
              </div>
            </blockquote>
            
            <blockquote className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 relative">
              <div className="absolute -top-4 -left-4 text-6xl text-blue-500 dark:text-blue-400 opacity-30">"</div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 relative z-10">
                What sets LB Investments apart is their deep understanding of the Indian market and their hands-on approach. They've opened doors for us and provided insights that have helped us scale rapidly and efficiently.
              </p>
              <div className="flex items-center">
                <img 
                  src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                  alt="Founder" 
                  className="h-12 w-12 rounded-full object-cover mr-4" 
                />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Priya Patel</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Co-founder, Urban Company</p>
                </div>
              </div>
            </blockquote>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-900 rounded-2xl overflow-hidden shadow-xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Partner with LB Investments</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            If you're building something extraordinary, we'd love to hear from you. Let's create the next success story together.
          </p>
          <button className="bg-white text-blue-800 hover:bg-blue-50 px-8 py-3 rounded-lg font-medium transition-colors">
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  );
};

export default LBPortfolio;