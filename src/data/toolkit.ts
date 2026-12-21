export interface ToolkitNode {
  id: string;
  label: string;
  short: string;
  description: string;
  x: number;
  y: number;
  radius: number;
  tone: string;
}

export const toolkit: ToolkitNode[] = [
  { id: 'xk', label: 'Keshav Mohta', short: 'xk.', description: 'I connect web engineering, developer tools and lifelong learning.', x: 180, y: 145, radius: 34, tone: 'center' },
  { id: 'javascript', label: 'JavaScript', short: 'JS', description: 'Building for the browser and exploring the language that powers the web.', x: 75, y: 73, radius: 23, tone: 'amber' },
  { id: 'typescript', label: 'TypeScript', short: 'TS', description: 'Making complex applications safer, clearer and easier to maintain.', x: 180, y: 39, radius: 23, tone: 'blue' },
  { id: 'react', label: 'React', short: 'React', description: 'Designing component-driven, accessible application interfaces.', x: 285, y: 73, radius: 24, tone: 'teal' },
  { id: 'astro', label: 'Astro', short: 'Astro', description: 'Creating fast, content-first websites like this personal blog.', x: 285, y: 207, radius: 24, tone: 'rose' },
  { id: 'python', label: 'Python', short: 'Py', description: 'Exploring automation, APIs, machine learning and developer tools.', x: 180, y: 250, radius: 23, tone: 'blue' },
  { id: 'node', label: 'Node.js', short: 'Node', description: 'Building web services, tooling and JavaScript beyond the browser.', x: 75, y: 207, radius: 24, tone: 'green' },
];
