import { notFound } from "next/navigation";
import { CATEGORIES } from "@/lib/constants";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { InflationCalculator } from "@/components/calculators/InflationCalculator";
import { CarAffordabilityCalculator } from "@/components/calculators/CarAffordabilityCalculator";
import { SolarLeaseVsBuyCalculator } from "@/components/calculators/SolarLeaseVsBuyCalculator";
import { CryptoTaxCalculator } from "@/components/calculators/CryptoTaxCalculator";
import { StudentLoanCalculator } from "@/components/calculators/StudentLoanCalculator";
import { FreelanceRateCalculator } from "@/components/calculators/FreelanceRateCalculator";
import { CreditCardPayoffCalculator } from "@/components/calculators/CreditCardPayoffCalculator";
import { DebtPayoffStrategyCalculator } from "@/components/calculators/DebtPayoffStrategyCalculator";
import { AiSubscriptionCalculator } from "@/components/calculators/AiSubscriptionCalculator";
import { MarketingRoasCalculator } from "@/components/calculators/MarketingRoasCalculator";
import { SaasRoiCalculator } from "@/components/calculators/SaasRoiCalculator";
import { GigHourlyWageCalculator } from "@/components/calculators/GigHourlyWageCalculator";
import { BrrrrCalculator } from "@/components/calculators/BrrrrCalculator";
import { CashOnCashCalculator } from "@/components/calculators/CashOnCashCalculator";
import { CapRateCalculator } from "@/components/calculators/CapRateCalculator";
import { BaristaFlamingoCalculator } from "@/components/calculators/BaristaFlamingoFireCalculator";
import { CoastFireCalculator } from "@/components/calculators/CoastFireCalculator";
import { CompoundInterestCalculator } from "@/components/calculators/CompoundInterestCalculator";
import { MortgageCalculator } from "@/components/calculators/MortgageCalculator";
import { StartupRunwayCalculator } from "@/components/calculators/StartupRunwayCalculator";
import { HsaVsTraditionalCalculator } from "@/components/calculators/HsaVsTraditionalCalculator";

// Map of calculator IDs to components
const CALCULATOR_COMPONENTS: Record<string, React.ComponentType> = {
  "inflation-impact": InflationCalculator,
  "car-affordability": CarAffordabilityCalculator,
  "solar-lease-vs-buy": SolarLeaseVsBuyCalculator,
  "crypto-tax": CryptoTaxCalculator,
  "student-loan-pslf": StudentLoanCalculator,
  "freelance-rate": FreelanceRateCalculator,
  "credit-card-payoff": CreditCardPayoffCalculator,
  "snowball-vs-avalanche": DebtPayoffStrategyCalculator,
  "ai-subscription": AiSubscriptionCalculator,
  "marketing-roas": MarketingRoasCalculator,
  "saas-roi": SaasRoiCalculator,
  "true-hourly-wage": GigHourlyWageCalculator,
  "brrrr-strategy": BrrrrCalculator,
  "cash-on-cash": CashOnCashCalculator,
  "cap-rate": CapRateCalculator,
  "barista-flamingo-fire": BaristaFlamingoCalculator,
  "coast-fire": CoastFireCalculator,
  "compound-interest": CompoundInterestCalculator,
  "mortgage-calculator": MortgageCalculator,
  "startup-runway": StartupRunwayCalculator,
  "hsa-vs-traditional": HsaVsTraditionalCalculator,
};

type Props = {
  params: Promise<{
    category: string;
    calculator: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { category: categoryId, calculator: calculatorId } = await params;
  const category = CATEGORIES.find((c) => c.id === categoryId);
  const calculator = category?.calculators.find((c) => c.id === calculatorId);

  if (!calculator) return { title: "Calculator Not Found" };

  return {
    title: `${calculator.name} - Simple Finance Calc`,
    description: calculator.description,
  };
}

export async function generateStaticParams() {
    const params = [];
    for (const cat of CATEGORIES) {
        for (const calc of cat.calculators) {
            params.push({ category: cat.id, calculator: calc.id });
        }
    }
    return params;
}

export default async function CalculatorPage({ params }: Props) {
  const { category: categoryId, calculator: calculatorId } = await params;
  
  const category = CATEGORIES.find((c) => c.id === categoryId);
  const calculator = category?.calculators.find((c) => c.id === calculatorId);

  if (!category || !calculator) {
    notFound();
  }

  const Component = CALCULATOR_COMPONENTS[calculatorId];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": calculator.name,
      "description": calculator.description,
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Web Browser",
      "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://simplefinancecalc.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": category.name,
          "item": `https://simplefinancecalc.com/${category.id}`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": calculator.name,
          "item": `https://simplefinancecalc.com/${category.id}/${calculator.id}`
        }
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Breadcrumb / Back Link */}
      <div className="mb-8">
          <Link href={`/${category.id}`} className="text-sm font-bold text-slate-500 hover:text-emerald-600 flex items-center gap-1 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to {category.name}
          </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
                {/* Mobile Top Ad - High Visibility */}
                <div className="lg:hidden w-full h-16 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center rounded-lg mb-6">
                    <span className="text-xs text-slate-400">Mobile Banner (320x50)</span>
                </div>

                <header className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-slate-50 tracking-tight leading-tight">
                        {calculator.name}
                    </h1>
                    <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                        {calculator.description}
                    </p>
                </header>

                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 md:p-12 shadow-xl shadow-slate-200/40 dark:shadow-none min-h-[500px] flex items-center justify-center relative overflow-hidden">
                    {/* Background Pattern for "Empty" state */}
                    {!Component && (
                        <div className="absolute inset-0 bg-slate-50/50 dark:bg-slate-950/50 bg-[radial-gradient(#80808012_1px,transparent_1px)] [background-size:20px_20px]"></div>
                    )}

                    {Component ? (
                        <div className="w-full relative z-10">
                            <Component />
                        </div>
                    ) : (
                        <div className="text-center space-y-6 max-w-md mx-auto relative z-10">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white dark:bg-slate-800 text-slate-300 dark:text-slate-600 mb-2 ring-4 ring-slate-50 dark:ring-slate-800 shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-2">Construction in Progress</h3>
                                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                                    We are fine-tuning the math for the <strong>{calculator.name}</strong>. Check back soon for the 2026 update.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="bg-slate-100 dark:bg-slate-900/50 p-6 rounded-xl text-center border border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 block">Advertisement</span>
                    <div className="h-24 bg-white dark:bg-slate-950 rounded border border-slate-300 dark:border-slate-700 border-dashed flex items-center justify-center text-slate-400 text-sm">
                        Horizontal Banner (728x90)
                    </div>
                </div>

                {calculator.content && (
                    <article className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-serif prose-headings:font-bold prose-a:text-emerald-600 prose-img:rounded-xl">
                        <div dangerouslySetInnerHTML={{ __html: calculator.content }} />
                    </article>
                )}

                {/* Related Calculators */}
                <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
                    <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-6">More in {category.name}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {category.calculators
                            .filter(c => c.id !== calculator.id)
                            .slice(0, 4)
                            .map((relatedCalc) => (
                            <Link 
                                key={relatedCalc.id} 
                                href={relatedCalc.href}
                                className="group p-4 rounded-xl border border-slate-200 bg-white hover:border-emerald-300 hover:shadow-md transition-all dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-emerald-700"
                            >
                                <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-1">
                                    {relatedCalc.name}
                                </h4>
                                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                                    {relatedCalc.description}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-900/50 dark:border-slate-800">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Sponsored</h3>
                  <div className="w-full h-[600px] bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded flex items-center justify-center text-slate-300 text-sm text-center p-4">
                      Sidebar Ad Unit<br/>(160x600 or 300x600)
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
}