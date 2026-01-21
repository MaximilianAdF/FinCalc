"use client";

import { useState, useMemo, useEffect } from "react";
import { Rocket, Flame, TrendingDown, Calendar } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function StartupRunwayCalculator() {
  // Inputs
  const [currentCash, setCurrentCash] = useState<number>(500000);
  const [monthlyBurn, setMonthlyBurn] = useState<number>(40000);
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(10000);
  const [revenueGrowthRate, setRevenueGrowthRate] = useState<number>(10); // % per month
  const [expenseGrowthRate, setExpenseGrowthRate] = useState<number>(2); // % per month

  // Load saved state
  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_latest_Startup Runway");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.currentCash) setCurrentCash(Number(data.currentCash));
        if (data.monthlyBurn) setMonthlyBurn(Number(data.monthlyBurn));
        if (data.monthlyRevenue) setMonthlyRevenue(Number(data.monthlyRevenue));
        if (data.revenueGrowthRate) setRevenueGrowthRate(Number(data.revenueGrowthRate));
        if (data.expenseGrowthRate) setExpenseGrowthRate(Number(data.expenseGrowthRate));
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
    let cash = currentCash;
    let revenue = monthlyRevenue;
    let expenses = monthlyBurn;
    let months = 0;
    let profitabilityMonth = -1;
    let isProfitable = false;

    // Simulate month by month
    while (cash > 0 && months < 60) { // Cap at 5 years
        const netBurn = expenses - revenue;
        
        if (netBurn <= 0 && !isProfitable) {
            isProfitable = true;
            profitabilityMonth = months;
        }

        cash -= netBurn; // If netBurn is negative (profit), cash increases
        
        // Growth for next month
        revenue = revenue * (1 + revenueGrowthRate / 100);
        expenses = expenses * (1 + expenseGrowthRate / 100);
        months++;
    }

    const survivalMonths = months === 60 && cash > 0 ? "60+" : months;
    const defaultZeroDate = new Date(); // Fallback date
    
    const deathDate = survivalMonths !== "60+" 
        ? new Date(new Date().setMonth(new Date().getMonth() + (typeof survivalMonths === 'number' ? survivalMonths : 0))).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        : "Indefinite";

    const profitDate = profitabilityMonth > -1
        ? new Date(new Date().setMonth(new Date().getMonth() + profitabilityMonth)).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        : "Not within 5 years";

    return {
      survivalMonths,
      deathDate,
      profitabilityMonth,
      profitDate,
      isProfitable,
      finalCash: cash
    };
  }, [currentCash, monthlyBurn, monthlyRevenue, revenueGrowthRate, expenseGrowthRate]);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-5 space-y-8">
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <Rocket className="w-5 h-5 text-emerald-500" />
              Financials
            </h3>
            
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Cash in Bank</label>
                    <input
                        type="number"
                        value={currentCash}
                        onChange={(e) => setCurrentCash(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Monthly Burn (Exp)</label>
                        <input
                            type="number"
                            value={monthlyBurn}
                            onChange={(e) => setMonthlyBurn(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Current MRR</label>
                        <input
                            type="number"
                            value={monthlyRevenue}
                            onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Exp. Growth (%/mo)</label>
                        <input
                            type="number"
                            value={expenseGrowthRate}
                            onChange={(e) => setExpenseGrowthRate(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Rev. Growth (%/mo)</label>
                        <input
                            type="number"
                            value={revenueGrowthRate}
                            onChange={(e) => setRevenueGrowthRate(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                        />
                    </div>
                </div>
            </div>
          </section>
        </div>

        <div className="xl:col-span-7 space-y-8">
            <div className={`rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden transition-colors duration-500 ${
                typeof results.survivalMonths === 'number' && results.survivalMonths < 6 ? "bg-red-600 shadow-red-500/30" :
                typeof results.survivalMonths === 'number' && results.survivalMonths < 12 ? "bg-amber-500 shadow-amber-500/30" :
                "bg-emerald-600 shadow-emerald-500/30"
            }`}>
                <div className="absolute top-0 right-0 p-6 opacity-20"><Flame className="w-40 h-40 text-white" /></div>
                
                <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Runway Remaining</p>
                    <h3 className="text-6xl font-serif font-bold text-white tracking-tighter mb-4">
                        {results.survivalMonths} Months
                    </h3>
                    <p className="text-white/90 text-lg">
                        Zero Date: <strong>{results.deathDate}</strong>
                    </p>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4 text-slate-900 dark:text-white font-bold">
                    <TrendingDown className="w-5 h-5 text-emerald-500" />
                    <span>Path to Profitability</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Ramen Profitable By:</span>
                    <span className={`font-bold ${results.isProfitable ? "text-emerald-600" : "text-red-500"}`}>
                        {results.profitDate}
                    </span>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
