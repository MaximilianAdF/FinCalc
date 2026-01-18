import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:bg-slate-950 dark:border-slate-800 pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-6 pr-8">
             <Link href="/" className="flex items-center gap-3 group">
                <div className="relative h-8 w-8 overflow-hidden rounded-md shadow-sm ring-1 ring-slate-200 dark:ring-slate-800">
                   <Image 
                      src="/logo.png" 
                      alt="SFC Logo" 
                      fill 
                      className="object-cover"
                   />
                </div>
                <span className="text-xl font-serif font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  SimpleFinanceCalc
                </span>
              </Link>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Empowering the modern economy with professional-grade financial engines. 
              From Real Estate analysis to F.I.R.E. planning, we provide the math behind your money.
            </p>
            <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800"></div>
                <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800"></div>
                <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800"></div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-widest mb-6">Invest</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/fire-suite" className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                  F.I.R.E. Suite
                </Link>
              </li>
              <li>
                <Link href="/real-estate" className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                  Real Estate
                </Link>
              </li>
               <li>
                <Link href="/b2b-marketing" className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                  B2B & Marketing
                </Link>
              </li>
            </ul>
          </div>

           <div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-widest mb-6">Manage</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/debt-management" className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                  Debt Destruction
                </Link>
              </li>
              <li>
                <Link href="/gig-economy" className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                  Gig Economy
                </Link>
              </li>
              <li>
                <Link href="/tax-compliance" className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                  Tax Compliance
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-widest mb-6">Company</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/about" className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                  Methodology
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
               <li>
                <Link href="/disclaimer" className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                  Financial Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-500">
            &copy; {new Date().getFullYear()} SimpleFinanceCalc. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-400">
              <span>Made for the modern web</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
