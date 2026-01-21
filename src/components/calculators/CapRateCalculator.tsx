"use client";

import { useState, useMemo, useEffect } from "react";
import { DollarSign, Percent, Building2, TrendingUp, AlertTriangle } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function CapRateCalculator() {
  // Inputs: Valuation
  const [marketValue, setMarketValue] = useState<number>(500000); // Sometimes different from purchase price

  // Inputs: Income
  const [grossAnnualIncome, setGrossAnnualIncome] = useState<number>(60000);
  const [vacancyRate, setVacancyRate] = useState<number>(5);
  const [otherIncome, setOtherIncome] = useState<number>(0); // Laundry, parking, etc.

  // Inputs: Expenses (Annual)
  const [propertyTax, setPropertyTax] = useState<number>(6000);
  const [insurance, setInsurance] = useState<number>(2500);
  const [maintenance, setMaintenance] = useState<number>(3000); // Annual amount
  const [managementFee, setManagementFee] = useState<number>(8); // % of Effective Gross Income
  const [utilities, setUtilities] = useState<number>(0); // Landlord paid
  const [hoa, setHoa] = useState<number>(0);
  const [capexReserves, setCapexReserves] = useState<number>(5); // % of EGI

  // Load saved state on mount
  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_latest_Cap Rate Calculator");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.marketValue) setMarketValue(Number(data.marketValue));
        if (data.grossAnnualIncome) setGrossAnnualIncome(Number(data.grossAnnualIncome));
        if (data.vacancyRate) setVacancyRate(Number(data.vacancyRate));
        if (data.otherIncome) setOtherIncome(Number(data.otherIncome));
        if (data.propertyTax) setPropertyTax(Number(data.propertyTax));
        if (data.insurance) setInsurance(Number(data.insurance));
        if (data.maintenance) setMaintenance(Number(data.maintenance));
        if (data.managementFee) setManagementFee(Number(data.managementFee));
        if (data.utilities) setUtilities(Number(data.utilities));
        if (data.hoa) setHoa(Number(data.hoa));
        if (data.capexReserves) setCapexReserves(Number(data.capexReserves));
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
    // 1. Effective Gross Income (EGI)
    const vacancyLoss = grossAnnualIncome * (vacancyRate / 100);
    const effectiveGrossIncome = grossAnnualIncome + otherIncome - vacancyLoss;

    // 2. Operating Expenses
    const managementAmount = effectiveGrossIncome * (managementFee / 100);
    const capexAmount = effectiveGrossIncome * (capexReserves / 100);
    
    const totalOperatingExpenses = 
      propertyTax + 
      insurance + 
      maintenance + 
      managementAmount + 
      utilities + 
      hoa + 
      capexAmount;

    // 3. Net Operating Income (NOI)
    const netOperatingIncome = effectiveGrossIncome - totalOperatingExpenses;

    // 4. Cap Rate
    // Cap Rate = NOI / Property Value
    const capRate = marketValue > 0 ? (netOperatingIncome / marketValue) * 100 : 0;
    
    // 5. Valuation Check (Reverse Cap Rate)
    const impliedValueAt5 = netOperatingIncome / 0.05;
    const impliedValueAt7 = netOperatingIncome / 0.07;
    const impliedValueAt10 = netOperatingIncome / 0.10;

    return {
      vacancyLoss,
      effectiveGrossIncome,
      managementAmount,
      capexAmount,
      totalOperatingExpenses,
      expenseRatio: effectiveGrossIncome > 0 ? (totalOperatingExpenses / effectiveGrossIncome) * 100 : 0,
      netOperatingIncome,
      capRate,
      impliedValueAt5,
      impliedValueAt7,
      impliedValueAt10
    };
  }, [
    marketValue,
    grossAnnualIncome,
    vacancyRate,
    otherIncome,
    propertyTax,
    insurance,
    maintenance,
    managementFee,
    utilities,
    hoa,
    capexReserves
  ]);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Column: Inputs (7 cols) */}
        <div className="xl:col-span-7 space-y-8">
          
          {/* Section 1: Property & Income */}
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <Building2 className="w-5 h-5 text-emerald-500" />
              Property & Income
            </h3>
            
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Property Value / Price</label>
                        <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={marketValue}
                            onChange={(e) => setMarketValue(Number(e.target.value))}
                            className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Gross Annual Income</label>
                        <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={grossAnnualIncome}
                            onChange={(e) => setGrossAnnualIncome(Number(e.target.value))}
                            className="block w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold"
                        />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Other Annual Income</label>
                        <div className="relative">
                        <span className="absolute left-3 top-3 text-slate-400">$</span>
                        <input
                            type="number"
                            value={otherIncome}
                            onChange={(e) => setOtherIncome(Number(e.target.value))}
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
            </div>
          </section>

          {/* Section 2: Annual Expenses */}
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <DollarSign className="w-5 h-5 text-emerald-500" />
              Annual Expenses
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">Property Tax</label>
                    <input
                        type="number"
                        value={propertyTax}
                        onChange={(e) => setPropertyTax(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">Insurance</label>
                    <input
                        type="number"
                        value={insurance}
                        onChange={(e) => setInsurance(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">Maintenance ($)</label>
                    <input
                        type="number"
                        value={maintenance}
                        onChange={(e) => setMaintenance(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500 flex items-center gap-1">
                        Management Fee (%)
                        <InfoTooltip content="Percentage of collected income paid to property manager. Typically 8-10%." />
                    </label>
                    <input
                        type="number"
                        value={managementFee}
                        onChange={(e) => setManagementFee(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">Landlord Utilities</label>
                    <input
                        type="number"
                        value={utilities}
                        onChange={(e) => setUtilities(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-500">HOA Fees</label>
                    <input
                        type="number"
                        value={hoa}
                        onChange={(e) => setHoa(Number(e.target.value))}
                        className="block w-full px-3 py-2 rounded-lg border border-slate-200 text-sm dark:bg-slate-900 dark:border-slate-700"
                    />
                 </div>
                 <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-medium text-slate-500 flex items-center gap-1">
                        CapEx Reserves (%)
                        <InfoTooltip content="Money set aside for major future replacements (roof, HVAC, parking lot)." />
                    </label>
                    <input
                        type="number"
                        value={capexReserves}
                        onChange={(e) => setCapexReserves(Number(e.target.value))}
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
                results.capRate >= 8 ? "bg-emerald-600 shadow-emerald-500/30" : 
                results.capRate >= 5 ? "bg-blue-600 shadow-blue-500/30" :
                results.capRate > 3 ? "bg-amber-500 shadow-amber-500/30" :
                "bg-red-500 shadow-red-500/30"
            }`}>
                <div className="absolute top-0 right-0 p-6 opacity-20"><Percent className="w-32 h-32 text-white" /></div>
                
                <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Capitalization Rate</p>
                    <h3 className="text-6xl font-serif font-bold text-white tracking-tighter">
                        {results.capRate.toFixed(2)}%
                    </h3>
                    <div className="mt-6 flex items-center gap-3">
                         <div className="bg-white/20 backdrop-blur-md rounded-lg p-3 flex-1">
                            <p className="text-xs text-white/80 uppercase font-semibold">Net Operating Income</p>
                            <p className="text-xl font-bold">{formatCurrency(results.netOperatingIncome)}</p>
                         </div>
                    </div>
                </div>
            </div>

            {/* NOI Breakdown */}
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 flex justify-between items-center">
                    <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                        NOI Calculation
                    </h4>
                </div>
                <div className="p-5 space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                        <span className="text-slate-600 dark:text-slate-400">Total Gross Income</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(grossAnnualIncome + otherIncome)}</span>
                    </div>
                     <div className="flex justify-between items-center text-red-500">
                        <span className="text-slate-500">Vacancy Loss</span>
                        <span>- {formatCurrency(results.vacancyLoss)}</span>
                    </div>
                    <div className="h-px bg-slate-200 dark:bg-slate-700 my-1"></div>
                    <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-700 dark:text-slate-300">Effective Gross Income</span>
                        <span className="font-bold text-emerald-600">{formatCurrency(results.effectiveGrossIncome)}</span>
                    </div>
                    
                    <div className="py-2"></div>
                    
                    <div className="flex justify-between items-center text-red-500">
                        <span className="text-slate-500">Total OpEx ({results.expenseRatio.toFixed(1)}%)</span>
                        <span>- {formatCurrency(results.totalOperatingExpenses)}</span>
                    </div>
                     <div className="pl-4 text-xs text-slate-400 space-y-1">
                        <div className="flex justify-between">
                            <span>Taxes & Ins.</span>
                            <span>{formatCurrency(propertyTax + insurance)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Maint/Utils/HOA</span>
                            <span>{formatCurrency(maintenance + utilities + hoa)}</span>
                        </div>
                         <div className="flex justify-between">
                            <span>Mgmt & CapEx</span>
                            <span>{formatCurrency(results.managementAmount + results.capexAmount)}</span>
                        </div>
                     </div>

                    <div className="h-px bg-slate-200 dark:bg-slate-700 my-1"></div>
                     <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900 dark:text-white text-lg">NOI</span>
                        <span className="font-bold text-emerald-600 text-lg">{formatCurrency(results.netOperatingIncome)}</span>
                    </div>
                </div>
            </div>

            {/* Valuation Scenarios */}
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                     <AlertTriangle className="w-4 h-4 text-amber-500" />
                     <h4 className="font-bold text-slate-900 dark:text-slate-100">Implied Market Value</h4>
                </div>
               
                <div className="space-y-3">
                    <p className="text-xs text-slate-500 leading-relaxed mb-3">
                        If this property generates <strong>{formatCurrency(results.netOperatingIncome)}</strong> in NOI, here is what it&apos;s worth at different market Cap Rates:
                    </p>
                    <div className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">@ 5.0% Cap</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(results.impliedValueAt5)}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">@ 7.0% Cap</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(results.impliedValueAt7)}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">@ 10.0% Cap</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(results.impliedValueAt10)}</span>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}