"use client";

import { useState, useEffect } from "react";
import { PieChart, Clock, Users, ArrowUpRight } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function SaasRoiCalculator() {
  // Inputs
  const [softwareCost, setSoftwareCost] = useState<number>(500); // Monthly
  const [implementationCost, setImplementationCost] = useState<number>(2000); // One-time
  const [users, setUsers] = useState<number>(5);
  const [hoursSavedPerUser, setHoursSavedPerUser] = useState<number>(4); // Monthly
  const [hourlyWage, setHourlyWage] = useState<number>(45); // Fully loaded cost
  const [revenueLift, setRevenueLift] = useState<number>(0); // Monthly revenue increase directly attributable

  // Outputs
  const [results, setResults] = useState<{
    monthlyCost: number;
    monthlyValue: number;
    netMonthlyBenefit: number;
    annualROI: number;
    paybackPeriod: number; // Months
    firstYearNet: number;
  } | null>(null);

  useEffect(() => {
    calculate();
  }, [softwareCost, implementationCost, users, hoursSavedPerUser, hourlyWage, revenueLift]);

  const calculate = () => {
    // Costs
    const monthlyCost = softwareCost;
    const firstYearCost = (softwareCost * 12) + implementationCost;

    // Value
    const laborSavings = users * hoursSavedPerUser * hourlyWage;
    const monthlyValue = laborSavings + revenueLift;
    const firstYearValue = monthlyValue * 12;

    // Net
    const netMonthlyBenefit = monthlyValue - monthlyCost;
    const firstYearNet = firstYearValue - firstYearCost;

    // ROI = (Gain from Investment - Cost of Investment) / Cost of Investment
    const annualROI = firstYearCost > 0 ? (firstYearNet / firstYearCost) * 100 : 0;

    // Payback Period = Initial Investment / Monthly Net Cash Flow
    // Initial = Implementation. Monthly Net = (Value - Recurring Cost)
    // If Net Monthly is negative, payback is infinite.
    let paybackPeriod = 0;
    if (netMonthlyBenefit > 0) {
        paybackPeriod = implementationCost / netMonthlyBenefit;
    } else {
        paybackPeriod = -1; // Never pays back
    }

    setResults({
      monthlyCost,
      monthlyValue,
      netMonthlyBenefit,
      annualROI,
      paybackPeriod,
      firstYearNet
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-8">
          
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-emerald-500" />
                Investment Costs
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Monthly Cost ($)
                        <InfoTooltip content="The recurring subscription fee for the software." />
                    </label>
                    <input
                        type="number"
                        value={softwareCost}
                        onChange={(e) => setSoftwareCost(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Setup Fees ($)
                        <InfoTooltip content="One-time implementation, training, or onboarding costs." />
                    </label>
                    <input
                        type="number"
                        value={implementationCost}
                        onChange={(e) => setImplementationCost(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-500" />
                Productivity Gains
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Total Users
                    </label>
                    <input
                        type="number"
                        value={users}
                        onChange={(e) => setUsers(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Avg Hourly Cost ($)
                        <InfoTooltip content="Fully loaded hourly cost of the employee using the tool (Salary + Benefits)." />
                    </label>
                    <input
                        type="number"
                        value={hourlyWage}
                        onChange={(e) => setHourlyWage(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Hours Saved Per User / Month
                    <InfoTooltip content="Conservative estimate of time saved per person." />
                </label>
                <div className="relative">
                    <input
                        type="number"
                        value={hoursSavedPerUser}
                        onChange={(e) => setHoursSavedPerUser(Number(e.target.value))}
                        className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none shadow-sm"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                        <Clock className="w-4 h-4 text-slate-400" />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Additional Revenue Lift / Month ($)
                    <InfoTooltip content="Does this tool directly generate sales? If so, enter the estimated monthly increase." />
                </label>
                <input
                    type="number"
                    value={revenueLift}
                    onChange={(e) => setRevenueLift(Number(e.target.value))}
                    className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none shadow-sm"
                />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className={`rounded-3xl p-8 text-white space-y-8 shadow-2xl relative overflow-hidden flex flex-col justify-center transition-colors duration-500 ${
            (results?.annualROI || 0) > 0 ? "bg-emerald-900 shadow-emerald-900/20" : "bg-red-900 shadow-red-900/20"
        }`}>
             <div className="absolute top-0 right-0 p-6 opacity-10">
                <ArrowUpRight className="w-48 h-48 text-white" />
            </div>

            <div className="relative z-10">
                <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">First Year ROI</p>
                <h3 className="text-5xl font-serif font-bold text-white flex items-center gap-3">
                    {results?.annualROI.toFixed(0)}%
                </h3>
                <p className={`text-sm mt-2 font-medium ${(results?.annualROI || 0) > 100 ? "text-emerald-300" : "text-white/80"}`}>
                    {(results?.annualROI || 0) > 300 
                        ? "🚀 Exceptional Investment" 
                        : (results?.annualROI || 0) > 0 
                        ? "✅ Positive Return" 
                        : "⚠️ Negative Return"}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Payback Period</p>
                    <p className="text-xl font-bold text-white">
                        {results?.paybackPeriod === -1 
                            ? "Never" 
                            : results?.paybackPeriod && results.paybackPeriod < 1 
                            ? "< 1 Month" 
                            : `${results?.paybackPeriod.toFixed(1)} Months`}
                    </p>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Year 1 Net Gain</p>
                    <p className={`text-xl font-bold ${(results?.firstYearNet || 0) > 0 ? "text-emerald-300" : "text-red-300"}`}>
                        ${results?.firstYearNet.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                </div>
            </div>

            <div className="relative z-10 bg-black/20 rounded-xl p-4 backdrop-blur-sm space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-white/70">Cost of Doing Nothing</span>
                    <span className="font-bold text-red-300">
                        -${(results?.monthlyValue || 0).toLocaleString()}/mo
                    </span>
                </div>
                <p className="text-xs text-white/50 text-right mt-1">
                    Value you lose every month by not using this tool.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
}
