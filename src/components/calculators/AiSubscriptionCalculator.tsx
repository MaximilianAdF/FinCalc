"use client";

import { useState, useEffect } from "react";
import { Cpu, Plus, Trash2, Clock, TrendingUp } from "lucide-react";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

type Subscription = {
  id: string;
  name: string;
  cost: number;
  hoursSaved: number;
};

export function AiSubscriptionCalculator() {
  const [hourlyRate, setHourlyRate] = useState<number>(50);
  const [tools, setTools] = useState<Subscription[]>([
    { id: "1", name: "ChatGPT Plus", cost: 20, hoursSaved: 4 },
    { id: "2", name: "Midjourney", cost: 30, hoursSaved: 2 },
    { id: "3", name: "GitHub Copilot", cost: 10, hoursSaved: 5 },
  ]);

  const [results, setResults] = useState<{
    totalCost: number;
    totalHoursSaved: number;
    valueCreated: number;
    netROI: number;
    roiPercentage: number;
  } | null>(null);

  const addTool = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setTools([...tools, { id: newId, name: "New Tool", cost: 10, hoursSaved: 1 }]);
  };

  const removeTool = (id: string) => {
    setTools(tools.filter((t) => t.id !== id));
  };

  const updateTool = (id: string, field: keyof Subscription, value: string | number) => {
    setTools(tools.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
  };

  useEffect(() => {
    calculate();
  }, [hourlyRate, tools]);

  const calculate = () => {
    const totalCost = tools.reduce((sum, t) => sum + t.cost, 0);
    const totalHoursSaved = tools.reduce((sum, t) => sum + t.hoursSaved, 0);
    const valueCreated = totalHoursSaved * hourlyRate;
    const netROI = valueCreated - totalCost;
    const roiPercentage = totalCost > 0 ? (netROI / totalCost) * 100 : 0;

    setResults({
      totalCost,
      totalHoursSaved,
      valueCreated,
      netROI,
      roiPercentage
    });
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-8">
          
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-emerald-500" />
                Your AI Stack
            </h3>
            
            <div className="space-y-4">
                <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    Your Hourly Value ($)
                    <InfoTooltip content="What is an hour of your time (or your employee's time) worth? This determines the ROI." />
                </label>
                <input
                    type="number"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="block w-full pl-4 pr-12 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 focus:border-emerald-500 dark:bg-slate-900 dark:border-slate-700 dark:text-white font-bold text-lg shadow-sm"
                />
            </div>

            <div className="space-y-3">
                {tools.map((tool) => (
                    <div key={tool.id} className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3 shadow-sm relative group transition-all hover:border-emerald-200 dark:hover:border-emerald-900/50">
                        <button 
                            onClick={() => removeTool(tool.id)}
                            className="absolute top-2 right-2 text-slate-300 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                        
                        <div className="grid grid-cols-12 gap-4 items-end">
                            <div className="col-span-6">
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Tool Name</label>
                                <input 
                                    type="text" 
                                    value={tool.name} 
                                    onChange={(e) => updateTool(tool.id, "name", e.target.value)}
                                    className="w-full mt-1 bg-transparent border-b border-slate-200 dark:border-slate-700 focus:border-emerald-500 outline-none text-slate-900 dark:text-white font-medium pb-1"
                                />
                            </div>
                            <div className="col-span-3">
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Cost ($)</label>
                                <input 
                                    type="number" 
                                    value={tool.cost} 
                                    onChange={(e) => updateTool(tool.id, "cost", Number(e.target.value))}
                                    className="w-full mt-1 bg-transparent border-b border-slate-200 dark:border-slate-700 focus:border-emerald-500 outline-none text-slate-900 dark:text-white font-medium pb-1"
                                />
                            </div>
                            <div className="col-span-3">
                                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Hrs Saved</label>
                                <input 
                                    type="number" 
                                    value={tool.hoursSaved} 
                                    onChange={(e) => updateTool(tool.id, "hoursSaved", Number(e.target.value))}
                                    className="w-full mt-1 bg-transparent border-b border-slate-200 dark:border-slate-700 focus:border-emerald-500 outline-none text-slate-900 dark:text-white font-medium pb-1"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button 
                onClick={addTool}
                className="w-full py-3 rounded-xl border-2 border-dashed border-slate-200 hover:border-emerald-400 hover:bg-emerald-50 text-slate-500 hover:text-emerald-700 font-bold transition-all flex items-center justify-center gap-2 dark:border-slate-700 dark:hover:border-emerald-900 dark:hover:bg-emerald-900/20 dark:text-slate-400"
            >
                <Plus className="w-4 h-4" /> Add Another Tool
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white space-y-8 shadow-2xl relative overflow-hidden flex flex-col justify-center">
             <div className="absolute top-0 right-0 p-6 opacity-10">
                <Clock className="w-48 h-48 text-emerald-500" />
            </div>

            <div className="relative z-10">
                <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Net Value Created</p>
                <h3 className="text-5xl font-serif font-bold text-emerald-400 flex items-center gap-3">
                    ${results?.netROI.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    <span className="text-lg text-white font-sans font-normal opacity-60">/mo</span>
                </h3>
                <p className="text-white/80 text-sm mt-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    {results?.roiPercentage.toFixed(0)}% ROI on subscription spend
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Total Monthly Cost</p>
                    <p className="text-xl font-bold text-red-300">
                        ${results?.totalCost.toLocaleString()}
                    </p>
                </div>
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <p className="text-xs text-white/70 uppercase font-bold mb-1">Total Time Saved</p>
                    <p className="text-xl font-bold text-white">
                        {results?.totalHoursSaved} Hours
                    </p>
                </div>
            </div>

            <div className="relative z-10 bg-black/20 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-sm text-slate-300 leading-relaxed">
                    By spending <strong>${results?.totalCost}</strong> on AI, you are generating <strong>${results?.valueCreated.toLocaleString()}</strong> worth of productivity. This is equivalent to hiring a part-time assistant for ${((results?.totalCost || 0) / (results?.totalHoursSaved || 1)).toLocaleString(undefined, { style: 'currency', currency: 'USD' })}/hour.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
}
