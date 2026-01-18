import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";
import { CategoryIcons, CalculatorIcons } from "@/lib/icons";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "All Calculators - Simple Finance Calc",
  description: "Browse our complete collection of financial calculators for F.I.R.E., Gig Economy, B2B, and more.",
};

export default function CalculatorsPage() {
  return (
    <div className="container mx-auto px-4 py-12 lg:py-16">
      
      {/* Header */}
      <div className="text-center space-y-4 py-12 bg-slate-900 rounded-3xl mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
        <h1 className="text-4xl font-serif font-bold tracking-tight text-white sm:text-5xl relative z-10">
          Engine Directory
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-400 font-light relative z-10 px-4">
          A complete list of our specialized financial calculation tools.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Main Directory */}
        <div className="lg:col-span-3 space-y-16">
            {CATEGORIES.map((category) => {
                const Icon = CategoryIcons[category.id];
                return (
              <div key={category.id} className="space-y-6">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <Link href={`/${category.id}`} className="group">
                        <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 flex items-center gap-3 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                                {Icon && <Icon className="w-6 h-6" />}
                            </div>
                            {category.name}
                            <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-500" />
                        </h2>
                    </Link>
                    <span className="text-sm text-slate-500 dark:text-slate-400 max-w-md md:text-right hidden md:block">
                        {category.description}
                    </span>
                </div>
              
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.calculators.map((calc) => {
                      const CalcIcon = CalculatorIcons[calc.id];
                      return (
                    <Link key={calc.id} href={calc.href} className="group block h-full">
                        <div className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-emerald-300 hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-emerald-700">
                            <div className="mb-3 font-bold text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    {CalcIcon && <CalcIcon className="w-5 h-5 text-slate-400 group-hover:text-emerald-500 transition-colors" />}
                                    {calc.name}
                                </div>
                                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-emerald-500" />
                            </div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed pl-8">
                                {calc.description}
                            </p>
                        </div>
                    </Link>
                  )})}
                </div>
              </div>
            )})}
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
             <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 dark:bg-slate-900/50 dark:border-slate-800 sticky top-24">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Advertisement</span>
                <div className="w-full h-[600px] bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-center p-4 text-slate-300 text-sm">
                    Sidebar Ad Unit<br/>(160x600)
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
