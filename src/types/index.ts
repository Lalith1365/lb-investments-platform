export interface User {
  id: string;
  name: string;
  email: string;
  role: 'investor' | 'startup' | 'admin';
  avatar?: string;
}

export interface Startup {
  id: string;
  name: string;
  logo: string;
  sector: string;
  description: string;
  funding: {
    raised: number;
    goal: number;
    investors: number;
  };
  foundedYear: number;
  location: string;
  team: {
    name: string;
    role: string;
    image?: string;
  }[];
  website?: string;
  featured?: boolean;
}

export interface Investment {
  id: string;
  startupId: string;
  userId: string;
  amount: number;
  date: string;
  status: 'pending' | 'completed' | 'rejected';
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  recommended?: boolean;
}

export interface UserPreferences {
  sectors: string[];
  investmentSize: {
    min: number;
    max: number;
  };
  notifications: boolean;
  darkMode: boolean;
}