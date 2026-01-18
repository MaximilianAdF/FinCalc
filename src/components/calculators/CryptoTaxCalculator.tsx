"use client";

import { useState, useEffect } from "react";
import { Bitcoin, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function CryptoTaxCalculator() {
  // Inputs
  const [purchasePrice, setPurchasePrice] = useState<number>(30000);
  const [salePrice, setSalePrice] = useState<number>(45000);
  const [quantity, setQuantity] = useState<number>(0.5);
  const [holdingPeriod, setHoldingPeriod] = useState<"short" | "long">("short");
  const [annualIncome, setAnnualIncome] = useState<number>(75000);
  const [filingStatus, setFilingStatus] = useState<"single" | "married">("single");

  // Outputs
  const [results, setResults] = useState<{
    costBasis: number;
    saleValue: number;
    grossProfit: number;
    taxRate: number;
    estimatedTax: number;
    netProfit: number;
  } | null>(null);

  useEffect(() => {
    calculate();
  }, [purchasePrice, salePrice, quantity, holdingPeriod, annualIncome, filingStatus]);

  const calculate = () => {
    const costBasis = purchasePrice * quantity;
    const saleValue = salePrice * quantity;
    const grossProfit = saleValue - costBasis;

    let taxRate = 0;

    if (grossProfit > 0) {
        if (holdingPeriod === "short") {
            // Short Term = Ordinary Income Brackets (2025/2026 est)
            // Simplified brackets for estimation
            if (annualIncome < 11600) taxRate = 10;
            else if (annualIncome < 47150) taxRate = 12;
            else if (annualIncome < 100525) taxRate = 22;
            else if (annualIncome < 191950) taxRate = 24;
            else if (annualIncome < 243725) taxRate = 32;
            else if (annualIncome < 609350) taxRate = 35;
            else taxRate = 37;
        } else {
            // Long Term Capital Gains Brackets
            if (filingStatus === "single") {
                if (annualIncome < 47025) taxRate = 0;
                else if (annualIncome < 518900) taxRate = 15;
                else taxRate = 20;
            } else {
                if (annualIncome < 94050) taxRate = 0;
                else if (annualIncome < 583750) taxRate = 15;
                else taxRate = 20;
            }
        }
    }

    const estimatedTax = grossProfit > 0 ? grossProfit * (taxRate / 100) : 0;
    const netProfit = grossProfit - estimatedTax;

    setResults({
        costBasis,
        saleValue,
        grossProfit,
        taxRate,
        estimatedTax,
        netProfit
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
                Buy Price ($)
                <InfoTooltip content="The price of the coin when you bought it." />
                </label>
                <div className="relative">
                <input
                    type="number"
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(Number(e.target.value))}
                    className="block w-full pl-4 pr-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                />
                </div>
            </div>
            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                Sell Price ($)
                <InfoTooltip content="The price of the coin when you sold it (or current price)." />
                </label>
                <div className="relative">
                <input
                    type="number"
                    value={salePrice}
                    onChange={(e) => setSalePrice(Number(e.target.value))}
                    className="block w-full pl-4 pr-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                />
                </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
              Quantity (Coins)
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.01"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
             <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-500" />
                Tax Details
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
                <button 
                    onClick={() => setHoldingPeriod("short")}
                    className={`p-4 rounded-xl border text-sm font-bold transition-all ${holdingPeriod === "short" ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400'}`}
                >
                    Short Term
                    <span className="block text-xs font-normal opacity-70 mt-1">&lt; 1 Year</span>
                </button>
                <button 
                    onClick={() => setHoldingPeriod("long")}
                    className={`p-4 rounded-xl border text-sm font-bold transition-all ${holdingPeriod === "long" ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400'}`}
                >
                    Long Term
                    <span className="block text-xs font-normal opacity-70 mt-1">&gt; 1 Year</span>
                </button>
            </div>

            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Annual Income ($)
                    <InfoTooltip content="Your total taxable income. This determines your tax bracket." />
                </label>
                <input
                    type="number"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(Number(e.target.value))}
                    className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none shadow-sm"
                />
            </div>

             <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" checked={filingStatus === "single"} onChange={() => setFilingStatus("single")} className="accent-emerald-500 w-4 h-4" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Single Filer</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" checked={filingStatus === "married"} onChange={() => setFilingStatus("married")} className="accent-emerald-500 w-4 h-4" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Married (Joint)</span>
                </label>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className={`rounded-3xl p-8 text-white space-y-8 shadow-2xl relative overflow-hidden flex flex-col justify-center transition-colors duration-500 ${
            (results?.grossProfit || 0) >= 0 ? "bg-emerald-900 shadow-emerald-900/20" : "bg-red-900 shadow-red-900/20"
        }`}>
             <div className="absolute top-0 right-0 p-6 opacity-10">
                <Bitcoin className="w-48 h-48 text-white" />
            </div>

            <div className="relative z-10">
                <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Net Profit</p>
                <h3 className="text-5xl font-serif font-bold text-white flex items-center gap-3">
                    ${results?.netProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h3>
                <p className="text-white/80 text-sm mt-2 flex items-center gap-2">
                    {(results?.grossProfit || 0) >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {results?.grossProfit && results.costBasis ? ((results.netProfit / results.costBasis) * 100).toFixed(2) : 0}% Return
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Gross Profit</p>
                    <p className={`text-xl font-bold ${(results?.grossProfit || 0) >= 0 ? "text-white" : "text-red-300"}`}>
                        ${results?.grossProfit.toLocaleString()}
                    </p>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Est. Tax ({results?.taxRate}%)</p>
                    <p className="text-xl font-bold text-red-300">
                        ${results?.estimatedTax.toLocaleString()}
                    </p>
                </div>
            </div>

            <div className="relative z-10 bg-black/20 rounded-xl p-4 backdrop-blur-sm space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-white/70">Cost Basis</span>
                    <span className="font-bold text-white">${results?.costBasis.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-white/70">Sale Value</span>
                    <span className="font-bold text-white">${results?.saleValue.toLocaleString()}</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
