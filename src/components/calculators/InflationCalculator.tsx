"use client";

import { useState, useEffect } from "react";
import { TrendingUp } from "lucide-react";

export function InflationCalculator() {
  const [amount, setAmount] = useState<number>(1000);
  const [rate, setRate] = useState<number>(3.5);
  const [years, setYears] = useState<number>(10);
  const [results, setResults] = useState<{
    futureCost: number;
    purchasingPower: number;
    lossValue: number;
  } | null>(null);

  useEffect(() => {
    calculate();
  }, [amount, rate, years]);

  const calculate = () => {
    // Formula: Future Cost = Present Cost * (1 + rate)^years
    const futureCost = amount * Math.pow(1 + rate / 100, years);
    
    // Formula: Purchasing Power = Amount / (1 + rate)^years
    const purchasingPower = amount / Math.pow(1 + rate / 100, years);

    setResults({
      futureCost,
      purchasingPower,
      lossValue: amount - purchasingPower,
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
              Current Amount ($)
            </label>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none shadow-sm"
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <span className="text-slate-400 font-bold">$</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
              Annual Inflation Rate (%)
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none shadow-sm"
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <span className="text-slate-400 font-bold">%</span>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Historical avg is ~3.2%. Recent years have seen 7%+.
            </p>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
              Time Period (Years)
            </label>
            <div className="relative">
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none shadow-sm"
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <span className="text-slate-400 font-bold">Yrs</span>
              </div>
            </div>
            <input 
                type="range" 
                min="1" 
                max="50" 
                value={years} 
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-emerald-500"
            />
          </div>
        </div>

        {/* Results */}
        <div className="bg-slate-900 rounded-2xl p-8 text-white space-y-8 shadow-2xl shadow-slate-900/20 relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <TrendingUp className="w-32 h-32 text-emerald-500" />
            </div>

            <div className="relative z-10 space-y-2">
                <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">Future Cost</p>
                <p className="text-4xl font-serif font-bold text-white">
                    ${results?.futureCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
                <p className="text-sm text-slate-400">
                    To buy what costs ${amount.toLocaleString()} today, you will need this amount in {years} years.
                </p>
            </div>

            <div className="h-px bg-slate-800 relative z-10"></div>

            <div className="relative z-10 space-y-2">
                <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">Purchasing Power</p>
                <p className="text-4xl font-serif font-bold text-emerald-400">
                    ${results?.purchasingPower.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
                <p className="text-sm text-slate-400">
                    If you keep ${amount.toLocaleString()} under your mattress, it will only be worth this much in real terms.
                </p>
            </div>

            <div className="bg-white/10 rounded-xl p-4 relative z-10 backdrop-blur-sm mt-auto">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-300">Total Value Lost</span>
                    <span className="font-bold text-red-400">-${results?.lossValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}