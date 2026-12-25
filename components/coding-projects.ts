import type { CodingToolId } from './coding-tools';

type CodingProject = {
  title: string;
  url: string;
  tools: CodingToolId[];
};

export const codingProjects: CodingProject[] = [
  {
    title: 'Old portfolio made with Svelte',
    url: 'https://github.com/AugustBoesen/svelte-portfolio',
    tools: ['svelte', 'css'],
  },
    {
    title: 'This website - boesen.fi',
    url: 'https://github.com/AugustBoesen/portfolio3d',
    tools: ['react', 'netlify', 'typescript', 'css'],
  },
      {
    title: 'School project prototype environment',
    url: 'https://www.figma.com/design/Vl3oX57rjqSzWNMTQp5tZS/PACKY-workspace?node-id=0-1&t=HLON6Wa6ZNN3TAFp-1',
    tools: ['figma'],
  },
        {
    title: 'Faux terminal for an event',
    url: 'https://tosui.netlify.app/index',
    tools: ['angular', 'css'],
  },
          {
    title: 'A wordpress site for a sports union',
    url: 'https://boffaus.fi/',
    tools: ['wordpress'],
  },
];
