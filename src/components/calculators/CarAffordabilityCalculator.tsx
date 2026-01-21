"use client";

import { useState, useMemo, useEffect } from "react";
import { Car, DollarSign, Calendar, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function CarAffordabilityCalculator() {
  // Inputs
  const [monthlyIncome, setMonthlyIncome] = useState<number>(5000);
  const [carPrice, setCarPrice] = useState<number>(35000);
  const [downPayment, setDownPayment] = useState<number>(7000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(48);
  const [monthlyInsuranceGas, setMonthlyInsuranceGas] = useState<number>(300);

  // Load saved state on mount
  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_latest_Car Affordability (20/4/10)");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.monthlyIncome) setMonthlyIncome(Number(data.monthlyIncome));
        if (data.carPrice) setCarPrice(Number(data.carPrice));
        if (data.downPayment) setDownPayment(Number(data.downPayment));
        if (data.interestRate) setInterestRate(Number(data.interestRate));
        if (data.loanTerm) setLoanTerm(Number(data.loanTerm));
        if (data.monthlyInsuranceGas) setMonthlyInsuranceGas(Number(data.monthlyInsuranceGas));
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
    const loanAmount = carPrice - downPayment;
    let monthlyLoanPayment = 0;
    
    if (loanAmount > 0) {
        const r = (interestRate / 100) / 12;
        const n = loanTerm;
        if (r > 0) {
            monthlyLoanPayment = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        } else {
            monthlyLoanPayment = loanAmount / n;
        }
    }

    const totalMonthlyCost = monthlyLoanPayment + monthlyInsuranceGas;
    const downPaymentPercent = (downPayment / carPrice) * 100;
    const incomePercent = (totalMonthlyCost / monthlyIncome) * 100;

    // 20/4/10 Rule Checks
    const passDownPayment = downPaymentPercent >= 20;
    const passLoanTerm = loanTerm <= 48;
    const passIncome = incomePercent <= 10;
    
    const isAffordable = passDownPayment && passLoanTerm && passIncome;

    return {
      monthlyLoanPayment,
      totalMonthlyCost,
      downPaymentPercent,
      incomePercent,
      passDownPayment,
      passLoanTerm,
      passIncome,
      isAffordable
    };
  }, [monthlyIncome, carPrice, downPayment, interestRate, loanTerm, monthlyInsuranceGas]);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Column: Inputs (5 cols) */}
        <div className="xl:col-span-5 space-y-8">
          
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <DollarSign className="w-5 h-5 text-emerald-500" />
              Budget & Financing
            </h3>
            
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Gross Monthly Income</label>
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={monthlyIncome}
                            onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                            className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Car Price</label>
                        <input
                            type="number"
                            value={carPrice}
                            onChange={(e) => setCarPrice(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Down Payment</label>
                        <input
                            type="number"
                            value={downPayment}
                            onChange={(e) => setDownPayment(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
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
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Loan Term (Months)</label>
                        <select
                            value={loanTerm}
                            onChange={(e) => setLoanTerm(Number(e.target.value))}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        >
                            <option value={36}>36 Months (3 Years)</option>
                            <option value={48}>48 Months (4 Years)</option>
                            <option value={60}>60 Months (5 Years)</option>
                            <option value={72}>72 Months (6 Years)</option>
                            <option value={84}>84 Months (7 Years)</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                        Monthly Insurance & Gas
                        <InfoTooltip content="Estimated ongoing monthly costs. Average is $200-$400." />
                    </label>
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={monthlyInsuranceGas}
                            onChange={(e) => setMonthlyInsuranceGas(Number(e.target.value))}
                            className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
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
                results.isAffordable 
                ? "bg-emerald-600 shadow-emerald-500/30" 
                : "bg-slate-900 shadow-slate-900/30"
            }`}>
                <div className="absolute top-0 right-0 p-6 opacity-20"><Car className="w-40 h-40 text-white" /></div>
                
                <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Estimated Monthly Total</p>
                    <h3 className="text-6xl font-serif font-bold text-white tracking-tighter mb-6">
                        {formatCurrency(results.totalMonthlyCost)}
                    </h3>
                    
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm w-fit">
                        {results.isAffordable ? (
                            <><CheckCircle2 className="w-4 h-4 text-emerald-300" /> <span className="text-sm font-bold">Follows the 20/4/10 Rule</span></>
                        ) : (
                            <><AlertCircle className="w-4 h-4 text-amber-300" /> <span className="text-sm font-bold text-amber-50">Exceeds recommended guidelines</span></>
                        )}
                    </div>
                </div>
            </div>

            {/* Rule Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-6 rounded-2xl border transition-all ${results.passDownPayment ? 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-800' : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800'}`}>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Rule 1: Down Payment</p>
                    <p className={`text-xl font-bold ${results.passDownPayment ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                        {results.downPaymentPercent.toFixed(0)}% / 20%
                    </p>
                    <div className="mt-3 flex items-center gap-1">
                        {results.passDownPayment ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertCircle className="w-4 h-4 text-slate-300" />}
                        <span className="text-xs font-medium text-slate-500">{results.passDownPayment ? 'Healthy' : 'Too Low'}</span>
                    </div>
                </div>

                <div className={`p-6 rounded-2xl border transition-all ${results.passLoanTerm ? 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-800' : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800'}`}>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Rule 2: Loan Term</p>
                    <p className={`text-xl font-bold ${results.passLoanTerm ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                        {loanTerm} / 48 Mo
                    </p>
                    <div className="mt-3 flex items-center gap-1">
                        {results.passLoanTerm ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertCircle className="w-4 h-4 text-slate-300" />}
                        <span className="text-xs font-medium text-slate-500">{results.passLoanTerm ? 'Perfect' : 'Too Long'}</span>
                    </div>
                </div>

                <div className={`p-6 rounded-2xl border transition-all ${results.passIncome ? 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-800' : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800'}`}>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Rule 3: % of Income</p>
                    <p className={`text-xl font-bold ${results.passIncome ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                        {results.incomePercent.toFixed(1)}% / 10%
                    </p>
                    <div className="mt-3 flex items-center gap-1">
                        {results.passIncome ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertCircle className="w-4 h-4 text-slate-300" />}
                        <span className="text-xs font-medium text-slate-500">{results.passIncome ? 'Safe' : 'Stretching it'}</span>
                    </div>
                </div>
            </div>

            {/* Breakdown */}
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/50 flex justify-between items-center">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        Cost Breakdown
                    </h4>
                </div>
                <div className="p-6 space-y-3 text-sm">
                    <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Monthly Loan Payment (P&I)</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(results.monthlyLoanPayment)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Insurance & Gas (Est.)</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(monthlyInsuranceGas)}</span>
                    </div>
                    <div className="h-px bg-slate-200 dark:bg-slate-700 my-2"></div>
                    <div className="flex justify-between text-base">
                        <span className="font-bold text-slate-900 dark:text-white">Total Monthly Cost</span>
                        <span className="font-bold text-emerald-600">{formatCurrency(results.totalMonthlyCost)}</span>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}