import { 
  TrendingUp, 
  Briefcase, 
  Building2, 
  Scale, 
  Heart, 
  Sun, 
  Coffee, 
  Car, 
  Calculator, 
  DollarSign, 
  PieChart, 
  Cpu, 
  Zap, 
  Bitcoin, 
  GraduationCap,
  Home,
  Percent,
  RefreshCw,
  CreditCard,
  ShieldAlert,
  Coins
} from 'lucide-react';

export const CategoryIcons: Record<string, any> = {
  "fire-suite": TrendingUp,
  "real-estate": Home,
  "gig-economy": Car,
  "b2b-marketing": Building2,
  "debt-management": ShieldAlert,
  "tax-compliance": Scale,
  "lifestyle": Heart,
};

export const CalculatorIcons: Record<string, any> = {
  // FIRE Suite
  "coast-fire": Sun,
  "barista-flamingo-fire": Coffee,
  
  // Real Estate
  "cap-rate": Percent,
  "cash-on-cash": Coins,
  "brrrr-strategy": RefreshCw,

  // Gig Economy
  "true-hourly-wage": Calculator,
  "freelance-rate": DollarSign,
  
  // B2B
  "saas-roi": PieChart,
  "marketing-roas": TrendingUp,
  "ai-subscription": Cpu,
  
  // Debt Management
  "snowball-vs-avalanche": RefreshCw, // Or a snowball icon if available, RefreshCw works for cycle/process
  "credit-card-payoff": CreditCard,

  // Tax
  "solar-lease-vs-buy": Zap,
  "crypto-tax": Bitcoin,
  "student-loan-pslf": GraduationCap,
  
  // Lifestyle
  "car-affordability": Car,
  "inflation-impact": TrendingUp,
};