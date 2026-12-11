/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://college-saint-jean.fr',
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  exclude: ['/server-sitemap.xml'],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: ['/api/', '/_next/', '/static/'] },
    ],
    additionalSitemaps: [
      'https://college-saint-jean.fr/sitemap.xml',
    ],
  },
  sitemapSize: 5000,
  changefreq: 'weekly',
  priority: 0.7,
  lastmod: new Date().toISOString(),
  alternateRefs: [
    { lang: 'fr', url: 'https://college-saint-jean.fr' },
    { lang: 'en', url: 'https://college-saint-jean.fr/en' },
    { lang: 'es', url: 'https://college-saint-jean.fr/es' },
  ],
  transform: async (config, path) => {
    const priorityMap = {
      '/': 1.0,
      '/mot-du-directeur': 0.8,
      '/projet-educatif': 0.8,
    };
    const changefreqMap = {
      '/': 'daily',
      '/mot-du-directeur': 'monthly',
      '/projet-educatif': 'monthly',
    };
    return {
      loc: path,
      changefreq: changefreqMap[path] || config.changefreq,
      priority: priorityMap[path] || config.priority,
      lastmod: config.lastmod,
    };
  },
};