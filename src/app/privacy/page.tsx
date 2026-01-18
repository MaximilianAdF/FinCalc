export const metadata = {
  title: "Privacy Policy - Simple Finance Calc",
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-20 max-w-5xl">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <article className="lg:col-span-3">
            <header className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-10">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-slate-50 mb-4">Privacy Policy</h1>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span>Effective Date: January 1, 2026</span>
                    <span>•</span>
                    <span>Last Updated: {new Date().toLocaleDateString()}</span>
                </div>
            </header>

            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
                <p className="lead text-xl text-slate-600 dark:text-slate-300">
                    At <strong>SimpleFinanceCalc</strong>, we believe your financial data is personal. That's why we've designed our tools to process calculations locally in your browser whenever possible. This Privacy Policy outlines what little information we do collect and how we use it.
                </p>

                <hr className="my-10 border-slate-200 dark:border-slate-800" />

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">1. Information We Collect</h2>
                <p>
                    We collect minimal data to ensure our website functions correctly and to improve user experience. This includes:
                </p>
                <ul className="list-disc pl-6 space-y-2 marker:text-emerald-500">
                    <li><strong>Log Data:</strong> Like most websites, we collect standard log information such as your IP address, browser type, ISP, referring/exit pages, and timestamps. This data is non-personally identifiable.</li>
                    <li><strong>Usage Data:</strong> We analyze aggregate user behavior (e.g., which calculators are most popular) to improve our tool suite.</li>
                </ul>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">2. Cookies & Local Storage</h2>
                <p>
                    We use cookies and local storage to enhance your experience:
                </p>
                <ul className="list-disc pl-6 space-y-2 marker:text-emerald-500">
                    <li><strong>Functional Cookies:</strong> We may use local storage to "remember" your calculator inputs so you don't lose your work if you refresh the page. This data stays on your device.</li>
                    <li><strong>Analytics Cookies:</strong> We use third-party tools to understand website traffic.</li>
                    <li><strong>Advertising Cookies:</strong> Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to your website or other websites.</li>
                </ul>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">3. Third-Party Advertising</h2>
                <p>
                    We partner with Google AdSense to serve ads. Google's use of advertising cookies enables it and its partners to serve ads to your users based on their visit to your sites and/or other sites on the Internet.
                </p>
                <p>
                    You may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-medium">Google Ads Settings</a>.
                </p>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">4. Children's Information</h2>
                <p>
                    We do not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.
                </p>

                <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-10 mb-6">5. Contact Us</h2>
                <p>
                    If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us.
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
