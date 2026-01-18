import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology & Mission - Simple Finance Calc",
  description: "Our approach to financial modeling, data integrity, and user empowerment.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-20 max-w-5xl">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <article className="lg:col-span-3 space-y-12">
             {/* Header Section */}
            <header className="space-y-6 border-b border-slate-200 dark:border-slate-800 pb-10">
                <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Our Mission & Methodology
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                Democratizing professional-grade financial analysis. We bridge the gap between complex spreadsheets and user-friendly tools.
                </p>
            </header>

            {/* Core Values Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 text-emerald-700 dark:text-emerald-400">Precision First</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        Our algorithms are rigorously tested against banking standards. We account for leap years, compounding intervals, and tax bracket adjustments.
                    </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 text-emerald-700 dark:text-emerald-400">Privacy Centric</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        We believe your finances are private. All calculations happen in your browser. No data is sent to our servers or stored in databases.
                    </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 text-emerald-700 dark:text-emerald-400">Real-World Relevance</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        We build for the modern economy: Gig workers, Crypto investors, and F.I.R.E. aspirants. Our tools solve 2026 problems, not 1990 ones.
                    </p>
                </div>
            </section>

            {/* Methodology Detail */}
            <section className="prose prose-slate dark:prose-invert prose-headings:font-serif prose-headings:font-bold prose-a:text-emerald-600 max-w-none">
                <h2>How We Build Calculators</h2>
                <p>
                    Unlike many finance sites that use generic plugins, every tool on SimpleFinanceCalc is custom-coded by developers with financial domain expertise. Here is our standard development lifecycle:
                </p>
                <ol>
                    <li><strong>Research:</strong> We review IRS publications, loan amortization standards (Regulation Z), and SEC guidelines.</li>
                    <li><strong>Modeling:</strong> We build a spreadsheet prototype to verify the math against known scenarios.</li>
                    <li><strong>Implementation:</strong> We code the logic in TypeScript, ensuring type safety and edge-case handling (e.g., negative interest rates, leap years).</li>
                    <li><strong>Verification:</strong> We run automated tests to compare our results against industry-standard benchmarks.</li>
                </ol>

                <h2>Why F.I.R.E. and Gig Economy?</h2>
                <p>
                    Traditional financial advice often ignores the two biggest shifts in the modern workforce: the desire for early financial independence (F.I.R.E.) and the rise of freelance/contract work. 
                </p>
                <p>
                    A standard retirement calculator assumes you will work 40 hours a week until age 65. Our <strong>Coast FIRE</strong> and <strong>Barista FIRE</strong> tools assume you might want to front-load your savings and switch careers at 40. Our <strong>Gig Economy</strong> tools account for self-employment taxes that W-2 employees never see.
                </p>
            </section>
        </article>

        <aside className="space-y-8">
             <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 dark:bg-slate-900/50 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Advertisement</span>
                <div className="w-full h-[600px] bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-center p-4 text-slate-300 text-sm">
                    Sidebar Ad Unit<br/>(160x600)
                </div>
            </div>
        </aside>
      </div>
    </div>
  );
}
