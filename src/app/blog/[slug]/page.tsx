import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/blog";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { AdUnit } from "@/components/ads/AdUnit";
import React from "react";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.title} - Simple Finance Calc`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: ["Simple Finance Calc Team"],
      url: `https://simplefinancecalc.com/blog/${post.slug}`,
      siteName: "Simple Finance Calc",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Insert Ad after the second paragraph
  // We'll treat the content as a string and insert the placeholder
  // Note: This is a simple string manipulation and assumes standard HTML structure.
  const contentParts = post.content.split('</p>');
  let contentWithAds = post.content;
  
  if (contentParts.length > 2) {
    // Reconstruct the first two paragraphs
    const firstPart = contentParts.slice(0, 2).join('</p>') + '</p>';
    const restPart = contentParts.slice(2).join('</p>');
    
    // We insert a special marker that we can replace with a React component,
    // or just render the AdUnit separately if we weren't using dangerouslySetInnerHTML.
    // Since we are using dangerouslySetInnerHTML for the whole block, we can't easily inject a React component INSIDE it.
    // So for the "In-Content" ad, we will use a purely HTML/CSS placeholder or structure the page differently.
    
    // Strategy: Render the content in blocks.
    // But since the content comes as one big HTML string, parsing it safely into React components is complex without a library like `html-react-parser`.
    // Given the constraints, we will inject a purely HTML placeholder that looks like the ad unit.
    
    const adHtml = `
      <div class="p-6 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-900/50 dark:border-slate-800 flex flex-col items-center justify-center not-prose my-8">
        <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 w-full text-center">Advertisement</h3>
        <div class="w-full max-w-[300px] h-[250px] bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded flex items-center justify-center text-slate-300 relative overflow-hidden">
             <span class="text-xs font-medium opacity-50">Ad Space</span>
        </div>
      </div>
    `;
    
    contentWithAds = firstPart + adHtml + restPart;
  }

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "datePublished": post.date,
      "author": {
        "@type": "Organization",
        "name": "Simple Finance Calc Team"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Simple Finance Calc",
        "logo": {
          "@type": "ImageObject",
          "url": "https://simplefinancecalc.com/logo.png"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://simplefinancecalc.com/blog/${post.slug}`
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://simplefinancecalc.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://simplefinancecalc.com/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": post.title,
          "item": `https://simplefinancecalc.com/blog/${post.slug}`
        }
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 lg:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar Ad */}
        <aside className="hidden lg:block lg:col-span-2 space-y-8 pt-20">
          <div className="sticky top-24">
             <AdUnit format="vertical" label="Partner Ad" />
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-8 max-w-3xl mx-auto">
          <Link href="/blog" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-emerald-600 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
          </Link>

          <header className="mb-12">
            <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4">
                <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {post.category}
                </span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {post.readingTime}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white leading-tight">
                {post.title}
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mt-6 leading-relaxed">
                {post.excerpt}
            </p>
          </header>

          <div 
            className="prose prose-lg prose-slate dark:prose-invert max-w-none prose-headings:font-serif prose-headings:font-bold prose-a:text-emerald-600 hover:prose-a:text-emerald-500"
            dangerouslySetInnerHTML={{ __html: contentWithAds }} 
          />
          
          {/* Newsletter / CTA Placeholder */}
          <div className="mt-16 p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-center">
              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2">Master Your Money</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Get the latest calculators and financial strategies delivered to your inbox.</p>
              <div className="flex gap-2 max-w-md mx-auto">
                  <input type="email" placeholder="email@example.com" className="flex-1 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950" disabled />
                  <button disabled className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl opacity-50 cursor-not-allowed">Subscribe</button>
              </div>
          </div>
        </main>

        {/* Right Sidebar Ad */}
        <aside className="hidden lg:block lg:col-span-2 space-y-8 pt-20">
           <div className="sticky top-24">
             <AdUnit format="vertical" label="Sponsor" />
          </div>
        </aside>

      </div>
    </div>
  );
}
