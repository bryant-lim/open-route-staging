// Everything the client is likely to rename lives here.
export const site = {
  name: 'ConsolidAI',
  // Package name shown in install and code samples.
  sdk: 'consolidai',
  tagline: 'The marketplace for AI models',
  description: 'Discover, compare and call models from leading AI companies through one API.',
  apiBase: 'https://api.consolidai.example/v1',
  keyEnv: 'CONSOLIDAI_API_KEY',
  // Set to false to hide the colour picker once the client has chosen a palette.
  showThemePicker: true,
};

export const themes = [
  { id: 'iris', label: 'Iris', swatch: '#5b4bff' },
  { id: 'lagoon', label: 'Lagoon', swatch: '#0a7d78' },
  { id: 'ember', label: 'Ember', swatch: '#c2480a' },
];

// Placeholder figures for staging. Replace with real numbers before launch.
export const stats = [
  { value: '2.4T', label: 'Tokens routed monthly' },
  { value: '12', label: 'Models available' },
  { value: '99.9%', label: 'Uptime target' },
  { value: '<200ms', label: 'Median first token' },
];
