export type CodingToolId =
  | 'html'
  | 'css'
  | 'typescript'
  | 'svelte'
  | 'angular'
  | 'react'
  | 'figma'
  | 'netlify'
  | 'aws'
  | 'framermotion'
  | 'godot'
  | 'wordpress';

export interface ToolkitLogo {
  id: CodingToolId;
  src: string;
  alt: string;
  description: string;
}

export const toolkits: ToolkitLogo[] = [

  {
    id: 'css',
    src: '/toolkit-icons/css.png',
    alt: 'CSS',
    description: 'CSS',
  },
  {
    id: 'typescript',
    src: '/toolkit-icons/typescript.png',
    alt: 'TypeScript',
    description: 'TypeScript',
  },
  {
    id: 'svelte',
    src: '/toolkit-icons/svelte.png',
    alt: 'Svelte',
    description: 'Svelte',
  },
  {
    id: 'angular',
    src: '/toolkit-icons/angular.png',
    alt: 'Angular',
    description: 'Angular',
  },
  {
    id: 'react',
    src: '/toolkit-icons/react.png',
    alt: 'React',
    description: 'React',
  },
  {
    id: 'figma',
    src: '/toolkit-icons/figma.png',
    alt: 'Figma',
    description: 'Figma',
  },
  {
    id: 'netlify',
    src: '/toolkit-icons/netlify.png',
    alt: 'Netlify',
    description: 'Netlify',
  },
  {
    id: 'wordpress',
    src: '/toolkit-icons/wordpress.png',
    alt: 'WordPress',
    description: 'WordPress',
  },
];
