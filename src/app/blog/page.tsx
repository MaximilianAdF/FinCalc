import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export const metadata = {
  title: "Financial Insights Blog - Simple Finance Calc",
  description: "Expert analysis on retirement planning, tax strategy, and investment trends for 2026. Deep dives into the math behind the money.",
  openGraph: {
    title: "Financial Insights Blog - Simple Finance Calc",
    description: "Expert analysis on retirement planning, tax strategy, and investment trends for 2026. Deep dives into the math behind the money.",
    type: "website",
    url: "https://simplefinancecalc.com/blog",
    siteName: "Simple Finance Calc",
  },
};

export default function BlogIndex() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-20">
      <div className="max-w-3xl mx-auto mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-4">
          Financial Insights
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light">
          Deep dives into the math behind the money.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post) => (
          <Link 
            key={post.slug} 
            href={`/blog/${post.slug}`}
            className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="h-48 bg-slate-100 dark:bg-slate-800 relative">
                {/* Placeholder for Blog Image */}
                <div className="absolute inset-0 flex items-center justify-center text-slate-300 dark:text-slate-700">
                    <span className="font-serif font-bold text-4xl opacity-20">{post.category[0]}</span>
                </div>
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {post.category}
                </div>
            </div>
            <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readingTime}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {post.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 mb-6 flex-grow">
                    {post.excerpt}
                </p>
                <div className="flex items-center text-emerald-600 dark:text-emerald-400 font-bold text-sm mt-auto">
                    Read Article <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
