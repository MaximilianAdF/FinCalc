import { notFound } from "next/navigation";
import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";
import { CategoryIcons, CalculatorIcons } from "@/lib/icons";
import { ArrowRight } from "lucide-react";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { category: categoryId } = await params;
  const category = CATEGORIES.find((c) => c.id === categoryId);

  if (!category) return { title: "Category Not Found" };

  return {
    title: `${category.name} - Simple Finance Calc`,
    description: category.description,
  };
}

export async function generateStaticParams() {
    return CATEGORIES.map((category) => ({
        category: category.id,
    }));
}

export default async function CategoryPage({ params }: Props) {
  const { category: categoryId } = await params;
  const category = CATEGORIES.find((c) => c.id === categoryId);

  if (!category) {
    notFound();
  }

  const Icon = CategoryIcons[category.id];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://simplefinancecalc.com"
    },{
      "@type": "ListItem",
      "position": 2,
      "name": category.name,
      "item": `https://simplefinancecalc.com/${category.id}`
    }]
  };

  return (
    <div className="container mx-auto px-4 py-16 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
              <div className="space-y-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 mb-2">
                       {Icon && <Icon className="w-8 h-8" />}
                  </div>
                  <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                      {category.name}
                  </h1>
                  <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                      {category.description}
                  </p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                  {category.calculators.map((calc) => {
                      const CalcIcon = CalculatorIcons[calc.id];
                      return (
                          <Link key={calc.id} href={calc.href} className="group flex flex-col md:flex-row gap-6 p-6 rounded-2xl border border-slate-200 bg-white hover:border-emerald-300 hover:shadow-lg transition-all dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-emerald-700">
                               <div className="flex-shrink-0">
                                   <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-emerald-900/20 dark:group-hover:text-emerald-400">
                                        {CalcIcon && <CalcIcon className="w-6 h-6" />}
                                   </div>
                               </div>
                               <div className="flex-grow space-y-2">
                                   <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors flex items-center gap-2">
                                       {calc.name}
                                       <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-emerald-500" />
                                   </h3>
                                   <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                                       {calc.description}
                                   </p>
                               </div>
                          </Link>
                      );
                  })}
              </div>
          </div>

          {/* Sidebar for Ads/Widgets */}
          <div className="space-y-8">
              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-900/50 dark:border-slate-800">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Advertisement</h3>
                  <div className="w-full h-[300px] bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded flex items-center justify-center text-slate-300">
                      Ad Placeholder (300x250)
                  </div>
              </div>

               <div className="p-6 rounded-xl bg-emerald-900 text-white">
                  <h3 className="font-serif font-bold text-lg mb-2">Need Custom Financial Modeling?</h3>
                  <p className="text-emerald-100 text-sm mb-4">
                      We build bespoke calculator engines for enterprise clients.
                  </p>
                  <Link href="/about" className="text-sm font-bold text-emerald-300 hover:text-white flex items-center gap-1">
                      Contact Sales <ArrowRight className="w-4 h-4" />
                  </Link>
              </div>
          </div>
      </div>
    </div>
  );
}
