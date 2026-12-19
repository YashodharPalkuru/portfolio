// Public site settings. Set SITE_URL in the deploy environment once the domain is bought.
export default {
  siteUrl: (process.env.SITE_URL || 'https://example.com').replace(/\/$/, ''),
  title: 'Yashodhar Palkuru',
  tagline: 'I build enterprise API platforms, and I teach teams to build with AI agents.',
  description: 'I build API platforms on AWS, and my team builds with AI agents.',
  author: 'Yashodhar Palkuru',
  locale: 'en_IN',
  sameAs: [
    'https://www.linkedin.com/in/yashodhar-palkuru',
    'https://github.com/YashodharPalkuru',
    'https://x.com/IYashodhar',
  ],
};
