"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Trash2, ArrowRight, History } from "lucide-react";

export default function SavedCalculationsPage() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("finance_calc_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const clearHistory = () => {
    if (confirm("Are you sure you want to clear your saved history?")) {
      localStorage.removeItem("finance_calc_history");
      setHistory([]);
    }
  };

  const deleteItem = (id: string) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    localStorage.setItem("finance_calc_history", JSON.stringify(updated));
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="container mx-auto px-4 py-16 lg:py-20 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h1 className="text-4xl font-serif font-bold text-slate-900 dark:text-slate-100 flex items-center gap-3">
              <History className="w-10 h-10 text-emerald-500" />
              Saved Calculations
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Your personal financial snapshots. stored locally on your device.
            </p>
          </div>
          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="text-sm font-bold text-red-500 hover:text-red-600 flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <Trash2 className="w-4 h-4" /> Clear All
            </button>
          )}
        </header>

        {history.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 border-dashed">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 mb-4">
              <History className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No Saved Calculations</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8">
              Use any of our calculators and click "Save Result" to build your history log here.
            </p>
            <Link
              href="/calculators"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-slate-900 dark:bg-emerald-600 text-white font-bold hover:bg-slate-800 dark:hover:bg-emerald-500 transition-all"
            >
              Explore Calculators
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {history.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                      {formatDate(item.date)}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white mt-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {item.calculator}
                    </h3>
                  </div>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    aria-label="Delete saved item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-slate-50 dark:bg-slate-950/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800 mb-4">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-8">
                    {/* Display top 3-4 key results dynamically */}
                    {Object.entries(item.results || {})
                      .slice(0, 6)
                      .map(([key, val]: [string, any]) => (
                        <div key={key}>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1 truncate">
                            {key.replace(/([A-Z])/g, " $1")}
                          </p>
                          <p className="font-bold text-slate-900 dark:text-slate-200 truncate">
                            {typeof val === "number"
                              ? val > 1000
                                ? `$${Math.round(val).toLocaleString()}`
                                : val < 1 && val > 0
                                ? `${(val * 100).toFixed(1)}%`
                                : val.toLocaleString()
                              : String(val)}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="flex justify-end">
                    {/* Logic to create a "Load This State" button would go here, 
                        but it requires updating the specific calculator's local storage key 
                        and then redirecting. For now, we just show the data. 
                    */}
                    <div className="text-xs text-slate-400 italic">
                        Snapshot preserved.
                    </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
