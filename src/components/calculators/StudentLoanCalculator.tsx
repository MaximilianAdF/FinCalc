"use client";

import { useState, useEffect } from "react";
import { GraduationCap, Landmark, TrendingDown, DollarSign } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function StudentLoanCalculator() {
  // Inputs
  const [loanBalance, setLoanBalance] = useState<number>(50000);
  const [interestRate, setInterestRate] = useState<number>(6.0);
  const [agi, setAgi] = useState<number>(60000);
  const [familySize, setFamilySize] = useState<number>(1);
  const [loanType, setLoanType] = useState<"undergrad" | "grad" | "mixed">("undergrad");
  
  // Outputs
  const [results, setResults] = useState<{
    monthlyPaymentSAVE: number;
    standardPayment: number;
    totalPaidPSLF: number;
    forgivenAmountPSLF: number;
    totalPaidStandard: number;
    savingsPSLF: number;
  } | null>(null);

  useEffect(() => {
    calculate();
  }, [loanBalance, interestRate, agi, familySize, loanType]);

  const calculate = () => {
    // 2024/2025 Poverty Guidelines (Contiguous 48) - Estimated
    const povertyLineBase = 15060;
    const povertyLinePerPerson = 5380;
    const povertyLine = povertyLineBase + (povertyLinePerPerson * (familySize - 1));
    
    // Discretionary Income for SAVE = AGI - (225% of Poverty Line)
    const discretionaryIncome = Math.max(0, agi - (2.25 * povertyLine));
    
    // Payment Calculation
    let paymentRate = 0.05; // 5% for undergrad
    if (loanType === "grad") paymentRate = 0.10;
    else if (loanType === "mixed") paymentRate = 0.075; // Weighted avg estimation

    const annualPaymentSAVE = discretionaryIncome * paymentRate;
    const monthlyPaymentSAVE = annualPaymentSAVE / 12;

    // Standard 10-Year Plan Calculation
    const r = interestRate / 100 / 12;
    const n = 120; // 10 years
    let standardPayment = 0;
    if (r === 0) standardPayment = loanBalance / n;
    else standardPayment = (loanBalance * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    // PSLF Projection (Simple: Assuming income grows 3% annually, poverty line grows 2.5%)
    // PSLF requires 120 payments.
    
    let totalPaidPSLF = 0;
    let currentIncome = agi;
    let currentPovertyLine = povertyLine;
    
    for (let i = 1; i <= 10; i++) {
        // Recalculate payment for each year
        const annualDiscIncome = Math.max(0, currentIncome - (2.25 * currentPovertyLine));
        const yearlyPay = annualDiscIncome * paymentRate;
        totalPaidPSLF += yearlyPay;

        // Inflate for next year
        currentIncome *= 1.03;
        currentPovertyLine *= 1.025;
    }

    const totalPaidStandard = standardPayment * 120;
    
    // Forgiveness: Whatever is left of the original balance + interest?
    // Actually, under SAVE, interest doesn't accrue if payment covers it.
    // If payment < interest, balance stays same.
    // If payment > interest, balance goes down.
    // This is complex to model perfectly without an amortization table for the SAVE plan.
    // Simplified: Forgiveness = Total Standard Cost (Projected) - Total Paid on SAVE? 
    // No, Forgiveness = Remaining Balance at year 10.
    
    // Let's model the balance tracking for SAVE to get accurate forgiveness
    let currentBalance = loanBalance;
    let simIncome = agi;
    let simPoverty = povertyLine;
    let totalPaidSim = 0;

    for (let m = 1; m <= 120; m++) {
        const monthlyInterest = currentBalance * (interestRate / 100 / 12);
        
        // Annual income adjusted monthly? No, usually recertified annually.
        // Let's adjust income every 12 months.
        if (m % 12 === 1 && m > 1) {
            simIncome *= 1.03;
            simPoverty *= 1.025;
        }

        const discInc = Math.max(0, simIncome - (2.25 * simPoverty));
        const monthlyPay = (discInc * paymentRate) / 12;
        
        totalPaidSim += monthlyPay;

        // SAVE Interest Benefit:
        // If Payment < Interest, Interest is waived. Balance does NOT grow.
        // If Payment > Interest, Excess goes to principal.
        if (monthlyPay < monthlyInterest) {
            // Interest waived, balance stays same (interest doesn't capitalize)
        } else {
            currentBalance -= (monthlyPay - monthlyInterest);
        }
    }

    // If balance is negative (paid off early), forgiveness is 0
    const forgivenAmountPSLF = Math.max(0, currentBalance);
    const savingsPSLF = Math.max(0, totalPaidStandard - totalPaidSim);

    setResults({
      monthlyPaymentSAVE,
      standardPayment,
      totalPaidPSLF: totalPaidSim,
      forgivenAmountPSLF,
      totalPaidStandard,
      savingsPSLF
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-8">
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                Loan Balance ($)
                </label>
                <div className="relative">
                <input
                    type="number"
                    value={loanBalance}
                    onChange={(e) => setLoanBalance(Number(e.target.value))}
                    className="block w-full pl-4 pr-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                />
                </div>
            </div>
            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                Interest Rate (%)
                </label>
                <div className="relative">
                <input
                    type="number"
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="block w-full pl-4 pr-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                />
                </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
              Adj. Gross Income (AGI) ($)
              <InfoTooltip content="Your Adjusted Gross Income from your most recent tax return (Line 11 on Form 1040)." />
            </label>
            <div className="relative">
              <input
                type="number"
                value={agi}
                onChange={(e) => setAgi(Number(e.target.value))}
                className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Family Size
                    <InfoTooltip content="You, your spouse, and any dependents." />
                </label>
                <input
                    type="number"
                    min="1"
                    max="10"
                    value={familySize}
                    onChange={(e) => setFamilySize(Number(e.target.value))}
                    className="block w-full pl-4 pr-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                />
            </div>
            
            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Loan Type
                    <InfoTooltip content="Undergrad loans pay 5% of discretionary income. Grad loans pay 10%." />
                </label>
                <select
                    value={loanType}
                    onChange={(e) => setLoanType(e.target.value as any)}
                    className="block w-full pl-4 pr-8 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-md shadow-sm appearance-none"
                >
                    <option value="undergrad">Undergrad Only</option>
                    <option value="grad">Graduate Only</option>
                    <option value="mixed">Mixed</option>
                </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white space-y-8 shadow-2xl relative overflow-hidden flex flex-col justify-center">
             <div className="absolute top-0 right-0 p-6 opacity-10">
                <GraduationCap className="w-48 h-48 text-emerald-500" />
            </div>

            <div className="relative z-10">
                <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Projected Forgiveness (PSLF)</p>
                <h3 className="text-5xl font-serif font-bold text-emerald-400 flex items-center gap-3">
                    ${results?.forgivenAmountPSLF.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </h3>
                <p className="text-white/80 text-sm mt-2">
                    Tax-free forgiveness after 120 payments.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">New Monthly Pay</p>
                    <p className="text-2xl font-bold text-white">
                        ${results?.monthlyPaymentSAVE.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                    <p className="text-xs text-emerald-300 mt-1">vs ${results?.standardPayment.toFixed(0)} Standard</p>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Total Savings</p>
                    <p className="text-2xl font-bold text-white">
                        ${results?.savingsPSLF.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                    <p className="text-xs text-emerald-300 mt-1">Over 10 Years</p>
                </div>
            </div>

            <div className="relative z-10 bg-black/20 rounded-xl p-4 backdrop-blur-sm space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-white/70">Total Cost (PSLF)</span>
                    <span className="font-bold text-white">${results?.totalPaidPSLF.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-white/70">Total Cost (Standard)</span>
                    <span className="font-bold text-white">${results?.totalPaidStandard.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
