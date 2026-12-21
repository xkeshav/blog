export const projects = [
  {
    name: 'Threadzip',
    category: 'Textile technology',
    description: 'A platform for discovering fabrics and designs, bringing together textile businesses and image-based search.',
    stack: ['Astro', 'React', 'Python'],
    href: 'https://threadzip.com/',
    style: 'textile',
  },
  {
    name: 'abcdkbd',
    category: 'Learning through play',
    description: 'A playful, accessible web experience for children to explore letters, words, numbers and drawing.',
    stack: ['Astro', 'React', 'PWA'],
    href: 'https://abcdkbd.com/',
    style: 'learn',
  },
  {
    name: 'Vector Watcher',
    category: 'Developer tools',
    description: 'A desktop explorer for viewing LanceDB tables, inspecting vectors and connecting to object storage.',
    stack: ['Tauri', 'React', 'FastAPI'],
    href: 'https://github.com/recursivezero/vector-watcher',
    style: 'vectors',
  },
] as const;
