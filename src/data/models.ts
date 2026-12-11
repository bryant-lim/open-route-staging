// SAMPLE DATA. Every company, model, price and figure here is fictional.
import { site } from './site';

export type Category = 'Chat' | 'Code' | 'Image' | 'Video' | 'Audio' | 'Embedding';

export interface Provider {
  id: string;
  name: string;
  blurb: string;
  color: string;
}

export interface Model {
  slug: string;
  name: string;
  provider: string;
  category: Category;
  summary: string;
  context?: number;
  /** USD. Token models price input/output per 1M tokens; others use `unit`. */
  input: number;
  output?: number;
  unit: '1M tokens' | 'image' | 'second' | 'minute';
  speed: string;
  released: string;
  tags: string[];
  isNew?: boolean;
  featured?: boolean;
}

export const providers: Provider[] = [
  { id: 'aurora', name: 'Aurora Labs', blurb: 'General-purpose reasoning models.', color: '#6d5dfc' },
  { id: 'kestrel', name: 'Kestrel AI', blurb: 'Fast, low-cost models for production.', color: '#0b7f6e' },
  { id: 'lumen', name: 'Lumen Studio', blurb: 'Image and video generation.', color: '#c93c82' },
  { id: 'vox', name: 'Voxline', blurb: 'Speech recognition and synthesis.', color: '#b45f17' },
  { id: 'north', name: 'Northwind', blurb: 'Retrieval and embedding models.', color: '#2569c3' },
  { id: 'forge', name: 'Codeforge', blurb: 'Models built for software engineering.', color: '#4a5568' },
];

export const models: Model[] = [
  { slug: 'aurora-3-pro', name: 'Aurora 3 Pro', provider: 'aurora', category: 'Chat', summary: 'Flagship reasoning model for complex, multi-step work and long documents.', context: 1_000_000, input: 2.4, output: 9.6, unit: '1M tokens', speed: '82 tok/s', released: '2026-11', tags: ['Reasoning', 'Tool use', 'Vision'], isNew: true, featured: true },
  { slug: 'aurora-3-mini', name: 'Aurora 3 Mini', provider: 'aurora', category: 'Chat', summary: 'A compact Aurora model for everyday assistants and classification.', context: 256_000, input: 0.3, output: 1.2, unit: '1M tokens', speed: '190 tok/s', released: '2026-10', tags: ['Tool use', 'JSON mode'] },
  { slug: 'kestrel-flash', name: 'Kestrel Flash', provider: 'kestrel', category: 'Chat', summary: 'Very fast responses at a low price, for high-volume traffic.', context: 128_000, input: 0.12, output: 0.48, unit: '1M tokens', speed: '340 tok/s', released: '2026-11', tags: ['Low latency', 'JSON mode'], isNew: true, featured: true },
  { slug: 'kestrel-70b', name: 'Kestrel 70B', provider: 'kestrel', category: 'Chat', summary: 'Open-weight workhorse that balances quality and cost.', context: 128_000, input: 0.55, output: 0.8, unit: '1M tokens', speed: '160 tok/s', released: '2026-07', tags: ['Open weights', 'Fine-tuning'] },
  { slug: 'forge-coder-2', name: 'Forge Coder 2', provider: 'forge', category: 'Code', summary: 'Agentic coding model for repository-scale edits and code review.', context: 400_000, input: 1.1, output: 4.4, unit: '1M tokens', speed: '110 tok/s', released: '2026-11', tags: ['Agents', 'Tool use'], isNew: true, featured: true },
  { slug: 'forge-autocomplete', name: 'Forge Autocomplete', provider: 'forge', category: 'Code', summary: 'Inline code completion tuned for editor latency.', context: 32_000, input: 0.1, output: 0.3, unit: '1M tokens', speed: '420 tok/s', released: '2026-06', tags: ['Fill-in-middle'] },
  { slug: 'lumen-canvas-2', name: 'Lumen Canvas 2', provider: 'lumen', category: 'Image', summary: 'Photorealistic image generation with accurate text rendering.', input: 0.035, unit: 'image', speed: '4 s / image', released: '2026-09', tags: ['Text-to-image', 'Editing'], featured: true },
  { slug: 'lumen-motion', name: 'Lumen Motion', provider: 'lumen', category: 'Video', summary: 'Short cinematic clips from a prompt or a still frame.', input: 0.09, unit: 'second', speed: '45 s / clip', released: '2026-10', tags: ['Text-to-video', 'Image-to-video'], isNew: true },
  { slug: 'vox-scribe', name: 'Vox Scribe', provider: 'vox', category: 'Audio', summary: 'Multilingual speech-to-text with speaker labels.', input: 0.004, unit: 'minute', speed: '30x real time', released: '2026-08', tags: ['Speech-to-text', '40 languages'] },
  { slug: 'vox-speak', name: 'Vox Speak', provider: 'vox', category: 'Audio', summary: 'Natural text-to-speech with streaming output.', input: 0.015, unit: 'minute', speed: '180 ms start', released: '2026-09', tags: ['Text-to-speech', 'Streaming'] },
  { slug: 'north-embed-3', name: 'North Embed 3', provider: 'north', category: 'Embedding', summary: 'Multilingual embeddings for search and retrieval.', context: 8_000, input: 0.02, unit: '1M tokens', speed: '2k docs/s', released: '2026-05', tags: ['1536 dims', 'Multilingual'] },
  { slug: 'north-rerank', name: 'North Rerank', provider: 'north', category: 'Embedding', summary: 'Re-orders search results by relevance to sharpen RAG answers.', context: 8_000, input: 0.05, unit: '1M tokens', speed: '90 ms', released: '2026-08', tags: ['Rerank', 'RAG'] },
];

export const categories: Category[] = ['Chat', 'Code', 'Image', 'Video', 'Audio', 'Embedding'];

export const providerOf = (m: Model) => providers.find((p) => p.id === m.provider)!;
export const modelId = (m: Model) => `${m.provider}/${m.slug}`;
export const money = (n: number) => `$${n.toFixed(Math.round(n * 1000) % 10 ? 3 : 2)}`;
export const contextLabel = (n?: number) =>
  !n ? '—' : n >= 1_000_000 ? `${n / 1_000_000}M` : `${Math.round(n / 1000)}K`;

/** Request samples in the three languages shown across the site. */
export function samples(m: Model) {
  let path = 'chat/completions';
  let method = 'chat.completions.create';
  let field = 'messages';
  let extra: [string, string] | null = null;

  if (m.category === 'Image') [path, method, field] = ['images/generations', 'images.generate', 'prompt'];
  if (m.category === 'Video') [path, method, field] = ['videos/generations', 'videos.generate', 'prompt'];
  if (m.category === 'Audio') [path, method, field] = ['audio/speech', 'audio.speech.create', 'input'];
  if (m.category === 'Embedding') [path, method, field] = ['embeddings', 'embeddings.create', 'input'];
  if (m.slug === 'vox-scribe') [path, method, field] = ['audio/transcriptions', 'audio.transcriptions.create', 'url'];
  if (m.slug === 'north-rerank') {
    [path, method, field] = ['rerank', 'rerank.create', 'query'];
    extra = ['documents', '["First passage", "Second passage"]'];
  }

  const isChat = field === 'messages';
  const text = field === 'url' ? 'https://example.com/call.mp3' : 'Explain model routing in one line.';
  const json = isChat ? `[{"role": "user", "content": "${text}"}]` : `"${text}"`;
  const js = isChat ? `[{ role: 'user', content: '${text}' }]` : `'${text}'`;
  const id = modelId(m);

  return [
    {
      label: 'cURL',
      code: [
        `curl ${site.apiBase}/${path} \\`,
        `  -H "Authorization: Bearer $${site.keyEnv}" \\`,
        `  -H "Content-Type: application/json" \\`,
        `  -d '{`,
        `    "model": "${id}",`,
        `    "${field}": ${json}${extra ? `,\n    "${extra[0]}": ${extra[1]}` : ''}`,
        `  }'`,
      ].join('\n'),
    },
    {
      label: 'Python',
      code: [
        `from ${site.sdk} import ${site.name}`,
        ``,
        `client = ${site.name}()  # reads ${site.keyEnv}`,
        ``,
        `response = client.${method}(`,
        `    model="${id}",`,
        `    ${field}=${json},`,
        ...(extra ? [`    ${extra[0]}=${extra[1]},`] : []),
        `)`,
        `print(response)`,
      ].join('\n'),
    },
    {
      label: 'TypeScript',
      code: [
        `import ${site.name} from '${site.sdk}';`,
        ``,
        `const client = new ${site.name}(); // reads ${site.keyEnv}`,
        ``,
        `const response = await client.${method}({`,
        `  model: '${id}',`,
        `  ${field}: ${js},`,
        ...(extra ? [`  ${extra[0]}: ${extra[1]},`] : []),
        `});`,
        `console.log(response);`,
      ].join('\n'),
    },
  ];
}
