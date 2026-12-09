export const site = {
  name: 'John Doe',
  brand: 'devartia',
  role: 'Software Developer',
  locale: 'en',
  email: 'info@website.com', 
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
  availability: 'Open to new opportunities',
  description: 'Software developer portfolio, selected projects, services and engineering notes.',
  hero: { title: 'Building software that makes a', highlight: 'difference.', description: 'I design and develop thoughtful digital experiences, with a focus on clean code, practical solutions and the people who use them.' },
  about: 'I enjoy turning complex problems into simple, reliable software. My approach combines thoughtful design, maintainable architecture and a curiosity for how things work.',
  skills: ['TypeScript', 'JavaScript', 'Astro', 'React', 'Node.js','Git'],
};
export const navigation = [
  { label: 'Home', href: '/' }, { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/projects/' }, { label: 'Services', href: '/services/' },
  { label: 'News', href: '/news/' }, { label: 'Contact', href: '/contact/' },
] as const;
