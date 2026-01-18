"use client";

import { useState, useEffect } from "react";
import { DollarSign, Car, Clock, Fuel, AlertTriangle } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function GigHourlyWageCalculator() {
  // Inputs
  const [grossEarnings, setGrossEarnings] = useState<number>(1000);
  const [hoursWorked, setHoursWorked] = useState<number>(40);
  const [milesDriven, setMilesDriven] = useState<number>(500);
  
  // Expenses
  const [gasPrice, setGasPrice] = useState<number>(3.50);
  const [mpg, setMpg] = useState<number>(25);
  const [maintenanceCostPerMile, setMaintenanceCostPerMile] = useState<number>(0.10);
  const [taxRate, setTaxRate] = useState<number>(15.3);

  // Outputs
  const [results, setResults] = useState<{
    grossHourly: number;
    netHourly: number;
    totalExpenses: number;
    gasCost: number;
    maintenanceCost: number;
    taxEstimate: number;
    takeHomePay: number;
  } | null>(null);

  useEffect(() => {
    calculate();
  }, [grossEarnings, hoursWorked, milesDriven, gasPrice, mpg, maintenanceCostPerMile, taxRate]);

  const formatNumber = (val: number) => {
    return Math.round(val).toLocaleString("en-US").replace(/,/g, ".");
  };

  const calculate = () => {
    const grossHourly = hoursWorked > 0 ? grossEarnings / hoursWorked : 0;
    const gasCost = mpg > 0 ? (milesDriven / mpg) * gasPrice : 0;
    const maintenanceCost = milesDriven * maintenanceCostPerMile;
    const totalVehicleExpenses = gasCost + maintenanceCost;
    const preTaxNet = grossEarnings - totalVehicleExpenses;
    const taxEstimate = preTaxNet > 0 ? preTaxNet * (taxRate / 100) : 0;
    const takeHomePay = preTaxNet - taxEstimate;
    const netHourly = hoursWorked > 0 ? takeHomePay / hoursWorked : 0;

    setResults({
      grossHourly,
      netHourly,
      totalExpenses: totalVehicleExpenses,
      gasCost,
      maintenanceCost,
      taxEstimate,
      takeHomePay
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-500" />
                Earnings & Time
            </h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Total Earnings ($)
                    </label>
                    <input
                        type="number"
                        value={grossEarnings}
                        onChange={(e) => setGrossEarnings(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Hours Active
                    </label>
                    <input
                        type="number"
                        value={hoursWorked}
                        onChange={(e) => setHoursWorked(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Car className="w-5 h-5 text-emerald-500" />
                Vehicle & Expenses
            </h3>
            <div className="space-y-2">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">Miles Driven</label>
                <input
                    type="number"
                    value={milesDriven}
                    onChange={(e) => setMilesDriven(Number(e.target.value))}
                    className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Gas ($/gal)</label>
                    <input
                        type="number"
                        value={gasPrice}
                        step="0.10"
                        onChange={(e) => setGasPrice(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Car MPG</label>
                    <input
                        type="number"
                        value={mpg}
                        onChange={(e) => setMpg(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
            <div className={`rounded-3xl p-8 text-white space-y-2 shadow-2xl relative overflow-hidden transition-colors duration-500 ${
                (results?.netHourly || 0) < 7.25 ? "bg-red-900 shadow-red-900/20" : 
                (results?.netHourly || 0) < 15 ? "bg-yellow-600 shadow-yellow-900/20" : 
                "bg-emerald-900 shadow-emerald-900/20"
            }`}>
                <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">True Hourly Wage</p>
                    <h3 className="text-6xl font-serif font-bold text-white tracking-tighter">
                        ${formatNumber(results?.netHourly || 0)}
                    </h3>
                    <p className="text-white/80 font-medium mt-2">after expenses & estimated taxes</p>
                </div>
                {(results?.netHourly || 0) < 10 && (
                    <div className="absolute bottom-4 right-4 bg-black/20 backdrop-blur-sm p-2 rounded-lg flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-white" />
                        <span className="text-xs font-bold text-white">Low Earnings Warning</span>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
                    <div className="flex items-center gap-2 mb-2 text-slate-500 dark:text-slate-400">
                        <Fuel className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase">Expenses</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                        -${formatNumber(results?.totalExpenses || 0)}
                    </p>
                </div>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
                    <div className="flex items-center gap-2 mb-2 text-slate-500 dark:text-slate-400">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase">Gross Hourly</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                        ${formatNumber(results?.grossHourly || 0)}
                    </p>
                </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-between">
                    <span>Breakdown</span>
                </h4>
                <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Gross</span>
                        <span className="font-bold text-slate-900 dark:text-white">${formatNumber(grossEarnings)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-red-500">Expenses</span>
                        <span className="font-bold text-red-500">-${formatNumber(results?.totalExpenses || 0)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold border-t border-slate-300 dark:border-slate-600 pt-2">
                        <span className="text-emerald-700 dark:text-emerald-400">Net</span>
                        <span className="text-emerald-700 dark:text-emerald-400">${formatNumber(results?.takeHomePay || 0)}</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}