"use client";

import { useState, useEffect } from "react";
import { TrendingUp, Target, BarChart3, Users, DollarSign } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function MarketingRoasCalculator() {
  // Inputs
  const [monthlyBudget, setMonthlyBudget] = useState<number>(5000);
  const [cpc, setCpc] = useState<number>(2.50); // Cost per Click
  const [conversionRate, setConversionRate] = useState<number>(2.5); // %
  const [aov, setAov] = useState<number>(120); // Average Order Value
  const [profitMargin, setProfitMargin] = useState<number>(60); // % Profit Margin on Product

  // Outputs
  const [results, setResults] = useState<{
    traffic: number;
    conversions: number;
    revenue: number;
    roas: number;
    profit: number;
    cpa: number; // Cost per Acquisition
    breakEvenRoas: number;
  } | null>(null);

  useEffect(() => {
    calculate();
  }, [monthlyBudget, cpc, conversionRate, aov, profitMargin]);

  const calculate = () => {
    // 1. Traffic (Clicks)
    const traffic = cpc > 0 ? monthlyBudget / cpc : 0;

    // 2. Conversions (Sales/Leads)
    const conversions = traffic * (conversionRate / 100);

    // 3. Revenue
    const revenue = conversions * aov;

    // 4. ROAS (Return on Ad Spend)
    const roas = monthlyBudget > 0 ? revenue / monthlyBudget : 0;

    // 5. CPA (Cost per Acquisition)
    const cpa = conversions > 0 ? monthlyBudget / conversions : 0;

    // 6. Net Profit
    // Gross Profit = Revenue * Margin
    // Net Profit = Gross Profit - Ad Spend
    const grossProfit = revenue * (profitMargin / 100);
    const profit = grossProfit - monthlyBudget;

    // 7. Break-Even ROAS
    // If Margin is 50%, you need 2.0 ROAS to break even.
    // Formula: 1 / Margin%
    const breakEvenRoas = profitMargin > 0 ? 1 / (profitMargin / 100) : 0;

    setResults({
      traffic,
      conversions,
      revenue,
      roas,
      profit,
      cpa,
      breakEvenRoas
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-8">
          
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-500" />
                Campaign Inputs
            </h3>
            
            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Monthly Ad Budget ($)
                    <InfoTooltip content="Total amount you plan to spend on ads (Google, Facebook, LinkedIn, etc)." />
                </label>
                <div className="relative">
                    <input
                        type="number"
                        value={monthlyBudget}
                        onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                        className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Avg. CPC ($)
                        <InfoTooltip content="Cost Per Click. The average amount you pay for one visitor to click your ad." />
                    </label>
                    <input
                        type="number"
                        step="0.10"
                        value={cpc}
                        onChange={(e) => setCpc(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Conv. Rate (%)
                        <InfoTooltip content="The percentage of visitors who actually make a purchase or become a lead." />
                    </label>
                    <input
                        type="number"
                        step="0.1"
                        value={conversionRate}
                        onChange={(e) => setConversionRate(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Avg Order Value ($)
                        <InfoTooltip content="The average dollar amount spent each time a customer places an order." />
                    </label>
                    <input
                        type="number"
                        value={aov}
                        onChange={(e) => setAov(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Profit Margin (%)
                        <InfoTooltip content="Your gross profit margin (Revenue - COGS) before ad spend. Used to calculate Net Profit." />
                    </label>
                    <input
                        type="number"
                        value={profitMargin}
                        onChange={(e) => setProfitMargin(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className={`rounded-3xl p-8 text-white space-y-8 shadow-2xl relative overflow-hidden flex flex-col justify-center transition-colors duration-500 ${
            (results?.profit || 0) > 0 ? "bg-emerald-900 shadow-emerald-900/20" : "bg-red-900 shadow-red-900/20"
        }`}>
             <div className="absolute top-0 right-0 p-6 opacity-10">
                <BarChart3 className="w-48 h-48 text-white" />
            </div>

            <div className="relative z-10">
                <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Projected ROAS</p>
                <h3 className="text-5xl font-serif font-bold text-white flex items-center gap-3">
                    {results?.roas.toFixed(2)}x
                </h3>
                <p className={`text-sm mt-2 ${results?.roas && results.roas >= (results.breakEvenRoas || 0) ? "text-emerald-300" : "text-red-300"}`}>
                    {results?.roas && results.roas >= (results.breakEvenRoas || 0) 
                        ? `Profitable (Break-even is ${results.breakEvenRoas.toFixed(2)}x)` 
                        : `Unprofitable (Need ${results?.breakEvenRoas.toFixed(2)}x to break even)`}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Total Revenue</p>
                    <p className="text-xl font-bold text-white">
                        ${results?.revenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Net Profit</p>
                    <p className={`text-xl font-bold ${(results?.profit || 0) > 0 ? "text-emerald-300" : "text-red-300"}`}>
                        ${results?.profit.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                </div>
            </div>

            <div className="relative z-10 bg-black/20 rounded-xl p-4 backdrop-blur-sm space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-white/70">Projected Traffic</span>
                    <span className="font-bold text-white">{results?.traffic.toLocaleString(undefined, { maximumFractionDigits: 0 })} Clicks</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-white/70">Conversions</span>
                    <span className="font-bold text-white">{results?.conversions.toLocaleString(undefined, { maximumFractionDigits: 0 })} Sales</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-white/70">Cost Per Acq (CPA)</span>
                    <span className="font-bold text-white">${results?.cpa.toFixed(2)}</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
