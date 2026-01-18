"use client";

import { useState, useEffect } from "react";
import { Sun, Zap, Check, Home, DollarSign } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function SolarLeaseVsBuyCalculator() {
  // Inputs
  const [avgMonthlyBill, setAvgMonthlyBill] = useState<number>(250);
  
  // System Sizing Logic
  const [systemSize, setSystemSize] = useState<number>(10.0); // kW
  const [pricePerWatt, setPricePerWatt] = useState<number>(3.50); // $/W
  const [systemCost, setSystemCost] = useState<number>(35000); // 10 * 3.50 * 1000

  const [taxCredit, setTaxCredit] = useState<number>(30); // 30%
  const [leaseMonthlyPayment, setLeaseMonthlyPayment] = useState<number>(100); 
  const [leaseEscalator, setLeaseEscalator] = useState<number>(2.9);
  const [utilityInflation, setUtilityInflation] = useState<number>(4.0);

  // Outputs
  const [results, setResults] = useState<{
    buy20YearSavings: number;
    lease20YearSavings: number;
    buyROI: number;
    breakEvenYear: number;
    recommendation: "buy" | "lease" | "neither";
  } | null>(null);

  // Sync Cost -> Size/Price
  const handleCostChange = (newCost: number) => {
      setSystemCost(newCost);
      if (systemSize > 0) {
          setPricePerWatt(newCost / (systemSize * 1000));
      }
  };

  // Sync Size/Price -> Cost
  const handleSizePriceChange = (newSize: number, newPrice: number) => {
      setSystemSize(newSize);
      setPricePerWatt(newPrice);
      setSystemCost(newSize * newPrice * 1000);
  }

  useEffect(() => {
    calculate();
  }, [avgMonthlyBill, systemCost, taxCredit, leaseMonthlyPayment, leaseEscalator, utilityInflation]);

  const calculate = () => {
    // 20 Year Projection
    let totalUtilityCost = 0;
    let totalBuyCost = systemCost - (systemCost * (taxCredit / 100)); // Net cost after ITC
    let totalLeaseCost = 0;
    
    let currentUtilityBill = avgMonthlyBill * 12; // Annual
    let currentLeasePayment = leaseMonthlyPayment * 12; // Annual

    let breakEvenYear = 0;
    let brokeEven = false;

    for (let i = 1; i <= 20; i++) {
        totalUtilityCost += currentUtilityBill;
        totalLeaseCost += currentLeasePayment;

        if (!brokeEven && (totalUtilityCost >= totalBuyCost)) {
            breakEvenYear = i;
            brokeEven = true;
        }

        currentUtilityBill *= (1 + utilityInflation / 100);
        currentLeasePayment *= (1 + leaseEscalator / 100);
    }

    const buy20YearSavings = totalUtilityCost - totalBuyCost;
    const lease20YearSavings = totalUtilityCost - totalLeaseCost;
    const buyROI = ((buy20YearSavings) / totalBuyCost) * 100;

    let recommendation: "buy" | "lease" | "neither" = "neither";
    
    if (buy20YearSavings > lease20YearSavings && buy20YearSavings > 0) {
        recommendation = "buy";
    } else if (lease20YearSavings > buy20YearSavings && lease20YearSavings > 0) {
        recommendation = "lease";
    }

    setResults({
      buy20YearSavings,
      lease20YearSavings,
      buyROI,
      breakEvenYear,
      recommendation
    });
  };

  const setPreset = (size: number) => {
      const p = size < 6 ? 3.50 : size < 10 ? 3.20 : 3.00;
      handleSizePriceChange(size, p);
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-8">
          
          {/* Bill Input */}
          <div className="space-y-4">
            <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
              Avg. Monthly Electric Bill ($)
              <InfoTooltip content="Your average monthly electricity bill from the utility company before installing solar." />
            </label>
            <div className="relative">
              <input
                type="number"
                value={avgMonthlyBill}
                onChange={(e) => setAvgMonthlyBill(Number(e.target.value))}
                className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none shadow-sm"
              />
            </div>
          </div>

          {/* System Sizing Section */}
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
             <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Sun className="w-5 h-5 text-yellow-500" />
                System Sizing
            </h3>
            
            {/* Presets */}
            <div className="grid grid-cols-3 gap-2">
                <button 
                    onClick={() => setPreset(4)}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all ${systemSize === 4 ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400'}`}
                >
                    Small Home
                    <span className="block text-xs opacity-70">4 kW</span>
                </button>
                <button 
                    onClick={() => setPreset(8)}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all ${systemSize === 8 ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400'}`}
                >
                    Avg. Home
                    <span className="block text-xs opacity-70">8 kW</span>
                </button>
                <button 
                    onClick={() => setPreset(12)}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all ${systemSize === 12 ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400'}`}
                >
                    Large Home
                    <span className="block text-xs opacity-70">12 kW</span>
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        System Size (kW)
                        <InfoTooltip content="The total power output of your solar panels. Most residential systems are between 5 kW and 10 kW." />
                    </label>
                    <input
                        type="number"
                        step="0.5"
                        value={systemSize}
                        onChange={(e) => handleSizePriceChange(Number(e.target.value), pricePerWatt)}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Price ($/Watt)
                        <InfoTooltip content="The average cost per watt of solar installed. National average is around $3.00 to $3.50." />
                    </label>
                    <input
                        type="number"
                        step="0.05"
                        value={pricePerWatt}
                        onChange={(e) => handleSizePriceChange(systemSize, Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Total System Cost ($)
                    <InfoTooltip content="The cash price of the system before any tax credits or incentives are applied." />
                </label>
                <div className="relative">
                    <input
                        type="number"
                        value={Math.round(systemCost)}
                        onChange={(e) => handleCostChange(Number(e.target.value))}
                        className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none shadow-sm"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                        <DollarSign className="w-4 h-4 text-slate-400" />
                    </div>
                </div>
            </div>
            
            <div className="space-y-2">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Tax Credit (%)
                    <InfoTooltip content="The Federal Investment Tax Credit (ITC). It allows you to deduct 30% of the cost of installing a solar energy system from your federal taxes." />
                </label>
                <input
                    type="number"
                    value={taxCredit}
                    onChange={(e) => setTaxCredit(Number(e.target.value))}
                    className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none shadow-sm"
                />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-500" />
                Lease Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                        Mo. Payment ($)
                        <InfoTooltip content="The starting monthly payment for the solar lease or Power Purchase Agreement (PPA)." />
                    </label>
                    <input
                        type="number"
                        value={leaseMonthlyPayment}
                        onChange={(e) => setLeaseMonthlyPayment(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
                <div className="space-y-2">
                    <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                        Escalator (%)
                        <InfoTooltip content="The annual percentage increase in your lease payment. A 2.9% escalator means your payment goes up 2.9% every year." />
                    </label>
                    <input
                        type="number"
                        step="0.1"
                        value={leaseEscalator}
                        onChange={(e) => setLeaseEscalator(Number(e.target.value))}
                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold shadow-sm"
                    />
                </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white space-y-8 shadow-2xl relative overflow-hidden flex flex-col justify-center">
             <div className="absolute top-0 right-0 p-6 opacity-10">
                <Home className="w-48 h-48 text-emerald-500" />
            </div>

            <div className="relative z-10">
                <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Verdict</p>
                <h3 className="text-4xl font-serif font-bold text-white capitalize flex items-center gap-3">
                    {results?.recommendation === "buy" ? (
                        <>
                            <span className="text-emerald-400">Buy It</span>
                            <Check className="w-8 h-8 text-emerald-400" />
                        </>
                    ) : results?.recommendation === "lease" ? (
                        <>
                            <span className="text-yellow-400">Lease It</span>
                            <Zap className="w-8 h-8 text-yellow-400" />
                        </>
                    ) : (
                        <span className="text-slate-400">Don't Switch</span>
                    )}
                </h3>
                <p className="text-slate-400 text-sm mt-2 max-w-xs">
                    {results?.recommendation === "buy" 
                        ? "Owning maximizes long-term savings (~3x more than leasing)." 
                        : results?.recommendation === "lease" 
                        ? "Leasing wins here because the system cost is high relative to the lease payment." 
                        : "Neither option saves money compared to your current utility bill."}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className={`p-4 rounded-xl border transition-colors ${results?.recommendation === "buy" ? "bg-emerald-900/30 border-emerald-500/50" : "bg-white/5 border-white/10"}`}>
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Buy: 20yr Savings</p>
                    <p className="text-2xl font-bold text-white">${results?.buy20YearSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                    <p className="text-xs text-emerald-400 mt-1">Break-even: Year {results?.breakEvenYear}</p>
                </div>
                <div className={`p-4 rounded-xl border transition-colors ${results?.recommendation === "lease" ? "bg-yellow-900/30 border-yellow-500/50" : "bg-white/5 border-white/10"}`}>
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Lease: 20yr Savings</p>
                    <p className="text-2xl font-bold text-white">${results?.lease20YearSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                    <p className="text-xs text-slate-400 mt-1">Zero Down</p>
                </div>
            </div>

            <div className="relative z-10 space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                    <span>Year 0</span>
                    <span>ROI Break-Even</span>
                    <span>Year 20</span>
                </div>
                <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden relative">
                    <div 
                        className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-full rounded-full transition-all duration-1000 relative" 
                        style={{ width: `${Math.min(((results?.breakEvenYear || 0) / 20) * 100, 100)}%` }}
                    >
                        <div className="absolute right-0 top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_white]"></div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}