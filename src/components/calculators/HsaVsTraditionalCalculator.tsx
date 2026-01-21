"use client";

import { useState, useMemo, useEffect } from "react";
import { HeartPulse, DollarSign, PiggyBank } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

export function HsaVsTraditionalCalculator() {
  // Inputs
  const [hsaPremium, setHsaPremium] = useState<number>(100);
  const [hsaDeductible, setHsaDeductible] = useState<number>(3000);
  const [tradPremium, setTradPremium] = useState<number>(250);
  const [tradDeductible, setTradDeductible] = useState<number>(1000);
  const [expectedMedicalSpend, setExpectedMedicalSpend] = useState<number>(2000);
  const [taxBracket, setTaxBracket] = useState<number>(24);
  const [employerHsaContrib, setEmployerHsaContrib] = useState<number>(500);

  // Load saved state
  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_latest_HSA vs Traditional");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.hsaPremium) setHsaPremium(Number(data.hsaPremium));
        if (data.hsaDeductible) setHsaDeductible(Number(data.hsaDeductible));
        if (data.tradPremium) setTradPremium(Number(data.tradPremium));
        if (data.tradDeductible) setTradDeductible(Number(data.tradDeductible));
        if (data.expectedMedicalSpend) setExpectedMedicalSpend(Number(data.expectedMedicalSpend));
        if (data.employerHsaContrib) setEmployerHsaContrib(Number(data.employerHsaContrib));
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
    // 1. Fixed Costs (Premiums)
    const annualHsaPremium = hsaPremium * 12;
    const annualTradPremium = tradPremium * 12;

    // 2. Out of Pocket Costs
    // Simplified: Assumes you pay 100% until deductible, then 0% (for comparison sake, though coinsurance exists)
    const hsaOutOfPocket = Math.min(expectedMedicalSpend, hsaDeductible);
    const tradOutOfPocket = Math.min(expectedMedicalSpend, tradDeductible);

    // 3. Tax Savings (HSA only)
    // You can contribute up to limit (approx $4150 for self). Assuming you pay deductible from HSA?
    // Let's assume you contribute at least enough to cover your spend, tax free.
    const taxSavings = (hsaOutOfPocket * (taxBracket / 100)); // Immediate discount on medical spend

    // 4. Total Net Cost
    const totalHsaCost = annualHsaPremium + hsaOutOfPocket - employerHsaContrib - taxSavings;
    const totalTradCost = annualTradPremium + tradOutOfPocket;

    const savings = totalTradCost - totalHsaCost;
    const winner = savings > 0 ? "HSA" : "Traditional";

    return {
      annualHsaPremium,
      annualTradPremium,
      hsaOutOfPocket,
      tradOutOfPocket,
      taxSavings,
      totalHsaCost,
      totalTradCost,
      savings,
      winner,
      employerHsaContrib
    };
  }, [hsaPremium, hsaDeductible, tradPremium, tradDeductible, expectedMedicalSpend, taxBracket, employerHsaContrib]);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-5 space-y-8">
          <section className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-6">
              <HeartPulse className="w-5 h-5 text-emerald-500" />
              Plan Details
            </h3>
            
            <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                    <h4 className="text-xs font-bold uppercase text-emerald-600 mb-3">HSA / HDHP Plan</h4>
                    <div className="space-y-3">
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase text-slate-500">Monthly Premium</label>
                            <input type="number" value={hsaPremium} onChange={(e) => setHsaPremium(Number(e.target.value))} className="w-full p-2 rounded border" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase text-slate-500">Deductible</label>
                            <input type="number" value={hsaDeductible} onChange={(e) => setHsaDeductible(Number(e.target.value))} className="w-full p-2 rounded border" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase text-slate-500">Employer Contrib.</label>
                            <input type="number" value={employerHsaContrib} onChange={(e) => setEmployerHsaContrib(Number(e.target.value))} className="w-full p-2 rounded border" />
                        </div>
                    </div>
                </div>
                <div>
                    <h4 className="text-xs font-bold uppercase text-blue-600 mb-3">Traditional / PPO</h4>
                    <div className="space-y-3">
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase text-slate-500">Monthly Premium</label>
                            <input type="number" value={tradPremium} onChange={(e) => setTradPremium(Number(e.target.value))} className="w-full p-2 rounded border" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase text-slate-500">Deductible</label>
                            <input type="number" value={tradDeductible} onChange={(e) => setTradDeductible(Number(e.target.value))} className="w-full p-2 rounded border" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Est. Annual Medical Spend</label>
                <input type="number" value={expectedMedicalSpend} onChange={(e) => setExpectedMedicalSpend(Number(e.target.value))} className="w-full p-3 rounded-xl border font-bold" />
            </div>
          </section>
        </div>

        <div className="xl:col-span-7 space-y-8">
            <div className={`rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden transition-colors duration-500 ${
                results.winner === "HSA" ? "bg-emerald-600 shadow-emerald-500/30" : "bg-blue-600 shadow-blue-500/30"
            }`}>
                <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Recommended Plan</p>
                    <h3 className="text-6xl font-serif font-bold text-white tracking-tighter mb-4">
                        {results.winner} Plan
                    </h3>
                    <p className="text-white/90 text-lg">
                        You save <strong>{formatCurrency(Math.abs(results.savings))}</strong> per year.
                    </p>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                <h4 className="font-bold mb-4">Cost Breakdown</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="font-bold text-emerald-600 mb-2">HSA Costs</p>
                        <div className="space-y-1 text-slate-600">
                            <div className="flex justify-between"><span>Premiums:</span> <span>{formatCurrency(results.annualHsaPremium)}</span></div>
                            <div className="flex justify-between"><span>Medical:</span> <span>{formatCurrency(results.hsaOutOfPocket)}</span></div>
                            <div className="flex justify-between text-emerald-600"><span>- Employer:</span> <span>{formatCurrency(results.employerHsaContrib)}</span></div>
                            <div className="flex justify-between text-emerald-600"><span>- Tax Savings:</span> <span>{formatCurrency(results.taxSavings)}</span></div>
                            <div className="border-t pt-1 mt-1 font-bold flex justify-between text-slate-900"><span>Total:</span> <span>{formatCurrency(results.totalHsaCost)}</span></div>
                        </div>
                    </div>
                    <div>
                        <p className="font-bold text-blue-600 mb-2">Traditional Costs</p>
                        <div className="space-y-1 text-slate-600">
                            <div className="flex justify-between"><span>Premiums:</span> <span>{formatCurrency(results.annualTradPremium)}</span></div>
                            <div className="flex justify-between"><span>Medical:</span> <span>{formatCurrency(results.tradOutOfPocket)}</span></div>
                            <div className="border-t pt-1 mt-1 font-bold flex justify-between text-slate-900"><span>Total:</span> <span>{formatCurrency(results.totalTradCost)}</span></div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
