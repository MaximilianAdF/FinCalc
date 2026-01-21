"use client";

import { useState, useMemo, useEffect } from "react";
import { DollarSign, TrendingUp, Palmtree, Hourglass, ArrowRight } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function CoastFireCalculator() {
  // Inputs
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retirementAge, setRetirementAge] = useState<number>(60);
  const [annualSpend, setAnnualSpend] = useState<number>(60000);
  const [currentPortfolio, setCurrentPortfolio] = useState<number>(100000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(2000); // For time to Coast
  const [expectedReturn, setExpectedReturn] = useState<number>(7.0); // Real return (after inflation)
  const [swr, setSwr] = useState<number>(4.0); // Safe Withdrawal Rate

  // Load saved state on mount
  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_latest_Coast FIRE Simulator");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.currentAge) setCurrentAge(Number(data.currentAge));
        if (data.retirementAge) setRetirementAge(Number(data.retirementAge));
        if (data.annualSpend) setAnnualSpend(Number(data.annualSpend));
        if (data.currentPortfolio) setCurrentPortfolio(Number(data.currentPortfolio));
        if (data.monthlyContribution) setMonthlyContribution(Number(data.monthlyContribution));
        if (data.expectedReturn) setExpectedReturn(Number(data.expectedReturn));
        if (data.swr) setSwr(Number(data.swr));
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
    // 1. Calculate Full FIRE Number
    const fireNumber = annualSpend / (swr / 100);

    // 2. Calculate Coast FIRE Number (The amount needed TODAY)
    const yearsToGrowth = Math.max(0, retirementAge - currentAge);
    const rateDecimal = expectedReturn / 100;
    const coastFireNumber = fireNumber / Math.pow(1 + rateDecimal, yearsToGrowth);

    // 3. Status Check
    const isCoasting = currentPortfolio >= coastFireNumber;
    const surplus = currentPortfolio - coastFireNumber;

    // 4. Time to Coast FIRE
    let age = currentAge;
    let balance = currentPortfolio;
    let yearsToReachCoast = 0;
    let foundCoastAge = currentAge;

    while (age < 100) {
      const yearsRemaining = Math.max(0, retirementAge - age);
      const projectedValue = balance * Math.pow(1 + rateDecimal, yearsRemaining);
      
      if (projectedValue >= fireNumber) {
        foundCoastAge = age;
        break;
      }

      balance = balance * (1 + rateDecimal) + (monthlyContribution * 12);
      age++;
      yearsToReachCoast++;
    }

    // 5. Projected Portfolio at Retirement (if you stop saving NOW)
    const coastingPortfolioAtRetirement = currentPortfolio * Math.pow(1 + rateDecimal, yearsToGrowth);

    return {
      fireNumber,
      coastFireNumber,
      isCoasting,
      surplus,
      foundCoastAge,
      yearsToReachCoast,
      coastingPortfolioAtRetirement
    };
  }, [currentAge, retirementAge, annualSpend, currentPortfolio, monthlyContribution, expectedReturn, swr]);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Column: Inputs (5 cols) */}
        <div className="xl:col-span-5 space-y-8">
          
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <Hourglass className="w-5 h-5 text-emerald-500" />
              Timeline & Goals
            </h3>
            
            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Current Age</label>
                        <input
                            type="number"
                            value={currentAge}
                            onChange={(e) => setCurrentAge(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Retirement Age</label>
                        <input
                            type="number"
                            value={retirementAge}
                            onChange={(e) => setRetirementAge(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Annual Retirement Spend
                        <InfoTooltip content="How much you need per year in retirement (in today's dollars)." />
                    </label>
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={annualSpend}
                            onChange={(e) => setAnnualSpend(Number(e.target.value))}
                            className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <DollarSign className="w-5 h-5 text-emerald-500" />
              Portfolio Details
            </h3>
            
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Current Invested Assets</label>
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={currentPortfolio}
                            onChange={(e) => setCurrentPortfolio(Number(e.target.value))}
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
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Real Return (%)</label>
                        <input
                            type="number"
                            step="0.1"
                            value={expectedReturn}
                            onChange={(e) => setExpectedReturn(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">SWR (%)</label>
                        <input
                            type="number"
                            step="0.1"
                            value={swr}
                            onChange={(e) => setSwr(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                </div>
            </div>
          </section>
        </div>

        {/* Right Column: Results (7 cols) */}
        <div className="xl:col-span-7 space-y-8">
            
            {/* Status Card */}
            <div className={`rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden transition-all duration-500 ${
                results.isCoasting 
                ? "bg-emerald-600 shadow-emerald-500/30" 
                : "bg-blue-600 shadow-blue-500/30"
            }`}>
                <div className="absolute top-0 right-0 p-6 opacity-20"><Palmtree className="w-40 h-40 text-white" /></div>
                
                <div className="relative z-10">
                    {results.isCoasting ? (
                        <>
                            <div className="inline-flex items-center gap-2 bg-emerald-500/50 backdrop-blur-md px-4 py-2 rounded-full mb-4 border border-emerald-400/30">
                                <span className="text-sm font-bold tracking-wide uppercase">Status: Coasting 🚀</span>
                            </div>
                            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight mb-4">
                                You are Coast FIRE!
                            </h3>
                            <p className="text-emerald-100 text-lg leading-relaxed max-w-lg">
                                Congratulations! If you never saved another dime, your current portfolio of <strong>{formatCurrency(currentPortfolio)}</strong> is projected to grow to <strong>{formatCurrency(results.coastingPortfolioAtRetirement)}</strong> by age {retirementAge}, fully covering your retirement needs.
                            </p>
                        </>
                    ) : (
                        <>
                            <div className="inline-flex items-center gap-2 bg-blue-500/50 backdrop-blur-md px-4 py-2 rounded-full mb-4 border border-blue-400/30">
                                <span className="text-sm font-bold tracking-wide uppercase">Status: Accumulating</span>
                            </div>
                            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight mb-4">
                                Keep Pushing!
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                                <div>
                                    <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Coast FIRE Number</p>
                                    <p className="text-3xl font-bold">{formatCurrency(results.coastFireNumber)}</p>
                                    <p className="text-blue-200 text-xs mt-1">Needed Today</p>
                                </div>
                                <div>
                                    <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Gap to Close</p>
                                    <p className="text-3xl font-bold">{formatCurrency(Math.abs(results.surplus))}</p>
                                    <p className="text-blue-200 text-xs mt-1">Remaining</p>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Path to Coast Card */}
            {!results.isCoasting && (
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2">
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-emerald-500" />
                            Your Path to Freedom
                        </h4>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                            At your current saving rate of <strong>{formatCurrency(monthlyContribution)}/mo</strong>, you will reach Coast FIRE at:
                        </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                        <p className="text-5xl font-serif font-bold text-slate-900 dark:text-white">
                            Age {results.foundCoastAge}
                        </p>
                        <p className="text-emerald-600 font-bold text-sm mt-1">
                            in {results.yearsToReachCoast} years
                        </p>
                    </div>
                </div>
            )}

            {/* The Numbers Breakdown */}
            <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider">The Math Behind The Magic</h4>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-1">
                        <p className="text-xs text-slate-500 uppercase font-bold">1. Full FIRE Goal</p>
                        <p className="text-xl font-bold text-slate-900 dark:text-white">{formatCurrency(results.fireNumber)}</p>
                        <p className="text-xs text-slate-400">At Age {retirementAge}</p>
                    </div>
                    <div className="flex justify-center items-center opacity-20 hidden md:flex">
                        <ArrowRight className="w-6 h-6" />
                    </div>
                    <div className="space-y-1 md:text-right">
                        <p className="text-xs text-slate-500 uppercase font-bold">2. Compound Growth</p>
                        <p className="text-xl font-bold text-emerald-600">{expectedReturn}%</p>
                        <p className="text-xs text-slate-400">For {Math.max(0, retirementAge - currentAge)} Years</p>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}