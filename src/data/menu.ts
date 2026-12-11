// Main navigation. Entries with a `preview` description have no real page yet:
// they open a placeholder under /preview/ so the client can see what is possible.
import { categories } from './models';

export interface Item {
  label: string;
  text: string;
  href?: string;
  preview?: string;
}
export interface Group { title: string; items: Item[] }
export interface Entry { label: string; href?: string; groups?: Group[] }

const slug = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const raw: Entry[] = [
  {
    label: 'Models',
    groups: [
      { title: 'Library', items: [
        { label: 'All models', text: 'Search and compare', href: '/models' },
        { label: 'Model rates', text: 'Price per model', href: '/pricing' },
      ] },
      { title: 'By type', items: categories.map((c) => ({ label: c, text: `${c} models`, href: `/models?type=${c}` })) },
    ],
  },
  {
    label: 'Products',
    groups: [
      { title: 'Inference', items: [
        { label: 'Serverless inference', text: 'Call any model on demand', preview: 'Run models on shared capacity and pay per request.' },
        { label: 'Dedicated endpoints', text: 'Reserved capacity', preview: 'Deploy a model on hardware reserved for your traffic.' },
        { label: 'Batch jobs', text: 'Large offline workloads', preview: 'Submit large jobs and collect results later at a lower rate.' },
      ] },
      { title: 'Tools', items: [
        { label: 'Playground', text: 'Try prompts in the browser', preview: 'Compare models side by side before writing any code.' },
        { label: 'Fine-tuning', text: 'Adapt models to your data', preview: 'Train a custom version of an open-weight model.' },
        { label: 'Evaluations', text: 'Measure quality', preview: 'Score models against your own test cases.' },
      ] },
    ],
  },
  {
    label: 'Solutions',
    groups: [
      { title: 'By use case', items: [
        { label: 'AI agents', text: 'Multi-step automation', preview: 'Build agents that plan, call tools and finish tasks.' },
        { label: 'Coding assistants', text: 'Editor and review tools', preview: 'Power completion, refactoring and code review.' },
        { label: 'Customer support', text: 'Chat and voice', preview: 'Answer customers across chat and phone.' },
        { label: 'Search and RAG', text: 'Answers from your data', preview: 'Combine embeddings, reranking and chat models.' },
      ] },
      { title: 'By team', items: [
        { label: 'Startups', text: 'Move fast on a budget', preview: 'Credits and guidance for early-stage teams.' },
        { label: 'Enterprise', text: 'Security and scale', href: '/contact-sales' },
      ] },
    ],
  },
  {
    label: 'Developers',
    groups: [
      { title: 'Build', items: [
        { label: 'Quickstart', text: 'First request in minutes', href: '/developers#quickstart' },
        { label: 'API reference', text: 'Endpoints and errors', href: '/developers#reference' },
        { label: 'SDKs', text: 'Python and TypeScript', preview: 'Official libraries and community integrations.' },
        { label: 'Cookbook', text: 'Ready-made examples', preview: 'Worked examples you can copy into your project.' },
        { label: 'System status', text: 'Uptime and incidents', preview: 'Live availability for each model and provider.' },
      ] },
    ],
  },
  {
    label: 'Resources',
    groups: [
      { title: 'Learn', items: [
        { label: 'Blog', text: 'News and launches', preview: 'Product news and partner model launches.' },
        { label: 'Guides', text: 'How-to articles', preview: 'Practical advice on choosing and using models.' },
        { label: 'Customer stories', text: 'Who builds with us', preview: 'Case studies from teams using the platform.' },
        { label: 'Events', text: 'Webinars and meetups', preview: 'Upcoming sessions with partner AI companies.' },
        { label: 'Changelog', text: 'What is new', preview: 'A dated record of new models and features.' },
      ] },
    ],
  },
  { label: 'Pricing', href: '/pricing' },
  {
    label: 'Company',
    groups: [
      { title: 'About', items: [
        { label: 'For AI companies', text: 'Promote your model', href: '/partners' },
        { label: 'About us', text: 'Mission and team', preview: 'Who runs the platform and why.' },
        { label: 'Careers', text: 'Join the team', preview: 'Open roles and how we work.' },
        { label: 'Contact sales', text: 'Talk to our team', href: '/contact-sales' },
      ] },
    ],
  },
];

export const menu: Entry[] = raw.map((entry) => ({
  ...entry,
  groups: entry.groups?.map((g) => ({
    ...g,
    items: g.items.map((i) => ({ ...i, href: i.href ?? `/preview/${slug(i.label)}` })),
  })),
}));

export const previews = menu.flatMap((entry) =>
  (entry.groups ?? []).flatMap((g) =>
    g.items.filter((i) => i.preview).map((i) => ({ slug: slug(i.label), section: entry.label, label: i.label, description: i.preview! })),
  ),
);
