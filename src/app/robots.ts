import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/', // Hide API routes if you have any internal ones
    },
    sitemap: 'https://simplefinancecalc.com/sitemap.xml',
  };
}
