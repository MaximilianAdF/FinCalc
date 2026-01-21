"use client";

import { useState, useMemo, useEffect } from "react";
import { Home, Hammer, ArrowRightLeft, DollarSign, Repeat } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function BrrrrCalculator() {
  // Inputs: Buy & Rehab
  const [purchasePrice, setPurchasePrice] = useState<number>(100000);
  const [rehabCost, setRehabCost] = useState<number>(40000);
  const [closingCosts, setClosingCosts] = useState<number>(3000);

  // Inputs: Refinance
  const [arv, setArv] = useState<number>(200000);
  const [refinanceLtv, setRefinanceLtv] = useState<number>(75);
  const [interestRate, setInterestRate] = useState<number>(7.0);
  const [loanTerm, setLoanTerm] = useState<number>(30);

  // Inputs: Rent
  const [monthlyRent, setMonthlyRent] = useState<number>(2200);
  const [monthlyExpenses, setMonthlyExpenses] = useState<number>(500);

  // Load saved state on mount
  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_latest_BRRRR Strategy");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.purchasePrice) setPurchasePrice(Number(data.purchasePrice));
        if (data.rehabCost) setRehabCost(Number(data.rehabCost));
        if (data.closingCosts) setClosingCosts(Number(data.closingCosts));
        if (data.arv) setArv(Number(data.arv));
        if (data.refinanceLtv) setRefinanceLtv(Number(data.refinanceLtv));
        if (data.interestRate) setInterestRate(Number(data.interestRate));
        if (data.loanTerm) setLoanTerm(Number(data.loanTerm));
        if (data.monthlyRent) setMonthlyRent(Number(data.monthlyRent));
        if (data.monthlyExpenses) setMonthlyExpenses(Number(data.monthlyExpenses));
      } catch (e) {
        console.error("Failed to load saved state", e);
      }
    }
  }, []);

  const formatNumber = (val: number) => {
    return Math.round(val).toLocaleString("en-US");
  };

  const results = useMemo(() => {
    const totalAllIn = purchasePrice + rehabCost + closingCosts;
    const newLoanAmount = arv * (refinanceLtv / 100);
    const cashLeftInDeal = totalAllIn - newLoanAmount;

    const monthlyRate = Math.max(0, interestRate) / 100 / 12;
    const numberOfPayments = Math.max(1, loanTerm) * 12;
    
    let monthlyMortgage = 0;
    if (monthlyRate > 0) {
        monthlyMortgage = newLoanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    } else {
        monthlyMortgage = newLoanAmount / numberOfPayments;
    }

    const totalMonthlyCost = monthlyExpenses + monthlyMortgage;
    const monthlyCashFlow = monthlyRent - totalMonthlyCost;
    const annualCashFlow = monthlyCashFlow * 12;

    let roi = 0;
    let isInfinite = false;

    if (cashLeftInDeal <= 0) {
        isInfinite = true;
    } else {
        roi = (annualCashFlow / cashLeftInDeal) * 100;
    }

    return {
      totalAllIn,
      newLoanAmount,
      cashLeftInDeal,
      monthlyMortgage,
      totalMonthlyCost,
      monthlyCashFlow,
      roi,
      isInfinite
    };
  }, [purchasePrice, rehabCost, closingCosts, arv, refinanceLtv, interestRate, loanTerm, monthlyRent, monthlyExpenses]);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="space-y-8">
          {/* Section 1: Buy & Rehab */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Hammer className="w-5 h-5 text-emerald-500" />
                Step 1 & 2: Buy & Rehab
            </h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Purchase Price ($)</label>
                    <input
                        type="number"
                        value={purchasePrice}
                        onChange={(e) => setPurchasePrice(Math.max(0, Number(e.target.value)))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Rehab Budget ($)
                        <InfoTooltip content="Include labor, materials, permits, and a 10-15% contingency." />
                    </label>
                    <input
                        type="number"
                        value={rehabCost}
                        onChange={(e) => setRehabCost(Math.max(0, Number(e.target.value)))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Closing Costs ($)</label>
                <input
                    type="number"
                    value={closingCosts}
                    onChange={(e) => setClosingCosts(Math.max(0, Number(e.target.value)))}
                    className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                />
            </div>
          </div>

          {/* Section 2: Refinance */}
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-emerald-500" />
                Step 3: Refinance
            </h3>
            <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">After Repair Value (ARV)</label>
                <input
                    type="number"
                    value={arv}
                    onChange={(e) => setArv(Math.max(0, Number(e.target.value)))}
                    className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                />
            </div>
            <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-500">Max LTV (%)</label>
                    <input
                        type="number"
                        value={refinanceLtv}
                        onChange={(e) => setRefinanceLtv(Math.max(0, Math.min(100, Number(e.target.value))))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-500">Rate (%)</label>
                    <input
                        type="number"
                        value={interestRate}
                        step="0.1"
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-500">Term</label>
                    <input
                        type="number"
                        value={loanTerm}
                        onChange={(e) => setLoanTerm(Math.max(1, Number(e.target.value)))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                    />
                </div>
            </div>
          </div>

          {/* Section 3: Rent */}
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-500" />
                Step 4: Rent
            </h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-500">Monthly Rent ($)</label>
                    <input
                        type="number"
                        value={monthlyRent}
                        onChange={(e) => setMonthlyRent(Math.max(0, Number(e.target.value)))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-500">Op. Expenses ($)</label>
                    <input
                        type="number"
                        value={monthlyExpenses}
                        onChange={(e) => setMonthlyExpenses(Math.max(0, Number(e.target.value)))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                    />
                </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
            <div className={`rounded-3xl p-8 text-white space-y-6 shadow-2xl relative overflow-hidden transition-colors duration-500 ${
                results?.isInfinite ? "bg-emerald-900 shadow-emerald-900/20" : 
                (results?.cashLeftInDeal || 0) < 10000 ? "bg-emerald-800 shadow-emerald-900/20" :
                "bg-slate-900 shadow-slate-900/20"
            }`}>
                <div className="absolute top-0 right-0 p-6 opacity-10"><Repeat className="w-48 h-48 text-white" /></div>
                <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">Cash Left In Deal</p>
                    <h3 className="text-5xl font-serif font-bold text-white tracking-tighter">
                        {results?.cashLeftInDeal && results.cashLeftInDeal <= 0 
                            ? "+$" + formatNumber(Math.abs(results.cashLeftInDeal)) + " (Cash Out)" 
                            : "$" + formatNumber(results?.cashLeftInDeal || 0)}
                    </h3>
                    <p className="text-white/80 font-medium mt-2">
                        {results?.isInfinite ? "🚀 Infinite Return!" : `You have $${formatNumber(results?.cashLeftInDeal || 0)} trapped in the deal.`}
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-4 relative z-10">
                    <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                        <p className="text-xs text-white/70 uppercase font-bold mb-1">Monthly Cash Flow</p>
                        <p className={`text-xl font-bold ${(results?.monthlyCashFlow || 0) > 0 ? "text-white" : "text-red-300"}`}>
                            ${formatNumber(results?.monthlyCashFlow || 0)}
                        </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                        <p className="text-xs text-white/70 uppercase font-bold mb-1">Cash on Cash ROI</p>
                        <p className="text-xl font-bold text-white">
                            {results?.isInfinite ? "∞% (Infinite)" : (Math.round(results?.roi || 0) + "%")}
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <Home className="w-4 h-4 text-emerald-500" />
                    Deal Analysis (Rounded)
                </h4>
                <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Total All-In Cost</span>
                        <span className="font-bold text-slate-900 dark:text-white">${formatNumber(results?.totalAllIn || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">New Loan Amount</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">${formatNumber(results?.newLoanAmount || 0)}</span>
                    </div>
                    <div className="h-px bg-slate-300 dark:bg-slate-600 my-2"></div>
                    <div className="flex justify-between font-bold">
                        <span className="text-slate-600 dark:text-slate-400">Total Monthly Cost</span>
                        <span className="text-red-500">-${formatNumber(results?.totalMonthlyCost || 0)}</span>
                    </div>
                    <div className="flex justify-between pl-4 text-slate-500">
                        <span>Operating (Tax/Ins/Maint)</span>
                        <span>-${formatNumber(monthlyExpenses)}</span>
                    </div>
                    <div className="flex justify-between pl-4 text-slate-500">
                        <span>New Mortgage (P&I)</span>
                        <span>-${formatNumber(results?.monthlyMortgage || 0)}</span>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
