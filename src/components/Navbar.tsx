"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { CATEGORIES } from '@/lib/constants';
import { CategoryIcons, CalculatorIcons } from '@/lib/icons';
import { ChevronDown, ArrowRight, X, Menu, Search } from 'lucide-react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "loading" | "success">("idle");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribeStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setSubscribeStatus("success");
      setEmail("");
      setTimeout(() => {
          setIsSubscribeOpen(false);
          setSubscribeStatus("idle");
      }, 2000);
    }, 1000);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95 transition-all duration-300">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative h-9 w-9 overflow-hidden rounded-lg shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 group-hover:ring-emerald-500/50 transition-all">
                 <Image 
                    src="/logo.png" 
                    alt="SFC Logo" 
                    fill 
                    className="object-cover"
                 />
              </div>
              <div className="flex flex-col">
                  <span className="text-lg font-bold font-serif tracking-tight text-slate-900 dark:text-slate-50 leading-none">
                    SimpleFinance
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    Calculators
                  </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:gap-8 items-center">
              {/* Calculators Dropdown Trigger */}
              <div className="relative group" ref={dropdownRef}>
                <button 
                    className={`flex items-center gap-1.5 text-sm font-semibold transition-colors py-2 ${
                        pathname.startsWith('/calculators') || CATEGORIES.some(c => pathname.startsWith('/' + c.id)) 
                        ? "text-emerald-600 dark:text-emerald-400" 
                        : "text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
                    }`}
                    onMouseEnter={() => setActiveDropdown("calculators")}
                    onClick={() => setActiveDropdown(activeDropdown === "calculators" ? null : "calculators")}
                >
                  Calculators
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === "calculators" ? "rotate-180 text-emerald-600" : ""}`} />
                </button>

                {/* Dropdown Menu */}
                {activeDropdown === "calculators" && (
                    <div 
                        className="absolute left-0 top-full mt-4 w-[700px] rounded-xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/50 ring-1 ring-black/5 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:shadow-none animate-in fade-in zoom-in-95 duration-200 overflow-hidden"
                        onMouseLeave={() => setActiveDropdown(null)}
                    >
                        <div className="grid grid-cols-2 gap-x-2 gap-y-2 p-4 bg-slate-50/50 dark:bg-slate-900/50">
                            {CATEGORIES.map((category) => {
                                const Icon = CategoryIcons[category.id];
                                const isCategoryActive = pathname.startsWith(`/${category.id}`);
                                return (
                                <div key={category.id} className={`group/item rounded-lg p-3 transition-all ${isCategoryActive ? "bg-white shadow-sm ring-1 ring-emerald-500/20 dark:bg-slate-900 dark:ring-emerald-500/20" : "hover:bg-white hover:shadow-sm hover:ring-1 hover:ring-slate-200 dark:hover:bg-slate-900 dark:hover:ring-slate-800"}`}>
                                    <Link href={`/${category.id}`} className="block">
                                        <div className="flex items-center gap-2 mb-1">
                                            {Icon && <Icon className={`w-4 h-4 transition-colors ${isCategoryActive ? "text-emerald-600" : "text-slate-400 group-hover/item:text-emerald-600"}`} />}
                                            <span className={`font-serif font-bold transition-colors ${isCategoryActive ? "text-emerald-700 dark:text-emerald-400" : "text-slate-900 dark:text-slate-100 group-hover/item:text-emerald-700 dark:group-hover/item:text-emerald-400"}`}>
                                                {category.name}
                                            </span>
                                            <ArrowRight className={`w-3 h-3 text-slate-300 group-hover/item:text-emerald-500 opacity-0 group-hover/item:opacity-100 transition-all ml-auto ${isCategoryActive ? "text-emerald-500 opacity-100" : ""}`} />
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mb-2 pl-6">
                                            {category.description}
                                        </p>
                                    </Link>
                                    <ul className="space-y-1 pl-6 border-l-2 border-slate-100 dark:border-slate-800 group-hover/item:border-emerald-100 dark:group-hover/item:border-emerald-900/30 transition-colors ml-2">
                                        {category.calculators.slice(0, 3).map(calc => {
                                            const isCalcActive = pathname === calc.href;
                                            return (
                                            <li key={calc.id}>
                                                <Link href={calc.href} className={`text-xs block py-0.5 truncate transition-colors ${isCalcActive ? "text-emerald-600 font-bold dark:text-emerald-400" : "text-slate-500 hover:text-emerald-600 hover:underline dark:text-slate-400 dark:hover:text-emerald-400"}`}>
                                                    {calc.name}
                                                </Link>
                                            </li>
                                        )})}
                                    </ul>
                                </div>
                            )})}
                        </div>
                        <div className="border-t border-slate-100 dark:border-slate-800 p-3 bg-white dark:bg-slate-950 flex justify-end">
                            <Link href="/calculators" className="text-xs font-bold uppercase tracking-wider text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 flex items-center gap-1">
                                View Full Directory
                                <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>
                    </div>
                )}
              </div>

              <Link href="/about" className={`text-sm font-semibold transition-colors ${pathname === '/about' ? "text-emerald-600 dark:text-emerald-400" : "text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"}`}>
                Our Methodology
              </Link>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSubscribeOpen(true)}
                className="hidden sm:inline-flex h-10 items-center justify-center rounded-full bg-slate-900 px-6 text-sm font-bold text-white shadow-lg shadow-slate-900/10 hover:bg-emerald-600 hover:shadow-emerald-600/20 transition-all focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-emerald-400"
              >
                  Subscribe
              </button>
              
              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
            <div className="md:hidden border-t border-slate-200 bg-white dark:bg-slate-950 dark:border-slate-800 p-4 space-y-4 shadow-xl h-[calc(100vh-5rem)] overflow-y-auto">
                 <Link href="/calculators" className="block text-lg font-serif font-bold text-slate-900 dark:text-slate-100" onClick={() => setIsMenuOpen(false)}>
                    Calculators
                 </Link>
                 <div className="pl-4 space-y-4 border-l-2 border-slate-100 dark:border-slate-800">
                     {CATEGORIES.map(cat => {
                         const Icon = CategoryIcons[cat.id];
                         const isCategoryActive = pathname.startsWith(`/${cat.id}`);
                         return (
                         <div key={cat.id}>
                             <Link href={`/${cat.id}`} className={`flex items-center gap-2 text-sm font-bold mb-2 ${isCategoryActive ? "text-emerald-600 dark:text-emerald-400" : "text-slate-900 dark:text-slate-100"}`} onClick={() => setIsMenuOpen(false)}>
                                 {Icon && <Icon className="w-4 h-4" />}
                                 {cat.name}
                             </Link>
                             <div className="pl-6 space-y-2">
                                {cat.calculators.map(c => {
                                     const isCalcActive = pathname === c.href;
                                     return (
                                     <Link key={c.id} href={c.href} className={`block text-xs font-medium ${isCalcActive ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500"}`} onClick={() => setIsMenuOpen(false)}>
                                         {c.name}
                                     </Link>
                                )})}
                             </div>
                         </div>
                     )})}
                 </div>
                 <Link href="/about" className={`block text-lg font-serif font-bold ${pathname === '/about' ? "text-emerald-600" : "text-slate-900 dark:text-slate-100"}`} onClick={() => setIsMenuOpen(false)}>
                    Methodology
                 </Link>
                 <button 
                    onClick={() => { setIsSubscribeOpen(true); setIsMenuOpen(false); }}
                    className="w-full h-12 rounded-lg bg-emerald-600 text-white text-base font-bold shadow-md"
                 >
                     Subscribe
                 </button>
            </div>
        )}
      </nav>

      {/* Subscribe Modal */}
      {isSubscribeOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-in zoom-in-95 duration-200 border border-slate-100 dark:border-slate-800">
                  <button 
                    onClick={() => setIsSubscribeOpen(false)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                  >
                      <X className="w-5 h-5" />
                  </button>

                  <div className="text-center space-y-3 mb-8">
                      <div className="mx-auto w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-2 ring-1 ring-emerald-100 dark:ring-emerald-900/50">
                         <div className="relative">
                             <div className="absolute inset-0 bg-emerald-400 blur-lg opacity-20 animate-pulse"></div>
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 relative z-10">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                             </svg>
                         </div>
                      </div>
                      <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100">Financial Intelligence</h2>
                      <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                          Join 10,000+ investors receiving our weekly breakdown of market trends and calculator updates.
                      </p>
                  </div>

                  {subscribeStatus === "success" ? (
                       <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-300 p-4 rounded-lg text-center text-sm font-medium border border-emerald-100 dark:border-emerald-800">
                           Success! You've been added to the list.
                       </div>
                  ) : (
                      <form onSubmit={handleSubscribe} className="space-y-4">
                          <div>
                              <label htmlFor="email" className="sr-only">Email address</label>
                              <input 
                                type="email" 
                                id="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@company.com"
                                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition-shadow focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:focus:border-emerald-400"
                              />
                          </div>
                          <button 
                            type="submit"
                            disabled={subscribeStatus === "loading"}
                            className="w-full rounded-lg bg-emerald-600 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 disabled:opacity-70 disabled:shadow-none dark:hover:bg-emerald-500 transition-all"
                          >
                              {subscribeStatus === "loading" ? "Processing..." : "Subscribe Free"}
                          </button>
                          <p className="text-xs text-center text-slate-400 dark:text-slate-500">
                              No spam. Unsubscribe anytime. View <Link href="/privacy" className="underline hover:text-slate-900 dark:hover:text-slate-300">Privacy Policy</Link>.
                          </p>
                      </form>
                  )}
              </div>
          </div>
      )}
    </>
  );
}
