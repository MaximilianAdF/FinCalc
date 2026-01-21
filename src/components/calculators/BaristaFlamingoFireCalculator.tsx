"use client";

import { useState, useMemo, useEffect } from "react";
import { Coffee, Bird, DollarSign, Briefcase } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function BaristaFlamingoCalculator() {
  // Inputs: General FIRE
  const [annualExpenses, setAnnualExpenses] = useState<number>(60000);
  const [swr, setSwr] = useState<number>(4.0); // Safe Withdrawal Rate
  const [currentPortfolio, setCurrentPortfolio] = useState<number>(150000);
  const [annualSavings, setAnnualSavings] = useState<number>(25000);
  const [expectedReturn, setExpectedReturn] = useState<number>(7.0); // Real return

  // Inputs: Barista Specific
  const [baristaIncome, setBaristaIncome] = useState<number>(30000); // How much you'll earn in semi-retirement

  // Load saved state on mount
  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_latest_Barista & Flamingo FIRE");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.annualExpenses) setAnnualExpenses(Number(data.annualExpenses));
        if (data.swr) setSwr(Number(data.swr));
        if (data.currentPortfolio) setCurrentPortfolio(Number(data.currentPortfolio));
        if (data.annualSavings) setAnnualSavings(Number(data.annualSavings));
        if (data.expectedReturn) setExpectedReturn(Number(data.expectedReturn));
        if (data.baristaIncome) setBaristaIncome(Number(data.baristaIncome));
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
    // 1. Traditional FIRE Math
    const fireNumber = annualExpenses / (swr / 100);

    // 2. Flamingo FIRE Math (Reach 50%, then coast)
    const flamingoNumber = fireNumber / 2;

    // 3. Barista FIRE Math
    // Amount needed to cover the gap between Expenses and Barista Income
    const shortfall = Math.max(0, annualExpenses - baristaIncome);
    const baristaNumber = shortfall / (swr / 100);

    // 4. Calculations for Time to Reach
    const calculateYears = (target: number, principal: number, annualContribution: number, rate: number) => {
      if (principal >= target) return 0;
      let balance = principal;
      let years = 0;
      const r = rate / 100;
      
      while (balance < target && years < 100) {
        balance = balance * (1 + r) + annualContribution;
        years++;
      }
      return years;
    };

    const yearsToFlamingo = calculateYears(flamingoNumber, currentPortfolio, annualSavings, expectedReturn);
    const yearsToBarista = calculateYears(baristaNumber, currentPortfolio, annualSavings, expectedReturn);
    const yearsToFire = calculateYears(fireNumber, currentPortfolio, annualSavings, expectedReturn);

    // Flamingo Coast Duration (Time for Flamingo Number to double to Full FIRE without contributions)
    const flamingoCoastYears = expectedReturn > 0 ? Math.log(2) / Math.log(1 + expectedReturn / 100) : 0;

    return {
      fireNumber,
      flamingoNumber,
      baristaNumber,
      shortfall,
      yearsToFlamingo,
      yearsToBarista,
      yearsToFire,
      flamingoCoastYears
    };
  }, [annualExpenses, swr, currentPortfolio, annualSavings, expectedReturn, baristaIncome]);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Column: Inputs (5 cols) */}
        <div className="xl:col-span-5 space-y-8">
          
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <DollarSign className="w-5 h-5 text-emerald-500" />
              Your Numbers
            </h3>
            
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Target Annual Spend</label>
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={annualExpenses}
                            onChange={(e) => setAnnualExpenses(Number(e.target.value))}
                            className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Current Portfolio</label>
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
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Annual Savings Rate</label>
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={annualSavings}
                            onChange={(e) => setAnnualSavings(Number(e.target.value))}
                            className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Exp. Return (%)</label>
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

          <section className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-amber-900 dark:text-amber-100 flex items-center gap-2 mb-4">
              <Coffee className="w-5 h-5 text-amber-600" />
              Barista Mode Inputs
            </h3>
            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Projected Barista Income
                    <InfoTooltip content="How much you will earn annually from a low-stress, part-time job." />
                </label>
                <div className="relative">
                    <span className="absolute left-3 top-3 text-slate-400">$</span>
                    <input
                        type="number"
                        value={baristaIncome}
                        onChange={(e) => setBaristaIncome(Number(e.target.value))}
                        className="block w-full pl-8 pr-4 py-3 rounded-xl border border-amber-200 bg-white text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 dark:bg-slate-900 dark:border-amber-800 dark:text-white font-bold"
                    />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                    This income reduces the portfolio needed to cover expenses.
                </p>
            </div>
          </section>

        </div>

        {/* Right Column: Results (7 cols) */}
        <div className="xl:col-span-7 space-y-8">
            
            {/* Strategy Comparison Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Flamingo FIRE Card */}
                <div className="bg-pink-50 dark:bg-pink-900/10 border border-pink-100 dark:border-pink-800 rounded-3xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 text-pink-600"><Bird className="w-24 h-24" /></div>
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Flamingo FIRE</span>
                        </div>
                        <h4 className="text-3xl font-serif font-bold text-pink-900 dark:text-pink-50 mb-1">
                            {formatCurrency(results.flamingoNumber)}
                        </h4>
                        <p className="text-sm text-pink-800/70 dark:text-pink-200/70 font-medium mb-6">
                            Target Portfolio (50% of FIRE)
                        </p>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-600 dark:text-slate-400">Time to Reach</span>
                                <span className="font-bold text-slate-900 dark:text-white">{results.yearsToFlamingo} Years</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-600 dark:text-slate-400">Then Coast For</span>
                                <span className="font-bold text-slate-900 dark:text-white">~{Math.round(results.flamingoCoastYears)} Years</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Barista FIRE Card */}
                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800 rounded-3xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 text-amber-600"><Coffee className="w-24 h-24" /></div>
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Barista FIRE</span>
                        </div>
                        <h4 className="text-3xl font-serif font-bold text-amber-900 dark:text-amber-50 mb-1">
                            {formatCurrency(results.baristaNumber)}
                        </h4>
                        <p className="text-sm text-amber-800/70 dark:text-amber-200/70 font-medium mb-6">
                            Target Portfolio (Gap Cover)
                        </p>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-600 dark:text-slate-400">Time to Reach</span>
                                <span className="font-bold text-slate-900 dark:text-white">{results.yearsToBarista} Years</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-600 dark:text-slate-400">Monthly Portfolio Draw</span>
                                <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(results.shortfall / 12)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Timeline Card */}
            <div className="not-prose bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex justify-between items-end mb-6">
                        <div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Traditional FIRE Goal</p>
                            <h3 className="text-4xl font-serif font-bold text-white">{formatCurrency(results.fireNumber)}</h3>
                        </div>
                        <div className="text-right">
                            <p className="text-3xl font-bold text-emerald-400">{results.yearsToFire}</p>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Years to Full FIRE</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Timeline Visualization */}
                        <div className="relative pt-6">
                            <div className="h-2 bg-slate-800 rounded-full w-full relative">
                                {/* Markers */}
                                <div className="absolute top-1/2 -translate-y-1/2 left-0 w-4 h-4 bg-emerald-500 rounded-full border-4 border-slate-900 z-20"></div>
                                
                                {/* Flamingo Marker */}
                                <div 
                                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-pink-500 rounded-full border-4 border-slate-900 z-20 transition-all duration-500"
                                    style={{ left: `${Math.min(100, (results.flamingoNumber / results.fireNumber) * 100)}%` }}
                                >
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-pink-600 text-white text-[10px] font-bold px-2 py-1 rounded whitespace-nowrap">
                                        Flamingo ({results.yearsToFlamingo}y)
                                    </div>
                                </div>

                                {/* Barista Marker */}
                                <div 
                                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-amber-500 rounded-full border-4 border-slate-900 z-20 transition-all duration-500"
                                    style={{ left: `${Math.min(100, (results.baristaNumber / results.fireNumber) * 100)}%` }}
                                >
                                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-amber-600 text-white text-[10px] font-bold px-2 py-1 rounded whitespace-nowrap">
                                        Barista ({results.yearsToBarista}y)
                                    </div>
                                </div>

                                {/* End Marker */}
                                <div className="absolute top-1/2 -translate-y-1/2 right-0 w-4 h-4 bg-white rounded-full border-4 border-slate-900 z-20"></div>
                            </div>
                        </div>

                        <div className="bg-white/10 rounded-xl p-4 text-sm text-slate-300 leading-relaxed border border-white/10">
                            <p>
                                <strong>Analysis:</strong> You could switch to <span className="text-amber-400 font-bold">Barista FIRE</span> in <strong>{results.yearsToBarista} years</strong> by earning {formatCurrency(baristaIncome)}/yr part-time. Alternatively, reach <span className="text-pink-400 font-bold">Flamingo FIRE</span> in <strong>{results.yearsToFlamingo} years</strong>, then stop saving completely and let compound interest finish the job in ~{Math.round(results.flamingoCoastYears)} more years.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Definition Guide */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 mb-2 text-slate-900 dark:text-white font-bold">
                        <Briefcase className="w-4 h-4 text-slate-400" />
                        <span>Traditional</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                        Work full-time until you have 25x expenses. Stop working completely. 
                        <br/><strong>Goal:</strong> {formatCurrency(results.fireNumber)}
                    </p>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 mb-2 text-amber-700 dark:text-amber-400 font-bold">
                        <Coffee className="w-4 h-4" />
                        <span>Barista</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                        Retire early but keep a low-stress job for perks/cash. Portfolio covers the rest.
                        <br/><strong>Goal:</strong> {formatCurrency(results.baristaNumber)}
                    </p>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 mb-2 text-pink-700 dark:text-pink-400 font-bold">
                        <Bird className="w-4 h-4" />
                        <span>Flamingo</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                        Save 50% of goal. Then &quot;semi-retire&quot; while portfolio doubles in background.
                        <br/><strong>Goal:</strong> {formatCurrency(results.flamingoNumber)}
                    </p>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
