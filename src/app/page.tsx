import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";
import { CategoryIcons, CalculatorIcons } from "@/lib/icons";
import { HeroBackground } from "@/components/HeroBackground";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const CoastFireIcon = CalculatorIcons["coast-fire"];
  const TrueHourlyIcon = CalculatorIcons["true-hourly-wage"];
  const CryptoTaxIcon = CalculatorIcons["crypto-tax"];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Simple Finance Calc",
    "url": "https://simplefinancecalc.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://simplefinancecalc.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <div className="pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <HeroBackground />
        
        <div className="relative z-10 text-center space-y-8 max-w-5xl mx-auto px-4">
          <div className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50/80 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-800 dark:border-emerald-900/30 dark:bg-emerald-900/20 dark:text-emerald-300 animate-in fade-in slide-in-from-bottom-3 duration-500 shadow-sm ring-1 ring-white/50">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            2026 Regulatory Standards Updated
          </div>
          
          <h1 className="text-5xl font-serif font-bold tracking-tight sm:text-7xl text-slate-900 dark:text-slate-50 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 leading-[1.1] drop-shadow-sm">
            Financial clarity for the <br className="hidden md:block" />
            <span className="text-emerald-700 dark:text-emerald-500 relative inline-block">
                modern economy.
            </span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-xl text-slate-600 dark:text-slate-400 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200 leading-relaxed font-light">
            Professional-grade calculation engines for F.I.R.E. planning, Gig Economy analytics, and High-Ticket B2B forecasting.
          </p>
          
          <div className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-5 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
            <Link 
                href="/calculators"
                className="h-14 px-10 rounded-full bg-slate-900 text-white font-bold hover:bg-emerald-700 hover:-translate-y-1 transition-all flex items-center justify-center shadow-xl shadow-slate-900/20 dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-500 dark:shadow-emerald-900/20"
            >
                Start Calculating
            </Link>
             <Link 
                href="/about"
                className="h-14 px-10 rounded-full border-2 border-slate-200 bg-white/50 backdrop-blur-sm text-slate-700 font-bold hover:border-slate-900 hover:text-slate-900 transition-all flex items-center justify-center dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:border-slate-100 dark:hover:text-slate-100"
            >
                Our Methodology
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Tools Section - Card Grid */}
      <section className="container mx-auto px-4 py-20 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                  <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-slate-100">Featured Engines</h2>
                  <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-xl">Most used calculators by our community.</p>
              </div>
              <Link href="/calculators" className="text-sm font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 flex items-center gap-1 group">
                  View full directory 
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* Card 1 */}
               <Link href="/fire-suite/coast-fire" className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-slate-900 p-8 shadow-2xl shadow-slate-900/20 transition-all hover:-translate-y-1 hover:shadow-slate-900/30 dark:bg-slate-800 dark:shadow-none">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                            <span className="inline-block px-3 py-1 rounded-md bg-white/10 text-white/90 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                                F.I.R.E. Suite
                            </span>
                             {CoastFireIcon && <CoastFireIcon className="w-6 h-6 text-emerald-400" />}
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-white mb-2">Coast F.I.R.E. Simulator</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-8">
                            Visualize the exact age you can stop contributing to retirement and let compound interest take over.
                        </p>
                    </div>
                    <div className="relative z-10 flex items-center text-emerald-400 font-bold text-sm group-hover:text-emerald-300 transition-colors">
                        Launch Tool <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
               </Link>

               {/* Card 2 */}
               <Link href="/gig-economy/true-hourly-wage" className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 dark:border-slate-700 dark:bg-slate-900/50">
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                            <span className="inline-block px-3 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider dark:bg-emerald-900/30 dark:text-emerald-400">
                                Gig Economy
                            </span>
                             {TrueHourlyIcon && <TrueHourlyIcon className="w-6 h-6 text-slate-400 group-hover:text-emerald-600 transition-colors" /> }
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-2">True Hourly Wage</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8">
                            The only calculator that accurately subtracts depreciation, gas, and self-employment tax from your gig earnings.
                        </p>
                    </div>
                    <div className="relative z-10 flex items-center text-slate-900 dark:text-slate-100 font-bold text-sm group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        Launch Tool <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
               </Link>

               {/* Card 3 */}
               <Link href="/tax-compliance/crypto-tax" className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 dark:border-slate-700 dark:bg-slate-900/50">
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                            <span className="inline-block px-3 py-1 rounded-md bg-purple-50 text-purple-700 text-xs font-bold uppercase tracking-wider dark:bg-purple-900/30 dark:text-purple-300">
                                Crypto & Tax
                            </span>
                             {CryptoTaxIcon && <CryptoTaxIcon className="w-6 h-6 text-slate-400 group-hover:text-purple-600 transition-colors" /> }
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-2">Crypto Tax Estimator</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8">
                            Quickly estimate your capital gains tax liability for short-term and long-term crypto holdings.
                        </p>
                    </div>
                    <div className="relative z-10 flex items-center text-slate-900 dark:text-slate-100 font-bold text-sm group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        Launch Tool <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
               </Link>
          </div>
      </section>

      {/* Ad Placeholder - Leaderboard */}
      <section className="container mx-auto px-4 py-8">
          <div className="w-full h-32 bg-slate-100 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 border-dashed flex items-center justify-center">
              <div className="text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">Advertisement</span>
                  <span className="text-slate-400 text-sm">Leaderboard Banner (728x90 or 970x90)</span>
              </div>
          </div>
      </section>

      {/* Categories Bento Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-4">Comprehensive Financial Suites</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
                We've organized our tools into specialized suites designed for specific financial lifestyles and business needs.
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((category) => {
            const Icon = CategoryIcons[category.id];
            return (
                <div 
                    key={category.id} 
                    className="group relative flex flex-col rounded-2xl bg-white border border-slate-200 p-8 hover:shadow-lg hover:border-emerald-200 transition-all duration-300 dark:bg-slate-900/50 dark:border-slate-800 dark:hover:border-emerald-900/50"
                >
                    {/* Absolute link overlay for the entire card (low z-index) */}
                    <Link href={`/${category.id}`} className="absolute inset-0 z-0" aria-label={`View ${category.name} category`}></Link>

                    <div className="mb-6 relative z-10 pointer-events-none">
                        <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-slate-50 text-slate-900 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors dark:bg-slate-800 dark:text-slate-100 dark:group-hover:bg-emerald-900/30 dark:group-hover:text-emerald-400">
                            {Icon && <Icon className="w-6 h-6" />}
                        </div>
                        <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-slate-100 mb-3 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                            {category.name}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed min-h-[40px]">
                            {category.description}
                        </p>
                    </div>
                    
                    <div className="flex-grow space-y-3 relative z-20">
                        {category.calculators.map((calc) => {
                            const CalcIcon = CalculatorIcons[calc.id];
                            return (
                                <Link key={calc.id} href={calc.href} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-emerald-50 group/link transition-colors dark:bg-slate-800/50 dark:hover:bg-emerald-900/20 shadow-sm border border-transparent hover:border-emerald-100 dark:hover:border-emerald-900/30">
                                    <div className="flex items-center gap-3">
                                        {CalcIcon && <CalcIcon className="w-4 h-4 text-slate-400 group-hover/link:text-emerald-500 transition-colors" />}
                                        <span className="text-sm font-medium text-slate-700 group-hover/link:text-emerald-800 dark:text-slate-300 dark:group-hover/link:text-emerald-300">
                                            {calc.name}
                                        </span>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover/link:text-emerald-500 transition-colors" />
                                </Link>
                            )
                        })}
                    </div>
                    
                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 relative z-10 pointer-events-none">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors flex items-center gap-1">
                            View all tools <ArrowRight className="w-3 h-3" />
                        </span>
                    </div>
                </div>
            )
          })}
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-slate-900 py-20 dark:bg-black border-y border-slate-800">
          <div className="container mx-auto px-4">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                   <div className="space-y-2">
                       <p className="text-4xl font-serif font-bold text-white">100%</p>
                       <p className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Privacy First</p>
                       <p className="text-sm text-slate-400 max-w-xs mx-auto">Calculations run locally in your browser. No data is ever stored on our servers.</p>
                   </div>
                   <div className="space-y-2">
                       <p className="text-4xl font-serif font-bold text-white">24/7</p>
                       <p className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Free Access</p>
                       <p className="text-sm text-slate-400 max-w-xs mx-auto">Professional-grade financial engines available to everyone, at zero cost.</p>
                   </div>
                   <div className="space-y-2">
                       <p className="text-4xl font-serif font-bold text-white">2026</p>
                       <p className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Ready</p>
                       <p className="text-sm text-slate-400 max-w-xs mx-auto">Updated with the latest tax brackets and regulatory compliance logic.</p>
                   </div>
               </div>
          </div>
      </section>
    </div>
  );
}