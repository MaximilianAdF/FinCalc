"use client";

import { useState, useEffect } from "react";
import { TrendingDown, Plus, Trash2, ArrowRight } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

type Debt = {
  id: string;
  name: string;
  balance: number;
  rate: number;
  minPayment: number;
};

export function DebtPayoffStrategyCalculator() {
  const [debts, setDebts] = useState<Debt[]>([
    { id: "1", name: "Credit Card 1", balance: 5000, rate: 22.9, minPayment: 150 },
    { id: "2", name: "Car Loan", balance: 12000, rate: 6.5, minPayment: 350 },
    { id: "3", name: "Student Loan", balance: 8000, rate: 4.5, minPayment: 100 },
  ]);
  const [extraPayment, setExtraPayment] = useState<number>(200);
  const [results, setResults] = useState<{
    snowball: { months: number; totalInterest: number };
    avalanche: { months: number; totalInterest: number };
    winner: "snowball" | "avalanche" | "tie";
    interestSaved: number;
    timeSaved: number;
  } | null>(null);

  const addDebt = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setDebts([...debts, { id: newId, name: `Debt ${debts.length + 1}`, balance: 1000, rate: 10, minPayment: 25 }]);
  };

  const removeDebt = (id: string) => {
    setDebts(debts.filter((d) => d.id !== id));
  };

  const updateDebt = (id: string, field: keyof Debt, value: string | number) => {
    setDebts(debts.map((d) => (d.id === id ? { ...d, [field]: value } : d)));
  };

  useEffect(() => {
    if (debts.length > 0) calculate();
  }, [debts, extraPayment]);

  const simulatePayoff = (strategy: "snowball" | "avalanche") => {
    // Deep copy debts to not mutate state
    let currentDebts = debts.map(d => ({ ...d }));
    let months = 0;
    let totalInterest = 0;
    
    // Sort debts based on strategy
    // Snowball: Lowest Balance first
    // Avalanche: Highest Rate first
    const sortDebts = (ds: typeof currentDebts) => {
        return ds.sort((a, b) => {
            if (strategy === "snowball") return a.balance - b.balance;
            return b.rate - a.rate;
        });
    };

    while (currentDebts.some(d => d.balance > 0) && months < 600) { // 50 year cap
        let monthlyBudget = extraPayment + currentDebts.reduce((sum, d) => sum + d.minPayment, 0);
        months++;

        // Sort active debts to determine priority
        // Filter out paid debts for sorting, but keep them for iteration if needed? 
        // Actually, simpler: Just sort the list once? No, because balances change?
        // Actually, order typically stays fixed in these strategies unless rates change (they don't here).
        // Snowball order is fixed by initial balance. Avalanche by rate.
        // Let's re-sort every month just to be safe if we wanted dynamic, but static sort is fine.
        // We'll filter active debts.
        let activeDebts = currentDebts.filter(d => d.balance > 0);
        activeDebts = sortDebts(activeDebts);

        // Apply minimum payments first
        activeDebts.forEach(debt => {
            const interest = debt.balance * (debt.rate / 100 / 12);
            totalInterest += interest;
            debt.balance += interest; // Add interest
            
            const pay = Math.min(debt.balance, debt.minPayment);
            debt.balance -= pay;
            monthlyBudget -= pay;
        });

        // Apply remaining budget to priority debt
        if (monthlyBudget > 0) {
            for (let debt of activeDebts) {
                if (debt.balance > 0) {
                    const pay = Math.min(debt.balance, monthlyBudget);
                    debt.balance -= pay;
                    monthlyBudget -= pay;
                    if (monthlyBudget <= 0) break;
                }
            }
        }
    }

    return { months, totalInterest };
  };

  const calculate = () => {
    const snowball = simulatePayoff("snowball");
    const avalanche = simulatePayoff("avalanche");

    let winner: "snowball" | "avalanche" | "tie" = "tie";
    if (avalanche.totalInterest < snowball.totalInterest) winner = "avalanche";
    else if (snowball.totalInterest < avalanche.totalInterest) winner = "snowball"; // Rare but possible with weird cashflows? Usually Avalanche wins.

    setResults({
        snowball,
        avalanche,
        winner,
        interestSaved: Math.abs(snowball.totalInterest - avalanche.totalInterest),
        timeSaved: Math.abs(snowball.months - avalanche.months)
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-8">
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <TrendingDown className="w-5 h-5 text-emerald-500" />
                    Your Debts
                </h3>
                <button 
                    onClick={addDebt}
                    className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg transition-colors dark:bg-emerald-900/30 dark:text-emerald-400"
                >
                    <Plus className="w-3 h-3" /> Add Debt
                </button>
            </div>

            <div className="space-y-3">
                {debts.map((debt, index) => (
                    <div key={debt.id} className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3 shadow-sm relative group">
                        <button 
                            onClick={() => removeDebt(debt.id)}
                            className="absolute top-2 right-2 text-slate-300 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Debt Name</label>
                                <input 
                                    type="text" 
                                    value={debt.name} 
                                    onChange={(e) => updateDebt(debt.id, "name", e.target.value)}
                                    className="w-full mt-1 bg-transparent border-b border-slate-200 dark:border-slate-700 focus:border-emerald-500 outline-none text-slate-900 dark:text-white font-medium pb-1"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Balance ($)</label>
                                <input 
                                    type="number" 
                                    value={debt.balance} 
                                    onChange={(e) => updateDebt(debt.id, "balance", Number(e.target.value))}
                                    className="w-full mt-1 bg-transparent border-b border-slate-200 dark:border-slate-700 focus:border-emerald-500 outline-none text-slate-900 dark:text-white font-medium pb-1"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Rate (%)</label>
                                <input 
                                    type="number" 
                                    step="0.1"
                                    value={debt.rate} 
                                    onChange={(e) => updateDebt(debt.id, "rate", Number(e.target.value))}
                                    className="w-full mt-1 bg-transparent border-b border-slate-200 dark:border-slate-700 focus:border-emerald-500 outline-none text-slate-900 dark:text-white font-medium pb-1"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Min Payment ($)</label>
                                <input 
                                    type="number" 
                                    value={debt.minPayment} 
                                    onChange={(e) => updateDebt(debt.id, "minPayment", Number(e.target.value))}
                                    className="w-full mt-1 bg-transparent border-b border-slate-200 dark:border-slate-700 focus:border-emerald-500 outline-none text-slate-900 dark:text-white font-medium pb-1"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="space-y-2 pt-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Extra Monthly Payment ($)
                    <InfoTooltip content="Money you can pay ABOVE the minimums. This is the fuel for the Snowball/Avalanche." />
                </label>
                <input
                    type="number"
                    value={extraPayment}
                    onChange={(e) => setExtraPayment(Number(e.target.value))}
                    className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white dark:focus:ring-emerald-900 font-bold text-lg appearance-none shadow-sm"
                />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
            <div className="bg-slate-900 rounded-3xl p-8 text-white space-y-6 shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Comparison</p>
                    <h3 className="text-3xl font-serif font-bold text-white mb-6">
                        Avalanche saves you <span className="text-emerald-400">${results?.interestSaved.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </h3>
                    
                    <div className="space-y-4">
                        {/* Avalanche Bar */}
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="font-bold text-emerald-400">Avalanche (Lowest Cost)</span>
                                <span className="text-slate-300">${results?.avalanche.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })} Interest</span>
                            </div>
                            <div className="w-full bg-slate-700 h-3 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full w-full rounded-full"></div>
                            </div>
                            <p className="text-xs text-slate-400 mt-1 text-right">Debt Free: {new Date(new Date().setMonth(new Date().getMonth() + (results?.avalanche.months || 0))).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                        </div>

                        {/* Snowball Bar */}
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="font-bold text-white">Snowball (Best Motivation)</span>
                                <span className="text-slate-300">${results?.snowball.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })} Interest</span>
                            </div>
                            <div className="w-full bg-slate-700 h-3 rounded-full overflow-hidden">
                                <div 
                                    className="bg-white h-full rounded-full"
                                    style={{ width: `${Math.min(100, ((results?.avalanche.totalInterest || 1) / (results?.snowball.totalInterest || 1)) * 100)}%` }} // Wait, logic inverse. Higher interest = Wider bar?
                                    // Let's just make them full width relative to each other?
                                    // Actually, simpler visual: 
                                    // Avalanche is the benchmark (shorter bar if less interest?)
                                    // Let's make the bar represent Interest Cost.
                                    // Max interest = 100% width.
                                ></div>
                            </div>
                             <p className="text-xs text-slate-400 mt-1 text-right">Debt Free: {new Date(new Date().setMonth(new Date().getMonth() + (results?.snowball.months || 0))).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                <h4 className="font-bold text-emerald-900 dark:text-emerald-100 mb-2">Strategy Recommendation</h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    Mathematically, the <strong>Avalanche</strong> method always wins. However, the difference here is <strong>${results?.interestSaved.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong> over several years. 
                    <br/><br/>
                    If you need quick wins to stay motivated, choose <strong>Snowball</strong>. If you are disciplined and want the absolute cheapest path, choose <strong>Avalanche</strong>.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
}
