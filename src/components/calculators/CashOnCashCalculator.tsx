"use client";

import { useState, useMemo, useEffect } from "react";
import { DollarSign, Percent, TrendingUp, Home, PieChart } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function CashOnCashCalculator() {
  // Inputs: Purchase & Investment
  const [purchasePrice, setPurchasePrice] = useState<number>(250000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [closingCosts, setClosingCosts] = useState<number>(5000);
  const [rehabCosts, setRehabCosts] = useState<number>(10000);

  // Inputs: Financing
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);

  // Inputs: Income & Expenses
  const [monthlyRent, setMonthlyRent] = useState<number>(2500);
  const [vacancyRate, setVacancyRate] = useState<number>(5); // %
  const [propertyTax, setPropertyTax] = useState<number>(3000); // Annual
  const [insurance, setInsurance] = useState<number>(1200); // Annual
  const [maintenance, setMaintenance] = useState<number>(5); // % of rent
  const [propertyManagement, setPropertyManagement] = useState<number>(8); // % of rent
  const [hoaFees, setHoaFees] = useState<number>(0); // Monthly
  const [otherExpenses, setOtherExpenses] = useState<number>(0); // Monthly

  // Load saved state on mount
  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_latest_Cash on Cash Return");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.purchasePrice) setPurchasePrice(Number(data.purchasePrice));
        if (data.downPaymentPercent) setDownPaymentPercent(Number(data.downPaymentPercent));
        if (data.closingCosts) setClosingCosts(Number(data.closingCosts));
        if (data.rehabCosts) setRehabCosts(Number(data.rehabCosts));
        if (data.interestRate) setInterestRate(Number(data.interestRate));
        if (data.loanTerm) setLoanTerm(Number(data.loanTerm));
        if (data.monthlyRent) setMonthlyRent(Number(data.monthlyRent));
        if (data.vacancyRate) setVacancyRate(Number(data.vacancyRate));
        if (data.propertyTax) setPropertyTax(Number(data.propertyTax));
        if (data.insurance) setInsurance(Number(data.insurance));
        if (data.maintenance) setMaintenance(Number(data.maintenance));
        if (data.propertyManagement) setPropertyManagement(Number(data.propertyManagement));
        if (data.hoaFees) setHoaFees(Number(data.hoaFees));
        if (data.otherExpenses) setOtherExpenses(Number(data.otherExpenses));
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
    // 1. Investment Costs
    const downPaymentAmount = purchasePrice * (downPaymentPercent / 100);
    const loanAmount = purchasePrice - downPaymentAmount;
    const totalCashInvested = downPaymentAmount + closingCosts + rehabCosts;

    // 2. Financing (Mortgage)
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    let monthlyMortgage = 0;
    if (monthlyRate > 0) {
      monthlyMortgage =
        (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    } else {
      monthlyMortgage = loanAmount / numberOfPayments;
    }
    const annualDebtService = monthlyMortgage * 12;

    // 3. Income
    const grossAnnualRent = monthlyRent * 12;
    const vacancyLoss = grossAnnualRent * (vacancyRate / 100);
    const effectiveGrossIncome = grossAnnualRent - vacancyLoss;

    // 4. Operating Expenses
    const annualMaintenance = effectiveGrossIncome * (maintenance / 100);
    const annualManagement = effectiveGrossIncome * (propertyManagement / 100);
    const annualHoa = hoaFees * 12;
    const annualOther = otherExpenses * 12;

    const operatingExpenses =
      propertyTax +
      insurance +
      annualMaintenance +
      annualManagement +
      annualHoa +
      annualOther;

    // 5. Returns
    const netOperatingIncome = effectiveGrossIncome - operatingExpenses;
    const annualCashFlow = netOperatingIncome - annualDebtService;
    const monthlyCashFlow = annualCashFlow / 12;
    const cashOnCashReturn = totalCashInvested > 0 ? (annualCashFlow / totalCashInvested) * 100 : 0;

    return {
      downPaymentAmount,
      loanAmount,
      totalCashInvested,
      monthlyMortgage,
      grossAnnualIncome: effectiveGrossIncome,
      vacancyLoss,
      operatingExpenses,
      netOperatingIncome,
      totalAnnualExpenses: operatingExpenses + annualDebtService,
      annualCashFlow,
      monthlyCashFlow,
      cashOnCashReturn,
    };
  }, [
    purchasePrice,
    downPaymentPercent,
    closingCosts,
    rehabCosts,
    interestRate,
    loanTerm,
    monthlyRent,
    vacancyRate,
    propertyTax,
    insurance,
    maintenance,
    propertyManagement,
    hoaFees,
    otherExpenses,
  ]);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Column: Inputs (7 cols) */}
        <div className="xl:col-span-7 space-y-8">
          
          {/* Section 1: Acquisition & Financing */}
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <Home className="w-5 h-5 text-emerald-500" />
              Acquisition & Loan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Purchase Price</label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-slate-400">$</span>
                  <input
                    type="number"
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(Number(e.target.value))}
                    className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Down Payment (%)</label>
                 <div className="relative">
                  <input
                    type="number"
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="block w-full pl-4 pr-8 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                  />
                   <span className="absolute right-4 top-3 text-slate-400">%</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Closing Costs</label>
                 <div className="relative">
                  <span className="absolute left-3 top-3 text-slate-400">$</span>
                  <input
                    type="number"
                    value={closingCosts}
                    onChange={(e) => setClosingCosts(Number(e.target.value))}
                    className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  Rehab / Repairs
                  <InfoTooltip content="Estimated cost of repairs and renovations immediately after purchase." />
                </label>
                 <div className="relative">
                  <span className="absolute left-3 top-3 text-slate-400">$</span>
                  <input
                    type="number"
                    value={rehabCosts}
                    onChange={(e) => setRehabCosts(Number(e.target.value))}
                    className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                  />
                </div>
              </div>

               <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Interest Rate (%)</label>
                <div className="relative">
                    <input
                        type="number"
                        step="0.1"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="block w-full pl-4 pr-8 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                    />
                     <span className="absolute right-4 top-3 text-slate-400">%</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Loan Term (Years)</label>
                <input
                    type="number"
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(Number(e.target.value))}
                    className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                />
              </div>
            </div>
          </section>

          {/* Section 2: Income & Expenses */}
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <DollarSign className="w-5 h-5 text-emerald-500" />
              Income & Expenses
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                 <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Monthly Rent</label>
                    <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={monthlyRent}
                            onChange={(e) => setMonthlyRent(Number(e.target.value))}
                            className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Vacancy Rate (%)</label>
                    <div className="relative">
                        <input
                            type="number"
                            value={vacancyRate}
                            onChange={(e) => setVacancyRate(Number(e.target.value))}
                            className="block w-full pl-4 pr-8 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                        <span className="absolute right-4 top-3 text-slate-400">%</span>
                    </div>
                 </div>
            </div>

            <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">Operating Expenses</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">Property Tax (Annual)</label>
                    <input
                        type="number"
                        value={propertyTax}
                        onChange={(e) => setPropertyTax(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">Insurance (Annual)</label>
                    <input
                        type="number"
                        value={insurance}
                        onChange={(e) => setInsurance(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">Maintenance (% of Rent)</label>
                    <input
                        type="number"
                        value={maintenance}
                        onChange={(e) => setMaintenance(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">Management (% of Rent)</label>
                    <input
                        type="number"
                        value={propertyManagement}
                        onChange={(e) => setPropertyManagement(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">HOA Fees (Monthly)</label>
                    <input
                        type="number"
                        value={hoaFees}
                        onChange={(e) => setHoaFees(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">Other (Monthly)</label>
                    <input
                        type="number"
                        value={otherExpenses}
                        onChange={(e) => setOtherExpenses(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
            </div>
          </section>
        </div>

        {/* Right Column: Results (5 cols) */}
        <div className="xl:col-span-5 space-y-6">
            
            {/* Primary KPI Card */}
             <div className={`rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden transition-colors duration-500 ${
                results.cashOnCashReturn >= 12 ? "bg-emerald-600 shadow-emerald-500/30" : 
                results.cashOnCashReturn >= 6 ? "bg-blue-600 shadow-blue-500/30" :
                results.cashOnCashReturn > 0 ? "bg-amber-500 shadow-amber-500/30" :
                "bg-red-500 shadow-red-500/30"
            }`}>
                <div className="absolute top-0 right-0 p-6 opacity-20"><Percent className="w-32 h-32 text-white" /></div>
                
                <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Cash on Cash Return</p>
                    <h3 className="text-6xl font-serif font-bold text-white tracking-tighter">
                        {results.cashOnCashReturn.toFixed(2)}%
                    </h3>
                    <div className="mt-6 flex items-center gap-3">
                         <div className="bg-white/20 backdrop-blur-md rounded-lg p-3 flex-1">
                            <p className="text-xs text-white/80 uppercase font-semibold">Monthly Flow</p>
                            <p className="text-xl font-bold">{formatCurrency(results.monthlyCashFlow)}</p>
                         </div>
                         <div className="bg-white/20 backdrop-blur-md rounded-lg p-3 flex-1">
                            <p className="text-xs text-white/80 uppercase font-semibold">Total Invested</p>
                            <p className="text-xl font-bold">{formatCurrency(results.totalCashInvested)}</p>
                         </div>
                    </div>
                </div>
            </div>

            {/* Detailed Breakdown */}
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 flex justify-between items-center">
                    <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                        Annual Pro Forma
                    </h4>
                </div>
                <div className="p-5 space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                        <span className="text-slate-600 dark:text-slate-400">Gross Scheduled Rent</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency((monthlyRent * 12))}</span>
                    </div>
                     <div className="flex justify-between items-center text-red-500">
                        <span className="text-slate-500">Vacancy Loss ({vacancyRate}%)</span>
                        <span>- {formatCurrency(results.vacancyLoss)}</span>
                    </div>
                    <div className="h-px bg-slate-200 dark:bg-slate-700 my-1"></div>
                    <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-700 dark:text-slate-300">Effective Gross Income</span>
                        <span className="font-bold text-emerald-600">{formatCurrency(results.grossAnnualIncome)}</span>
                    </div>
                    
                    <div className="py-2"></div>
                    
                    <div className="flex justify-between items-center text-slate-500">
                        <span>Property Taxes</span>
                        <span>- {formatCurrency(propertyTax)}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-500">
                        <span>Insurance</span>
                        <span>- {formatCurrency(insurance)}</span>
                    </div>
                     <div className="flex justify-between items-center text-slate-500">
                        <span>Maint. & CapEx ({(maintenance * results.grossAnnualIncome / (results.grossAnnualIncome || 1) * 100).toFixed(0)}%)</span>
                        <span>- {formatCurrency(results.grossAnnualIncome * (maintenance / 100))}</span>
                    </div>
                     <div className="flex justify-between items-center text-slate-500">
                        <span>Management ({(propertyManagement * results.grossAnnualIncome / (results.grossAnnualIncome || 1) * 100).toFixed(0)}%)</span>
                        <span>- {formatCurrency(results.grossAnnualIncome * (propertyManagement / 100))}</span>
                    </div>
                    <div className="h-px bg-slate-200 dark:bg-slate-700 my-1"></div>
                     <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-700 dark:text-slate-300">Net Operating Income (NOI)</span>
                        <span className="font-bold text-emerald-600">{formatCurrency(results.netOperatingIncome)}</span>
                    </div>

                    <div className="py-2"></div>

                     <div className="flex justify-between items-center text-red-500">
                        <span>Annual Debt Service</span>
                        <span>- {formatCurrency(results.monthlyMortgage * 12)}</span>
                    </div>
                    
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-lg border border-emerald-100 dark:border-emerald-800 mt-2">
                         <div className="flex justify-between items-center">
                            <span className="font-bold text-emerald-800 dark:text-emerald-400">Total Annual Cash Flow</span>
                            <span className="font-bold text-emerald-800 dark:text-emerald-400">{formatCurrency(results.annualCashFlow)}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800 rounded-2xl p-6">
                <h4 className="font-bold text-blue-900 dark:text-blue-100 flex items-center gap-2 mb-3">
                    <PieChart className="w-4 h-4" />
                    Investment Breakdown
                </h4>
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Down Payment</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(results.downPaymentAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Closing Costs</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(closingCosts)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Rehab Costs</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(rehabCosts)}</span>
                    </div>
                    <div className="h-px bg-blue-200 dark:bg-blue-800 my-2"></div>
                    <div className="flex justify-between">
                        <span className="font-bold text-blue-900 dark:text-blue-200">Total Cash Required</span>
                        <span className="font-bold text-blue-900 dark:text-blue-200">{formatCurrency(results.totalCashInvested)}</span>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
