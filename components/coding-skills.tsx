import Image from 'next/image';

const experience = new Date().getFullYear() - 2022;

type SkillBarProps = {
  name: string;
  level: number; // 0–10
};

interface ToolkitLogo {
  src: string;
  alt: string;
  description: string;
}

const toolkits: ToolkitLogo[] = [
  { src: '/toolkit-icons/html.png', alt: 'HTML', description: 'HTML' },
  { src: '/toolkit-icons/css.png', alt: 'CSS', description: 'CSS' },
  {
    src: '/toolkit-icons/javascript.png',
    alt: 'JavaScript',
    description: 'JavaScript',
  },
  {
    src: '/toolkit-icons/typescript.png',
    alt: 'TypeScript',
    description: 'TypeScript',
  },
  { src: '/toolkit-icons/svelte.png', alt: 'Svelte', description: 'Svelte' },
  { src: '/toolkit-icons/vscode.png', alt: 'VS Code', description: 'VS Code' },
  { src: '/toolkit-icons/angular.png', alt: 'Angular', description: 'Angular' },
  { src: '/toolkit-icons/react.png', alt: 'React', description: 'React' },
  { src: '/toolkit-icons/nextjs.png', alt: 'Next.js', description: 'Next.js' },
  { src: '/toolkit-icons/figma.png', alt: 'Figma', description: 'Figma' },
  { src: '/toolkit-icons/canva.png', alt: 'Canva', description: 'Canva' },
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
const SkillBar = ({ name, level }: SkillBarProps) => (
  <li className='flex w-full min-w-0 items-center gap-2 overflow-hidden sm:gap-3'>
    {/* Skill name */}
    <span className='w-20 shrink-0 text-sm font-medium sm:w-24'>{name}</span>

    {/* XP bar wrapper */}
    <div className='flex-1 min-w-0'>
      {/* Bar with reserved empty space on the right */}
      <div className='max-w-[90%] flex-1 min-w-0'>
        <div className='flex w-full overflow-hidden'>
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className={`
                h-4 flex-1 min-w-0
                border border-zinc-700
                ${i !== 0 ? '-ml-px' : ''}
                ${
                  i < level
                    ? 'bg-emerald-500 border-emerald-600 z-10 -skew-x-50'
                    : 'bg-zinc-800 -skew-x-50'
                }
              `}
            />
          ))}
        </div>
      </div>
    </div>
  </li>
);

export const CodingSkills = () => {
  return (
    <div className='element-primary coding-panel font-jersey box-border h-full min-h-0 items-center gap-2 overflow-y-auto p-3 glow glow-cyan sm:gap-3 sm:p-5'>
      <h1 className='section-title mx-auto text-center'>Experience</h1>
      <div className='flex w-full flex-col items-center justify-center gap-1 text-center sm:flex-row sm:gap-4'>
        <p>Level: {experience} years</p>
        <p>Bachelor&apos;s Degree, Business Information Technology</p>
      </div>
      <ul className='w-full max-w-xl space-y-4'>
        <SkillBar name='UI / UX' level={10} />
        <SkillBar name='Frontend' level={8} />
        <SkillBar name='Backend' level={4} />
        <div className='px-2 text-center text-sm sm:text-base'>
          <i>PERKS: master of design, software architect</i>
        </div>
      </ul>
      <h1 className='section-title mx-auto text-center'>
        Tools I&apos;m most familiar with
      </h1>
      <div className='grid w-full grow grid-cols-3 justify-items-center gap-2 pb-4 sm:grid-cols-4 sm:gap-4 sm:pb-6'>
        {renderToolkitLogos(toolkits)}
      </div>
    </div>
  );
};
