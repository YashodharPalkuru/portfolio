// Site content, v4 (2026-12-19): plain first-person copy, fewer buzzwords, no template stats.
// Sources: Yash's own statements in the Personal Branding project (vendor-agnostic API platform across VMSs; 10+ products is future work, keep low-key,
// 6 engineers (team of 8 incl. Yash and his manager) moved to agentic workflows, ~30 integration APIs researched, mapped, built and tested in 3 days (not yet in production), hackathon), LinkedIn for titles and dates,
// Employer products and features stay unnamed (Yash, 2026-12-12): only the employer name in Experience.
// resume for earlier bullets, and the design-studio / video-platform repos (private, not linked).
// `review` marks a claim Yash must confirm. Shown as a badge in review builds.

export const person = {
  name: 'Yashodhar Palkuru',
  initials: 'YP',
  location: 'Hyderabad, India',
  headline: 'I build enterprise API platforms, and I teach teams to build with AI agents.',
  intro: 'I have spent 11 years on enterprise software: recruiting products for large employers, a hospital system as the second hire at a startup, and now an API platform for a workforce product. My team of 6 engineers builds with AI agents, and I review what the agents write.',
  // Set to a file in public/ (e.g. 'photo.jpg') to show a portrait in the hero.
  photo: 'photo.jpg',
};

export const links = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/yashodhar-palkuru', handle: 'in/yashodhar-palkuru' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/YashodharPalkuru', handle: 'YashodharPalkuru' },
  { id: 'x', label: 'X', href: 'https://x.com/IYashodhar', handle: '@IYashodhar' },
];

export const platform = {
  title: 'One API across vendor systems',
  lede: 'Our clients run different vendor management systems. I built the API for our workforce product so it integrates once and works with all of them. Adding a vendor does not change the product.',
  points: [
    'Serverless on AWS: API Gateway, Lambda and DynamoDB, with a key and a usage plan for each client.',
    'Approvals for 8 workflow types come from a third-party enterprise system and are handled inside a chat app.',
    'We are now extending it to more of the company’s products. That work has just started.',
  ],
};

export const sow = {
  title: 'About 30 integration APIs in three days',
  body: [
    'An external platform had its own APIs and data model. We needed about 30 APIs between it and ours.',
    'Agents read the platform’s docs and drafted a field-by-field mapping to our model. I checked the mapping before any code was written. Then agents generated each API against the spec and wrote its tests, and I reviewed every change.',
    'Research to tested code took three days. It is not in production yet.',
  ],
};

export const shift = {
  title: 'How my team works with agents',
  lede: 'I tried each practice on my own features first and kept the ones that held up. Then I paired with each of the 6 engineers on my team until they used it on their own.',
  practices: [
    'Every task starts with a written brief: the goal, the limits, and what done looks like.',
    'Each agent works on its own branch and opens its own pull request.',
    'Tests, accessibility checks and API contract checks run before anyone reviews.',
    'A person reads every diff before it merges.',
    'Each release ships with a changelog and migration notes.',
  ],
};

export const side = [
  {
    id: 'monodot',
    title: 'Monodot',
    lede: 'A design system I built in my own time, mostly with AI agents. This site uses it.',
    cta: { label: 'Monodot docs', path: 'monodot/' },
    points: [
      'React components, charts and a responsive grid.',
      'One set of design tokens for web, React Native, iOS, Android and Flutter.',
      'Light and dark themes. The build fails if a colour pair drops below accessible contrast.',
    ],
  },
  {
    id: 'video',
    title: 'Video studio',
    lede: 'A tool I built to make explainer videos for YouTube in English, Hindi and Telugu. Agents research, script, design and voice each video. I choose between options at each step and approve anything that costs money.',
    points: [
      'Each step can run on Claude, ChatGPT or Gemini. Every run is logged with its cost.',
      'Three AI reviewers watch each render without seeing each other’s notes. Then an automated check looks at frames, sound and captions.',
      'It also manages each channel: an idea list, comments with translation, and a dashboard.',
    ],
  },
];

export const skills = [
  { group: 'AI-assisted development', items: 'Claude Code, multi-agent workflows, MCP servers, spec-driven and test-driven development, evals' },
  { group: 'Backend and cloud', items: 'Java, Spring Boot, Python, AWS Lambda, API Gateway, DynamoDB, PostgreSQL, Kafka, GCP, Docker' },
  { group: 'Integration', items: 'REST and OpenAPI, OAuth 2.0 and SSO, webhooks, data mapping, PeopleSoft, DocuSign, Microsoft Teams' },
  { group: 'Frontend', items: 'React, TypeScript' },
];

export const experience = [
  {
    company: 'Magnit Global India Pvt. Ltd.',
    role: 'Lead Software Engineer',
    period: 'Nov 2022 – Present',
    note: 'Lead since Sep 2024. Built a vendor-agnostic API platform for a workforce product, now being extended to more products. Earlier: enterprise integrations, GDPR and labour-law compliance, and an Oracle to PostgreSQL migration with zero data loss.',
  },
  {
    company: 'HealthcareNow',
    role: 'Project Leader',
    period: 'Aug 2021 – Dec 2022',
    note: 'Second employee. Built a hospital management system from scratch: outpatient, inpatient, pharmacy, lab and billing. Hired and grew the engineering team.',
  },
  {
    company: 'ADP',
    role: 'Member Technical to Senior Member Technical',
    period: 'Mar 2015 – Jul 2021',
    note: 'Recruiting products for Workforce Now. Built React components other teams adopted, and fixed 200+ production defects in 8 months.',
  },
];

export const awards = [
  { title: 'ADP India Hackathon, first place', body: 'Then one of 10 teams in the global round.' },
  { title: 'Best Employee of the Month, 3 times', body: 'ADP' },
];

export const education = { degree: 'B.Tech, Computer Science & Engineering', school: 'JNTU Anantapur', period: '2010 – 2014' };
