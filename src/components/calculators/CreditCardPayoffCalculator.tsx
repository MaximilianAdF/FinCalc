"use client";

import { useState, useEffect } from "react";
import { CreditCard, Calendar, TrendingDown, AlertTriangle } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function CreditCardPayoffCalculator() {
  // Inputs
  const [balance, setBalance] = useState<number>(5000);
  const [interestRate, setInterestRate] = useState<number>(18.9);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(150);

  // Outputs
  const [results, setResults] = useState<{
    monthsToPayoff: number;
    totalInterest: number;
    totalPaid: number;
    payoffDate: string;
    isMinPaymentWarning: boolean;
    fasterPayoffMonths?: number;
    fasterPayoffInterest?: number;
  } | null>(null);

  useEffect(() => {
    calculate();
  }, [balance, interestRate, monthlyPayment]);

  const calculate = () => {
    if (monthlyPayment <= 0) return;

    let currentBalance = balance;
    let months = 0;
    let totalInterest = 0;
    const monthlyRate = interestRate / 100 / 12;
    
    // Safety check: If payment <= first month's interest, debt is infinite
    const firstMonthInterest = balance * monthlyRate;
    if (monthlyPayment <= firstMonthInterest) {
        setResults({
            monthsToPayoff: Infinity,
            totalInterest: 0,
            totalPaid: 0,
            payoffDate: "Never",
            isMinPaymentWarning: true
        });
        return;
    }

    // Standard Amortization Loop
    while (currentBalance > 0 && months < 600) { // Cap at 50 years to prevent infinite loops
        const interest = currentBalance * monthlyRate;
        const principal = monthlyPayment - interest;
        
        totalInterest += interest;
        currentBalance -= principal;
        months++;
    }

    // Faster Scenario (+20% payment)
    let fasterBalance = balance;
    let fasterMonths = 0;
    let fasterTotalInterest = 0;
    const fasterPayment = monthlyPayment * 1.2;

    while (fasterBalance > 0 && fasterMonths < 600) {
        const interest = fasterBalance * monthlyRate;
        const principal = fasterPayment - interest;
        
        fasterTotalInterest += interest;
        fasterBalance -= principal;
        fasterMonths++;
    }

    const today = new Date();
    const payoffDateObj = new Date(today.setMonth(today.getMonth() + months));
    const payoffDate = payoffDateObj.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    setResults({
        monthsToPayoff: months,
        totalInterest,
        totalPaid: balance + totalInterest,
        payoffDate,
        isMinPaymentWarning: false,
        fasterPayoffMonths: fasterMonths,
        fasterPayoffInterest: fasterTotalInterest
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-8">
          
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-500" />
                Debt Details
            </h3>
            
            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Current Balance ($)
                    <InfoTooltip content="The total amount you currently owe on the card." />
                </label>
                <input
                    type="number"
                    value={balance}
                    onChange={(e) => setBalance(Number(e.target.value))}
                    className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                />
            </div>

            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Interest Rate (APR %)
                    <InfoTooltip content="The Annual Percentage Rate found on your credit card statement. Avg is ~20%." />
                </label>
                <input
                    type="number"
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                />
            </div>

            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Planned Monthly Payment ($)
                    <InfoTooltip content="How much can you afford to pay each month? Must be more than the interest accrued." />
                </label>
                <input
                    type="number"
                    value={monthlyPayment}
                    onChange={(e) => setMonthlyPayment(Number(e.target.value))}
                    className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className={`rounded-3xl p-8 text-white space-y-8 shadow-2xl relative overflow-hidden flex flex-col justify-center transition-colors duration-500 ${results?.isMinPaymentWarning ? "bg-red-900 shadow-red-900/20" : "bg-emerald-900 shadow-emerald-900/20"}`}>
             <div className="absolute top-0 right-0 p-6 opacity-10">
                <Calendar className="w-48 h-48 text-white" />
            </div>

            {results?.isMinPaymentWarning ? (
                <div className="relative z-10 text-center space-y-4">
                    <AlertTriangle className="w-16 h-16 text-red-400 mx-auto" />
                    <h3 className="text-3xl font-serif font-bold text-white">Payment Too Low</h3>
                    <p className="text-red-200">
                        Your payment of ${monthlyPayment} is less than the monthly interest. Your balance will never decrease.
                    </p>
                </div>
            ) : (
                <>
                    <div className="relative z-10">
                        <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Debt Free Date</p>
                        <h3 className="text-5xl font-serif font-bold text-white flex items-center gap-3">
                            {results?.payoffDate}
                        </h3>
                        <p className="text-white/80 text-sm mt-2">
                            {results?.monthsToPayoff && results.monthsToPayoff < 12 
                                ? `${results.monthsToPayoff} months` 
                                : `${Math.floor((results?.monthsToPayoff || 0) / 12)} years, ${(results?.monthsToPayoff || 0) % 12} months`}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 relative z-10">
                        <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                            <p className="text-xs text-white/70 uppercase font-bold mb-1">Total Interest</p>
                            <p className="text-xl font-bold text-red-300">
                                ${results?.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                            </p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                            <p className="text-xs text-white/70 uppercase font-bold mb-1">Total Paid</p>
                            <p className="text-xl font-bold text-white">
                                ${results?.totalPaid.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10 bg-black/20 rounded-xl p-4 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-2">
                            <TrendingDown className="w-5 h-5 text-emerald-400" />
                            <span className="font-bold text-white">Power Move</span>
                        </div>
                        <p className="text-xs text-white/80 leading-relaxed">
                            Pay <strong>${(monthlyPayment * 0.2).toFixed(0)} more</strong> per month to be debt-free {results?.monthsToPayoff && results?.fasterPayoffMonths ? results.monthsToPayoff - results.fasterPayoffMonths : 0} months sooner and save <strong>${results?.totalInterest && results?.fasterPayoffInterest ? (results.totalInterest - results.fasterPayoffInterest).toFixed(0) : 0}</strong> in interest.
                        </p>
                    </div>
                </>
            )}
        </div>
      </div>
    </div>
  );
}
