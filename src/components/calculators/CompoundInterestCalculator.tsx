"use client";

import { useState, useMemo, useEffect } from "react";
import { TrendingUp, DollarSign, Calendar, PieChart } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function CompoundInterestCalculator() {
  // Inputs
  const [initialPrincipal, setInitialPrincipal] = useState<number>(10000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [years, setYears] = useState<number>(30);
  const [interestRate, setInterestRate] = useState<number>(7.0);
  const [compoundFreq, setCompoundFreq] = useState<number>(12); // 12 = monthly, 1 = annually

  // Load saved state
  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_latest_Compound Interest Explorer");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.initialPrincipal) setInitialPrincipal(Number(data.initialPrincipal));
        if (data.monthlyContribution) setMonthlyContribution(Number(data.monthlyContribution));
        if (data.years) setYears(Number(data.years));
        if (data.interestRate) setInterestRate(Number(data.interestRate));
        if (data.compoundFreq) setCompoundFreq(Number(data.compoundFreq));
      } catch (e) {
        console.error("Failed to load saved state", e);
      }
    }
  }, []);

  const formatCurrency = (val: number) => {
    return Math.round(val).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
  };

  const results = useMemo(() => {
    let balance = initialPrincipal;
    let totalContributed = initialPrincipal;
    const monthlyRate = interestRate / 100 / 12;
    
    // Simplification: Assumes monthly compounding/contributions for the chart data
    // For more complex frequencies, the math changes slightly, but monthly is standard for personal finance
    
    for (let i = 0; i < years * 12; i++) {
        balance = balance * (1 + monthlyRate) + monthlyContribution;
        totalContributed += monthlyContribution;
    }

    const totalInterest = balance - totalContributed;
    const yearsToDouble = 72 / interestRate;

    return {
      futureValue: balance,
      totalContributed,
      totalInterest,
      yearsToDouble
    };
  }, [initialPrincipal, monthlyContribution, years, interestRate, compoundFreq]);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Column: Inputs */}
        <div className="xl:col-span-5 space-y-8">
          
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <DollarSign className="w-5 h-5 text-emerald-500" />
              Investment Details
            </h3>
            
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Initial Deposit</label>
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={initialPrincipal}
                            onChange={(e) => setInitialPrincipal(Number(e.target.value))}
                            className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Monthly Contribution</label>
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={monthlyContribution}
                            onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                            className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Interest Rate (%)</label>
                        <input
                            type="number"
                            step="0.1"
                            value={interestRate}
                            onChange={(e) => setInterestRate(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Years to Grow</label>
                        <input
                            type="number"
                            value={years}
                            onChange={(e) => setYears(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                </div>
            </div>
          </section>
        </div>

        {/* Right Column: Results */}
        <div className="xl:col-span-7 space-y-8">
            
            {/* Main Result Card */}
            <div className="rounded-3xl p-8 bg-slate-900 text-white shadow-2xl relative overflow-hidden flex flex-col justify-center">
                <div className="absolute top-0 right-0 p-6 opacity-10"><TrendingUp className="w-48 h-48 text-white" /></div>
                
                <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Future Value</p>
                    <h3 className="text-6xl font-serif font-bold text-white tracking-tighter mb-2">
                        {formatCurrency(results.futureValue)}
                    </h3>
                    <p className="text-emerald-400 font-medium text-sm">
                        In {years} years, your money will multiply by {(results.futureValue / initialPrincipal).toFixed(1)}x
                    </p>
                </div>
            </div>

            {/* Breakdown Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4 text-slate-500 dark:text-slate-400">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Your Contributions</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                        {formatCurrency(results.totalContributed)}
                    </p>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
                        <div className="bg-slate-400 h-full rounded-full" style={{ width: `${(results.totalContributed / results.futureValue) * 100}%` }}></div>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4 text-emerald-600 dark:text-emerald-400">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Total Interest Earned</span>
                    </div>
                    <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {formatCurrency(results.totalInterest)}
                    </p>
                    <div className="w-full bg-emerald-100 dark:bg-emerald-900/20 h-2 rounded-full mt-3 overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(results.totalInterest / results.futureValue) * 100}%` }}></div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
