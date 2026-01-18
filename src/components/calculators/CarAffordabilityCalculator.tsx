"use client";

import { useState, useEffect } from "react";
import { Car, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

export function CarAffordabilityCalculator() {
  // Inputs
  const [monthlyIncome, setMonthlyIncome] = useState<number>(5000);
  const [carPrice, setCarPrice] = useState<number>(35000);
  const [downPayment, setDownPayment] = useState<number>(7000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(48); // months
  const [monthlyInsuranceGas, setMonthlyInsuranceGas] = useState<number>(200);

  // Outputs
  const [results, setResults] = useState<{
    monthlyLoanPayment: number;
    totalMonthlyCost: number;
    incomePercentage: number;
    verdict: "affordable" | "stretch" | "unaffordable";
    recommendation: string;
  } | null>(null);

  useEffect(() => {
    calculate();
  }, [monthlyIncome, carPrice, downPayment, interestRate, loanTerm, monthlyInsuranceGas]);

  const calculate = () => {
    const loanAmount = carPrice - downPayment;
    let monthlyLoanPayment = 0;

    if (loanAmount > 0) {
      const monthlyRate = interestRate / 100 / 12;
      if (monthlyRate === 0) {
        monthlyLoanPayment = loanAmount / loanTerm;
      } else {
        monthlyLoanPayment =
          (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTerm)) /
          (Math.pow(1 + monthlyRate, loanTerm) - 1);
      }
    }

    const totalMonthlyCost = monthlyLoanPayment + monthlyInsuranceGas;
    const incomePercentage = (totalMonthlyCost / monthlyIncome) * 100;

    let verdict: "affordable" | "stretch" | "unaffordable" = "unaffordable";
    let recommendation = "";

    // The 20/4/10 Rule Checks
    const isDownPaymentEnough = downPayment >= carPrice * 0.2;
    const isTermShortEnough = loanTerm <= 48;
    const isCostLowEnough = incomePercentage <= 10;

    if (isCostLowEnough && isDownPaymentEnough && isTermShortEnough) {
      verdict = "affordable";
      recommendation = "Great job! This car fits perfectly within the 20/4/10 rule.";
    } else if (incomePercentage <= 15) {
      verdict = "stretch";
      recommendation = "It's a bit of a stretch. Consider a larger down payment or a cheaper car.";
    } else {
      verdict = "unaffordable";
      recommendation = "This car is likely too expensive for your current budget based on financial best practices.";
    }

    setResults({
      monthlyLoanPayment,
      totalMonthlyCost,
      incomePercentage,
      verdict,
      recommendation,
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
              Gross Monthly Income ($)
            </label>
            <div className="relative">
              <input
                type="number"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                Car Price ($)
                </label>
                <input
                    type="number"
                    value={carPrice}
                    onChange={(e) => setCarPrice(Number(e.target.value))}
                    className="block w-full pl-4 pr-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg appearance-none shadow-sm"
                />
            </div>
            <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                Down Payment ($)
                </label>
                <input
                    type="number"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="block w-full pl-4 pr-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg appearance-none shadow-sm"
                />
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
              Loan Term (Months)
            </label>
            <div className="relative">
                <input
                    type="range"
                    min="12"
                    max="84"
                    step="12"
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-emerald-500 mb-2"
                />
                <div className="flex justify-between text-xs text-slate-500 font-bold uppercase tracking-wider">
                    <span>12mo</span>
                    <span>36mo</span>
                    <span className={loanTerm === 48 ? "text-emerald-600" : ""}>48mo (Ideal)</span>
                    <span>60mo</span>
                    <span>84mo</span>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                Interest Rate (%)
                </label>
                <input
                    type="number"
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="block w-full pl-4 pr-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg appearance-none shadow-sm"
                />
            </div>
            <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                Ins. & Gas / Mo ($)
                </label>
                <input
                    type="number"
                    value={monthlyInsuranceGas}
                    onChange={(e) => setMonthlyInsuranceGas(Number(e.target.value))}
                    className="block w-full pl-4 pr-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg appearance-none shadow-sm"
                />
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className={`rounded-3xl p-8 text-white space-y-8 shadow-2xl relative overflow-hidden flex flex-col justify-center transition-colors duration-500 ${
            results?.verdict === "affordable" ? "bg-emerald-900 shadow-emerald-900/20" : 
            results?.verdict === "stretch" ? "bg-yellow-900 shadow-yellow-900/20" : 
            "bg-red-900 shadow-red-900/20"
        }`}>
            <div className="absolute top-0 right-0 p-6 opacity-10">
                <Car className="w-48 h-48 text-white" />
            </div>

            <div className="relative z-10 flex items-center gap-4">
                {results?.verdict === "affordable" && <CheckCircle className="w-12 h-12 text-emerald-400" />}
                {results?.verdict === "stretch" && <AlertTriangle className="w-12 h-12 text-yellow-400" />}
                {results?.verdict === "unaffordable" && <XCircle className="w-12 h-12 text-red-400" />}
                
                <div>
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80">Verdict</p>
                    <h3 className="text-3xl font-serif font-bold text-white capitalize">{results?.verdict}</h3>
                </div>
            </div>

            <p className="relative z-10 text-lg text-white/90 leading-relaxed font-light">
                {results?.recommendation}
            </p>

            <div className="h-px bg-white/20 relative z-10"></div>

            <div className="relative z-10 grid grid-cols-2 gap-8">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">Total Monthly Cost</p>
                    <p className="text-3xl font-bold">${results?.totalMonthlyCost.toFixed(0)}</p>
                </div>
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">% of Income</p>
                    <p className={`text-3xl font-bold ${results?.incomePercentage && results.incomePercentage > 10 ? 'text-red-300' : 'text-emerald-300'}`}>
                        {results?.incomePercentage.toFixed(1)}%
                    </p>
                    <p className="text-xs opacity-60 mt-1">Target: &lt; 10%</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
