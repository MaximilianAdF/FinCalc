export const metadata = {
  title: "Financial Disclaimer - Simple Finance Calc",
};

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-20 max-w-5xl">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <article className="lg:col-span-3">
            <header className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-10">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-slate-50 mb-4">Financial Disclaimer</h1>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span>Important Legal Information</span>
                </div>
            </header>

            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
                <div className="bg-red-50 dark:bg-red-900/10 border-l-4 border-red-500 p-6 rounded-r-lg mb-10 not-prose">
                    <h3 className="text-red-800 dark:text-red-200 font-bold text-lg mb-2">Crucial Warning</h3>
                    <p className="text-red-700 dark:text-red-300 m-0">
                        The information provided on this website is for <strong>educational and informational purposes only</strong>. It does not constitute financial, legal, or tax advice.
                    </p>
                </div>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">1. Not Professional Advice</h2>
                <p>
                    The information provided by SimpleFinanceCalc ("we," "us," or "our") on simplefinancecalc.com (the "Site") is for general informational purposes only. All information on the Site is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
                </p>
                <p>
                    <strong>The Site cannot and does not contain financial, tax, legal, or investment advice.</strong> The financial information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. We do not provide any kind of financial advice.
                </p>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">2. Calculator Results</h2>
                <p>
                    The results provided by our calculators are <strong>estimates based on the information you provide</strong> and may not reflect actual results. The calculations are based on assumptions that may not hold true in your specific situation.
                </p>
                <ul className="list-disc pl-6 space-y-2 marker:text-emerald-500">
                    <li>Investment returns are hypothetical and for illustrative purposes only.</li>
                    <li>Tax calculations are estimates and do not replace a professional tax return.</li>
                    <li>Loan amortization schedules may differ slightly from your lender's numbers due to rounding or different compounding methods.</li>
                </ul>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">3. Use at Your Own Risk</h2>
                <p>
                    THE USE OR RELIANCE OF ANY INFORMATION CONTAINED ON THE SITE IS SOLELY AT YOUR OWN RISK.
                </p>
                <p>
                    We shall not be held liable for any decisions made based on the tools or content found on this website. Always consult a certified financial planner (CFP) or certified public accountant (CPA) before making significant financial decisions.
                </p>
            </div>
        </article>

        <aside className="space-y-8">
            <div className="sticky top-24">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-900/50 dark:border-slate-800 mb-8">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block text-center">Sponsored</span>
                    <div className="w-full h-[600px] bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-center text-center p-4 text-slate-300 text-sm">
                        Ad Unit (160x600)
                    </div>
                </div>
            </div>
        </aside>
      </div>
    </div>
  );
}
