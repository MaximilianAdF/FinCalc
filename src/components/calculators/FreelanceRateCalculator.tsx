"use client";

import { useState, useEffect } from "react";
import { DollarSign, Briefcase, Calendar, Calculator } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function FreelanceRateCalculator() {
  // Inputs
  const [desiredNetSalary, setDesiredNetSalary] = useState<number>(75000);
  const [annualExpenses, setAnnualExpenses] = useState<number>(5000);
  const [healthInsurance, setHealthInsurance] = useState<number>(400); // Monthly
  const [retirementGoal, setRetirementGoal] = useState<number>(10); // Percentage of net
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState<number>(30);
  const [weeksOff, setWeeksOff] = useState<number>(4); // Vacation + Sick + Holidays

  // Outputs
  const [results, setResults] = useState<{
    requiredHourlyRate: number;
    totalRevenueGoal: number;
    taxes: number;
    totalBillableHours: number;
  } | null>(null);

  useEffect(() => {
    calculate();
  }, [desiredNetSalary, annualExpenses, healthInsurance, retirementGoal, billableHoursPerWeek, weeksOff]);

  const calculate = () => {
    // 1. Calculate Total Personal Needs
    const annualHealth = healthInsurance * 12;
    const retirementAmount = desiredNetSalary * (retirementGoal / 100);
    const totalNetNeeds = desiredNetSalary + retirementAmount;

    // 2. Estimate Taxes (Simplified)
    // Self-Employment Tax: 15.3% of 92.35% of Net Earnings
    // Income Tax: Effective rate estimate (let's assume ~20% for federal+state combined on the gross for simplicity, or 25% to be safe)
    // Formula: Gross = Net / (1 - TaxRate)
    // Let's use a safe "Freelance Tax Buffer" of 30% total (SE + Income).
    // Total Revenue Goal = (Net Needs + Business Expenses + Health) / (1 - 0.30)
    
    // Actually, expenses reduce taxable income. 
    // Taxable Income = Revenue - Business Expenses - Health Insurance (Self-employed deduction)
    // Net After Tax = Taxable Income * (1 - TaxRate)
    // We need Revenue such that: (Revenue - Expenses - Health) * (1 - 0.30) = Net Needs
    
    // Revenue - Expenses - Health = Net Needs / 0.70
    // Revenue = (Net Needs / 0.70) + Expenses + Health
    
    const taxRate = 0.30; // 30% simplified buffer
    const taxableIncomeNeeded = totalNetNeeds / (1 - taxRate);
    const totalRevenueGoal = taxableIncomeNeeded + annualExpenses + annualHealth;
    
    const taxes = taxableIncomeNeeded * taxRate;

    // 3. Calculate Billable Hours
    const workingWeeks = 52 - weeksOff;
    const totalBillableHours = workingWeeks * billableHoursPerWeek;

    // 4. Hourly Rate
    const requiredHourlyRate = totalRevenueGoal / totalBillableHours;

    setResults({
      requiredHourlyRate,
      totalRevenueGoal,
      taxes,
      totalBillableHours,
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-8">
          
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-emerald-500" />
                Income Goals
            </h3>
            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Desired Take-Home Pay ($)
                    <InfoTooltip content="The annual salary you want to put in your pocket after taxes and expenses." />
                </label>
                <div className="relative">
                    <input
                        type="number"
                        value={desiredNetSalary}
                        onChange={(e) => setDesiredNetSalary(Number(e.target.value))}
                        className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                    />
                </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Retirement Savings (%)
                    </label>
                    <input
                        type="number"
                        value={retirementGoal}
                        onChange={(e) => setRetirementGoal(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Health Ins./Mo ($)
                    </label>
                    <input
                        type="number"
                        value={healthInsurance}
                        onChange={(e) => setHealthInsurance(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-emerald-500" />
                Business Costs
            </h3>
            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Annual Business Expenses ($)
                    <InfoTooltip content="Software, laptop, internet, office rent, marketing costs, etc." />
                </label>
                <input
                    type="number"
                    value={annualExpenses}
                    onChange={(e) => setAnnualExpenses(Number(e.target.value))}
                    className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-500" />
                Time Management
            </h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Billable Hours/Wk
                        <InfoTooltip content="Hours you actually charge for. Exclude time spent on marketing, emails, or admin." />
                    </label>
                    <input
                        type="number"
                        value={billableHoursPerWeek}
                        onChange={(e) => setBillableHoursPerWeek(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Weeks Off/Year
                        <InfoTooltip content="Vacation, holidays, and sick days. You don't get paid for these, so your rate must cover them." />
                    </label>
                    <input
                        type="number"
                        value={weeksOff}
                        onChange={(e) => setWeeksOff(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white space-y-8 shadow-2xl relative overflow-hidden flex flex-col justify-center">
             <div className="absolute top-0 right-0 p-6 opacity-10">
                <DollarSign className="w-48 h-48 text-emerald-500" />
            </div>

            <div className="relative z-10">
                <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Minimum Hourly Rate</p>
                <h3 className="text-5xl font-serif font-bold text-white flex items-center gap-3">
                    ${results?.requiredHourlyRate.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h3>
                <p className="text-white/80 text-sm mt-2">
                    To net ${desiredNetSalary.toLocaleString()}/year.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Total Gross Revenue</p>
                    <p className="text-xl font-bold text-white">
                        ${results?.totalRevenueGoal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Estimated Taxes</p>
                    <p className="text-xl font-bold text-red-300">
                        ${results?.taxes.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                </div>
            </div>

            <div className="relative z-10 bg-black/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-white/70">Billable Hours / Year</span>
                    <span className="font-bold text-white">{results?.totalBillableHours.toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                    <div 
                        className="bg-emerald-500 h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${Math.min(((results?.totalBillableHours || 0) / 2080) * 100, 100)}%` }}
                    ></div>
                </div>
                <p className="text-[10px] text-white/50 mt-1 text-right">vs 2,080 standard hours</p>
            </div>
        </div>
      </div>
    </div>
  );
}
