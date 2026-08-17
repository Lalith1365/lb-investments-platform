import { Startup, PricingPlan } from '../types';

export const FEATURED_STARTUPS: Startup[] = [
  {
    id: '1',
    name: 'Big Bam Boom Solutions',
    logo: 'https://images.pexels.com/photos/3184290/pexels-photo-3184290.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'Defense Tech',
    description: 'Developing innovative defense technology solutions for modern security challenges.',
    funding: {
      raised: 25000000,
      goal: 50000000,
      investors: 12
    },
    foundedYear: 2018,
    location: 'Bangalore',
    team: [
      { name: 'Raj Kumar', role: 'CEO' },
      { name: 'Priya Singh', role: 'CTO' }
    ],
    website: 'https://example.com/bbbs',
    featured: true
  },
  {
    id: '2',
    name: 'Idea Forge',
    logo: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'AI & ML',
    description: 'AI-powered solutions for businesses to optimize operations and drive growth.',
    funding: {
      raised: 15000000,
      goal: 30000000,
      investors: 8
    },
    foundedYear: 2019,
    location: 'Mumbai',
    team: [
      { name: 'Aditya Sharma', role: 'CEO' },
      { name: 'Neha Patel', role: 'COO' }
    ],
    website: 'https://example.com/ideaforge',
    featured: true
  },
  {
    id: '3',
    name: 'Axio Bio Solutions',
    logo: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'Healthcare',
    description: 'Innovative medical solutions focusing on wound care and hemostatic products.',
    funding: {
      raised: 20000000,
      goal: 40000000,
      investors: 15
    },
    foundedYear: 2017,
    location: 'Hyderabad',
    team: [
      { name: 'Vivek Sharma', role: 'CEO' },
      { name: 'Dr. Anand Gopal', role: 'Medical Director' }
    ],
    website: 'https://example.com/axiobio',
    featured: true
  },
  {
    id: '4',
    name: 'Broadway',
    logo: 'https://images.pexels.com/photos/6476254/pexels-photo-6476254.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'Entertainment',
    description: 'Digital platform for theatrical productions and performing arts.',
    funding: {
      raised: 10000000,
      goal: 25000000,
      investors: 6
    },
    foundedYear: 2020,
    location: 'Delhi',
    team: [
      { name: 'Karan Johar', role: 'CEO' },
      { name: 'Meera Chopra', role: 'Creative Director' }
    ],
    website: 'https://example.com/broadway',
    featured: true
  },
  {
    id: '5',
    name: 'Prost',
    logo: 'https://images.pexels.com/photos/1089930/pexels-photo-1089930.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'Food & Beverage',
    description: 'Craft brewery focusing on premium beer with local ingredients.',
    funding: {
      raised: 8000000,
      goal: 15000000,
      investors: 10
    },
    foundedYear: 2019,
    location: 'Goa',
    team: [
      { name: 'Arjun Kapoor', role: 'Founder' },
      { name: 'Simran Malhotra', role: 'Master Brewer' }
    ],
    website: 'https://example.com/prost',
    featured: true
  },
  {
    id: '6',
    name: 'Zythum Brewery',
    logo: 'https://images.pexels.com/photos/5530103/pexels-photo-5530103.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'Food & Beverage',
    description: 'Microbrewery specializing in ancient brewing techniques and exotic flavors.',
    funding: {
      raised: 7500000,
      goal: 12000000,
      investors: 8
    },
    foundedYear: 2018,
    location: 'Bangalore',
    team: [
      { name: 'Vikram Seth', role: 'CEO' },
      { name: 'Leela Rao', role: 'Operations Head' }
    ],
    website: 'https://example.com/zythum',
    featured: true
  }
];

export const ALL_STARTUPS: Startup[] = [
  ...FEATURED_STARTUPS,
  {
    id: '7',
    name: 'Physics Wallah',
    logo: 'https://images.pexels.com/photos/8636603/pexels-photo-8636603.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'EdTech',
    description: 'Affordable and accessible education platform for students across India.',
    funding: {
      raised: 30000000,
      goal: 50000000,
      investors: 5
    },
    foundedYear: 2016,
    location: 'Noida',
    team: [
      { name: 'Alakh Pandey', role: 'Founder & CEO' },
      { name: 'Prateek Maheshwari', role: 'Co-Founder' }
    ],
    website: 'https://example.com/physicswallah'
  },
  {
    id: '8',
    name: 'Simplilearn',
    logo: 'https://images.pexels.com/photos/4342352/pexels-photo-4342352.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'EdTech',
    description: 'Professional certification courses for upskilling in tech and management.',
    funding: {
      raised: 45000000,
      goal: 60000000,
      investors: 7
    },
    foundedYear: 2010,
    location: 'Bangalore',
    team: [
      { name: 'Krishna Kumar', role: 'Founder & CEO' },
      { name: 'Mark Moran', role: 'CTO' }
    ],
    website: 'https://example.com/simplilearn'
  },
  {
    id: '9',
    name: 'Pine Labs',
    logo: 'https://images.pexels.com/photos/5699399/pexels-photo-5699399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'FinTech',
    description: 'Merchant platform offering payment solutions and financial services.',
    funding: {
      raised: 100000000,
      goal: 150000000,
      investors: 15
    },
    foundedYear: 1998,
    location: 'Noida',
    team: [
      { name: 'B. Amrish Rau', role: 'CEO' },
      { name: 'Lokvir Kapoor', role: 'Executive Chairman' }
    ],
    website: 'https://example.com/pinelabs'
  },
  {
    id: '10',
    name: 'Wint Wealth',
    logo: 'https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'FinTech',
    description: 'Platform for high-yield fixed-income investment products for retail investors.',
    funding: {
      raised: 12000000,
      goal: 20000000,
      investors: 8
    },
    foundedYear: 2019,
    location: 'Bangalore',
    team: [
      { name: 'Ajinkya Kulkarni', role: 'Co-Founder' },
      { name: 'Shashank Chimalgi', role: 'Co-Founder' }
    ],
    website: 'https://example.com/wint'
  },
  {
    id: '11',
    name: 'MoneyTap',
    logo: 'https://images.pexels.com/photos/7578816/pexels-photo-7578816.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    sector: 'FinTech',
    description: 'App-based credit line for consumers offering instant personal loans.',
    funding: {
      raised: 40000000,
      goal: 60000000,
      investors: 6
    },
    foundedYear: 2015,
    location: 'Bangalore',
    team: [
      { name: 'Bala Parthasarathy', role: 'CEO & Co-Founder' },
      { name: 'Kunal Varma', role: 'Co-Founder' }
    ],
    website: 'https://example.com/moneytap'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    features: [
      'Access to startup listings',
      'Basic search functionality',
      'Email notifications for new startups',
      '2 investment opportunities per month',
      'Basic portfolio tracking'
    ]
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 2999,
    features: [
      'All Free plan features',
      'Advanced search and filtering',
      'Priority access to new startups',
      'Unlimited investment opportunities',
      'Detailed portfolio analytics',
      'Exclusive investor events',
      'Dedicated relationship manager'
    ],
    recommended: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 9999,
    features: [
      'All Premium plan features',
      'Custom investment strategies',
      'Deal flow customization',
      'Private startup access',
      'Board seat opportunities',
      'M&A advisory services',
      'Tax planning assistance',
      '24/7 concierge support'
    ]
  }
];

export const SECTORS = [
  'EdTech',
  'FinTech',
  'HealthTech',
  'AI & ML',
  'SaaS',
  'E-commerce',
  'Food & Beverage',
  'Entertainment',
  'Defense Tech',
  'Clean Energy',
  'Logistics',
  'Real Estate'
];

export const LB_PORTFOLIO = [
  {
    id: 'lbp1',
    name: 'ZestMoney',
    description: 'Buy Now Pay Later platform offering zero interest EMI options',
    investmentYear: 2019,
    investmentAmount: 80000000,
    return: '2.3x',
    sector: 'FinTech'
  },
  {
    id: 'lbp2',
    name: 'Urban Company',
    description: 'Home services marketplace connecting professionals with customers',
    investmentYear: 2018,
    investmentAmount: 50000000,
    return: '3.8x',
    sector: 'Services'
  },
  {
    id: 'lbp3',
    name: 'Curefit',
    description: 'Health and fitness platform offering workout, meditation, and healthy food',
    investmentYear: 2020,
    investmentAmount: 75000000,
    return: '1.6x',
    sector: 'HealthTech'
  },
  {
    id: 'lbp4',
    name: 'Vedantu',
    description: 'Live online tutoring platform connecting students with teachers',
    investmentYear: 2019,
    investmentAmount: 60000000,
    return: '2.1x',
    sector: 'EdTech'
  },
  {
    id: 'lbp5',
    name: 'OfBusiness',
    description: 'B2B commerce platform providing raw materials and credit to SMEs',
    investmentYear: 2021,
    investmentAmount: 100000000,
    return: '2.5x',
    sector: 'B2B'
  }
];