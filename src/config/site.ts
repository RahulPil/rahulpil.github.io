export const SITE = {
  name: 'Rahul Pillalamarri',
  shortName: 'rahul',
  email: 'rahulpil@tamu.edu',
  location: 'Carnegie Mellon University',
  description:
    "Rahul Pillalamarri is a Machine Learning Engineer at Carnegie Mellon University's Software Engineering Institute.",
  url: 'https://rahulpil.github.io',
  social: {
    github: 'https://github.com/RahulPil',
    linkedin: 'https://www.linkedin.com/in/rahul-pillalamarri',
    twitter: '',
  },
  nav: [
    { href: '/notes', label: 'notes' },
    { href: '/blog', label: 'writing' },
    { href: '/cv', label: 'cv' },
  ],
} as const;

export type SiteConfig = typeof SITE;
