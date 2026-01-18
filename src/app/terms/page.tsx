export const metadata = {
  title: "Terms of Service - Simple Finance Calc",
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-20 max-w-5xl">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <article className="lg:col-span-3">
            <header className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-10">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-slate-50 mb-4">Terms of Service</h1>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span>Effective Date: January 1, 2026</span>
                    <span>•</span>
                    <span>Last Updated: {new Date().toLocaleDateString()}</span>
                </div>
            </header>

            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
                <p className="lead text-xl text-slate-600 dark:text-slate-300">
                    Welcome to <strong>SimpleFinanceCalc</strong>. By accessing this website, you agree to comply with and be bound by the following terms and conditions of use.
                </p>

                <hr className="my-10 border-slate-200 dark:border-slate-800" />

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">1. Acceptance of Terms</h2>
                <p>
                    By accessing this Website, accessible from simplefinancecalc.com, you are agreeing to be bound by these Website Terms and Conditions of Use and agree that you are responsible for the agreement with any applicable local laws. If you disagree with any of these terms, you are prohibited from accessing this site.
                </p>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">2. Use License</h2>
                <p>
                    Permission is granted to temporarily download one copy of the materials on SimpleFinanceCalc's Website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc pl-6 space-y-2 marker:text-emerald-500">
                    <li>Modify or copy the materials;</li>
                    <li>Use the materials for any commercial purpose or for any public display;</li>
                    <li>Attempt to reverse engineer any software contained on SimpleFinanceCalc's Website;</li>
                    <li>Remove any copyright or other proprietary notations from the materials; or</li>
                    <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
                </ul>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">3. Disclaimer</h2>
                <div className="bg-emerald-50 dark:bg-emerald-900/10 border-l-4 border-emerald-500 p-6 rounded-r-lg my-6 not-prose">
                    <p className="text-emerald-900 dark:text-emerald-100 font-medium m-0">
                        <strong>Note:</strong> All materials on SimpleFinanceCalc's Website are provided "as is". We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties.
                    </p>
                </div>
                <p>
                    Furthermore, SimpleFinanceCalc does not make any representations concerning the accuracy or reliability of the use of the materials on its Website or otherwise relating to such materials or any sites linked to this Website.
                </p>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">4. Limitations</h2>
                <p>
                    In no event shall SimpleFinanceCalc or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on SimpleFinanceCalc's Website.
                </p>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">5. Revisions and Errata</h2>
                <p>
                    The materials appearing on SimpleFinanceCalc's Website may include technical, typographical, or photographic errors. SimpleFinanceCalc does not promise that any of the materials in this Website are accurate, complete, or current. SimpleFinanceCalc may change the materials contained on its Website at any time without notice.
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
