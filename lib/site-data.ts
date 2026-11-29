export type Discipline = { title: string; description: string };

/** The five crafts behind the name (cinq = five). Drives the hero ring. */
export const disciplines: Discipline[] = [
  { title: 'AI', description: 'Chatbots, RAG assistants and workflow automation that remove routine work.' },
  { title: 'Web & Mobile', description: 'Websites, ERP systems and apps built to load fast and scale.' },
  { title: 'Cloud & Server', description: 'Windows servers, remote access and secure, monitored infrastructure.' },
  { title: 'Design & Edit', description: 'Brand design, social graphics and ad videos that make you stand out.' },
  { title: 'Support', description: 'Everyday PC and network problems fixed by a real person, fast.' },
];

export const stats = [
  { value: '120+', label: 'Projects completed' },
  { value: '98%', label: 'Client satisfaction' },
  { value: '5+', label: 'Years of experience' },
  { value: '24/7', label: 'Support available' },
];

export const processSteps = [
  { title: 'Listen', description: 'We learn your workflow, users and constraints before proposing anything.' },
  { title: 'Scope', description: 'A written plan with milestones, a fixed budget range and clear acceptance criteria.' },
  { title: 'Design', description: 'Interfaces and flows you can click through before a line of production code.' },
  { title: 'Build', description: 'Weekly demos on a live staging link. You see progress, not status reports.' },
  { title: 'Support', description: 'Monitoring, fixes and growth work after launch, with a real person on call.' },
];

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const contactEmail = 'hello@cinqode.com';
