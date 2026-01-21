import { 
  Calculator, 
  Flame, 
  Building2, 
  Car, 
  Briefcase, 
  TrendingUp, 
  GraduationCap, 
  Landmark, 
  CreditCard,
  Sun,
  Coins,
  Receipt,
  PieChart,
  Repeat,
  BadgeDollarSign,
  Search,
  Rocket,
  HeartPulse,
  LineChart,
  Home
} from "lucide-react";

export const CategoryIcons: Record<string, any> = {
  "fire-suite": Flame,
  "real-estate": Building2,
  "gig-economy": Car,
  "b2b-marketing": Briefcase,
  "debt-management": CreditCard,
  "tax-compliance": Landmark,
  "lifestyle": Calculator,
  "investing": LineChart,
};

export const CalculatorIcons: Record<string, any> = {
  "coast-fire": Flame,
  "barista-flamingo-fire": CoffeeIcon, 
  "cap-rate": Building2,
  "cash-on-cash": DollarSignIcon,
  "brrrr-strategy": Repeat,
  "true-hourly-wage": Car,
  "freelance-rate": Briefcase,
  "saas-roi": TrendingUp,
  "marketing-roas": Search,
  "ai-subscription": PieChart,
  "snowball-vs-avalanche": CreditCard,
  "credit-card-payoff": Receipt,
  "student-loan-pslf": GraduationCap,
  "solar-lease-vs-buy": Sun,
  "crypto-tax": Coins,
  "car-affordability": Car,
  "inflation-impact": TrendingUp,
  "compound-interest": LineChart,
  "mortgage-calculator": Home,
  "startup-runway": Rocket,
  "hsa-vs-traditional": HeartPulse,
};

// Helper components for icons that might need custom wrapping or distinct imports if Lucide doesn't have them
function CoffeeIcon(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg> }
function DollarSignIcon(props: any) { return <BadgeDollarSign {...props} /> }