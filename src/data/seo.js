import { SITE, profile } from './profile';
import { projects } from './projects';

const pages = {
  '/': ['Jeel Bhalu | Full-Stack Developer in Rajkot (React, Next.js, Node.js)', 'Jeel Bhalu is a full-stack software development engineer in Rajkot, Gujarat, building React, Next.js, Node.js and Python applications.'],
  '/work': ['Work experience | Jeel Bhalu, Software Development Engineer', "Jeel Bhalu's work at WZero Infotech: IIoT dashboards, multi-tenant SaaS, production management and solar monitoring systems."],
  '/projects': ['Projects by Jeel Bhalu: Printer Agent, CineMatch, LanShare', 'Projects by Jeel Bhalu: a TSPL label printing service, a social movie platform and a Windows LAN file sharing app.'],
  '/skills': ['Skills and education | Jeel Bhalu', "Jeel Bhalu's skills in JavaScript, React, Next.js, Node.js, Python, PostgreSQL and MQTT, plus education at RK University."],
  '/contact': ['Contact Jeel Bhalu | Full-Stack Developer', 'Get in touch with Jeel Bhalu, full-stack developer in Rajkot, by email, phone, GitHub or LinkedIn.'],
};
projects.forEach((p) => {
  pages[`/projects/${p.slug}`] = [`${p.title} | Jeel Bhalu`, p.description];
});

export const paths = Object.keys(pages);

export function getSeo(path) {
  const found = pages[path];
  const [title, description] = found || ['Page not found | Jeel Bhalu', 'This page does not exist.'];
  return { title, description, url: SITE + path, image: `${SITE}/og.png`, found: Boolean(found) };
}

export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: `${SITE}/`,
  jobTitle: 'Software Development Engineer',
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Rajkot', addressRegion: 'Gujarat', addressCountry: 'IN' },
  worksFor: { '@type': 'Organization', name: 'WZero Infotech' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'RK University' },
  sameAs: [profile.github, profile.linkedin],
};
