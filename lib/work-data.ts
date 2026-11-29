export type CaseStudy = {
  slug: string;
  /** Set to true while the project details are placeholders. The page shows a "Sample case study" badge. */
  sample: boolean;
  category: string;
  title: string;
  summary: string;
  client: string;
  services: string;
  team: string;
  status: string;
  overview: string;
  approach: { title: string; description: string }[];
  /** Leave `value` empty until a measured figure is available; the page shows a dashed placeholder. */
  outcomes: { value: string; label: string }[];
  stack: string[];
};

// TODO(content): replace this sample with real Cinqode projects before launch.
export const caseStudies: CaseStudy[] = [
  {
    slug: 'retail-support-assistant',
    sample: true,
    category: 'AI & Automation',
    title: 'Support assistant for a retail brand',
    summary: "An AI chatbot that answers order, delivery and returns questions from the store's own data, and hands off to a person when it should.",
    client: 'Withheld (retail)',
    services: 'AI Chatbot, Web Development',
    team: 'AI & Software, Web & Product',
    status: 'Live',
    overview: "The brand's support inbox filled up with the same questions every day. We built an assistant on their website that answers from their own policies and order data, and passes anything unclear to a person with the conversation attached.",
    approach: [
      { title: 'Map the questions', description: 'We read three months of support tickets and grouped them. The ten most common question types became the first scope.' },
      { title: 'Connect the data', description: 'Order status, courier tracking, product pages and policies were connected as sources, so every answer can show where it came from.' },
      { title: 'Test, launch, tune', description: 'We replayed real conversations before launch, then reviewed transcripts weekly to sharpen answers and hand-off rules.' },
    ],
    outcomes: [
      { value: '', label: 'Questions resolved without staff' },
      { value: '', label: 'Median first response time' },
      { value: '', label: 'Tickets removed per week' },
    ],
    stack: ['Next.js', 'Node.js', 'LLM', 'RAG', 'PostgreSQL', 'pgvector'],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
