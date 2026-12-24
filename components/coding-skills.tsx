import Image from 'next/image';

interface ToolkitLogo {
  src: string;
  alt: string;
  description: string;
}

const toolkits: ToolkitLogo[] = [
  { src: '/toolkit-icons/html.png', alt: 'HTML', description: 'HTML' },
  { src: '/toolkit-icons/css.png', alt: 'CSS', description: 'CSS' },
  {
    src: '/toolkit-icons/typescript.png',
    alt: 'TypeScript',
    description: 'TypeScript',
  },
  { src: '/toolkit-icons/svelte.png', alt: 'Svelte', description: 'Svelte' },
  { src: '/toolkit-icons/angular.png', alt: 'Angular', description: 'Angular' },
  { src: '/toolkit-icons/react.png', alt: 'React', description: 'React' },
  { src: '/toolkit-icons/figma.png', alt: 'Figma', description: 'Figma' },
  { src: '/toolkit-icons/netlify.png', alt: 'Netlify', description: 'Netlify' },
  { src: '/toolkit-icons/aws.png', alt: 'AWS', description: 'AWS' },
  {
    src: '/toolkit-icons/framermotion.png',
    alt: 'FramerMotion',
    description: 'FramerMotion',
  },
  { src: '/toolkit-icons/godot.png', alt: 'Godot', description: 'Godot' },
  {
    src: '/toolkit-icons/wordpress.png',
    alt: 'WordPress',
    description: 'WordPress',
  },
];

const renderToolkitLogos = (logos: ToolkitLogo[]) => {
  return logos.map((logo, index) => (
    <div
      key={index}
      className='flex min-w-0 flex-col items-center justify-center'
    >
      <div className='flex w-full items-center justify-center transition-transform duration-200 hover:scale-110'>
        {/* Toolkit logo */}
        <Image
          src={logo.src}
          alt={logo.alt}
          className='toolkitlogo'
          width={100}
          height={100}
        />
      </div>

      {/* Toolkit name */}
      <span className='w-full shrink-0 text-center text-xs font-medium sm:text-sm'>
        {logo.description}
      </span>
    </div>
  ));
};
export const CodingSkills = () => {
  return (
    <div className='element-primary coding-panel font-jersey box-border h-full min-h-0 items-center gap-2 overflow-y-auto p-3 sm:gap-3 sm:p-5'>
      <h1 className='section-title mx-auto text-center'>
        Tools I&apos;m most familiar with
      </h1>
      <div className='grid w-full grow grid-cols-3 justify-items-center gap-2 pb-4 sm:grid-cols-4 sm:gap-4 sm:pb-6'>
        {renderToolkitLogos(toolkits)}
      </div>
    </div>
  );
};
