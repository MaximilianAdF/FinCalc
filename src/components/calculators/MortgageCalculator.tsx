"use client";

import { useState, useMemo, useEffect } from "react";
import { Home, Percent, DollarSign, Calendar } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function MortgageCalculator() {
  // Inputs
  const [homePrice, setHomePrice] = useState<number>(400000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  
  // Expenses Inputs
  const [propertyTax, setPropertyTax] = useState<number>(1.2); // Annual %
  const [homeInsurance, setHomeInsurance] = useState<number>(1200); // Annual $
  const [hoaFees, setHoaFees] = useState<number>(0); // Monthly $

  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_latest_Mortgage Calculator");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.homePrice) setHomePrice(Number(data.homePrice));
        if (data.downPaymentPercent) setDownPaymentPercent(Number(data.downPaymentPercent));
        if (data.interestRate) setInterestRate(Number(data.interestRate));
        if (data.loanTerm) setLoanTerm(Number(data.loanTerm));
        if (data.propertyTax) setPropertyTax(Number(data.propertyTax));
        if (data.homeInsurance) setHomeInsurance(Number(data.homeInsurance));
        if (data.hoaFees) setHoaFees(Number(data.hoaFees));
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
    const downPaymentAmount = homePrice * (downPaymentPercent / 100);
    const loanAmount = homePrice - downPaymentAmount;
    
    // Principal & Interest
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    let monthlyPI = 0;
    
    if (monthlyRate > 0) {
        monthlyPI = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    } else {
        monthlyPI = loanAmount / numberOfPayments;
    }

    // Taxes & Insurance
    const monthlyTax = (homePrice * (propertyTax / 100)) / 12;
    const monthlyInsurance = homeInsurance / 12;
    
    // PMI (Rough Estimate if < 20% down)
    const monthlyPMI = downPaymentPercent < 20 ? (loanAmount * 0.005) / 12 : 0;

    const totalMonthlyPayment = monthlyPI + monthlyTax + monthlyInsurance + monthlyPMI + hoaFees;

    return {
      downPaymentAmount,
      loanAmount,
      monthlyPI,
      monthlyTax,
      monthlyInsurance,
      monthlyPMI,
      totalMonthlyPayment
    };
  }, [homePrice, downPaymentPercent, interestRate, loanTerm, propertyTax, homeInsurance, hoaFees]);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Inputs */}
        <div className="xl:col-span-5 space-y-8">
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <Home className="w-5 h-5 text-emerald-500" />
              Loan Details
            </h3>
            
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Home Price</label>
                    <input
                        type="number"
                        value={homePrice}
                        onChange={(e) => setHomePrice(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Down Payment (%)</label>
                        <input
                            type="number"
                            value={downPaymentPercent}
                            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Loan Term (Years)</label>
                        <select 
                            value={loanTerm}
                            onChange={(e) => setLoanTerm(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                        >
                            <option value={30}>30 Years</option>
                            <option value={15}>15 Years</option>
                            <option value={10}>10 Years</option>
                        </select>
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Interest Rate (%)</label>
                    <input
                        type="number"
                        step="0.1"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                    />
                </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <DollarSign className="w-5 h-5 text-emerald-500" />
              Taxes & Fees
            </h3>
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Property Tax (Annual %)</label>
                    <input
                        type="number"
                        step="0.1"
                        value={propertyTax}
                        onChange={(e) => setPropertyTax(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Home Insurance ($/Yr)</label>
                        <input
                            type="number"
                            value={homeInsurance}
                            onChange={(e) => setHomeInsurance(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">HOA Fees ($/Mo)</label>
                        <input
                            type="number"
                            value={hoaFees}
                            onChange={(e) => setHoaFees(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                        />
                    </div>
                </div>
            </div>
          </section>
        </div>

        {/* Results */}
        <div className="xl:col-span-7 space-y-8">
            <div className="rounded-3xl p-8 bg-slate-900 text-white shadow-2xl relative overflow-hidden text-center">
                <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Estimated Monthly Payment</p>
                    <h3 className="text-6xl font-serif font-bold text-white tracking-tighter mb-2">
                        {formatCurrency(results.totalMonthlyPayment)}
                    </h3>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                <div className="p-6 space-y-4">
                    <div className="flex justify-between items-center text-sm">
                        <span className="font-bold text-slate-900 dark:text-white">Principal & Interest</span>
                        <span>{formatCurrency(results.monthlyPI)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-slate-600">
                        <span>Property Taxes</span>
                        <span>{formatCurrency(results.monthlyTax)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-slate-600">
                        <span>Home Insurance</span>
                        <span>{formatCurrency(results.monthlyInsurance)}</span>
                    </div>
                    {results.monthlyPMI > 0 && (
                        <div className="flex justify-between items-center text-sm text-amber-600">
                            <span>PMI (Mortgage Insurance)</span>
                            <span>{formatCurrency(results.monthlyPMI)}</span>
                        </div>
                    )}
                    {hoaFees > 0 && (
                        <div className="flex justify-between items-center text-sm text-slate-600">
                            <span>HOA Fees</span>
                            <span>{formatCurrency(hoaFees)}</span>
                        </div>
                    )}
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
