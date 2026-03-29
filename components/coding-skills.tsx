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
      className="w-full flex flex-col items-center justify-center"
    >
      <div className="flex items-center gap-3 w-full overflow-hidden self-center hover:scale-110 transition-transform duration-200">
        {/* Toolkit logo */}
        <Image
          src={logo.src}
          alt={logo.alt}
          className="toolkitlogo"
          width={100}
          height={100}
          style={{ margin: 'auto' }}
        />
      </div>

      {/* Toolkit name */}
      <span className="w-full text-center shrink-0 font-medium hidden md:inline-block">
        {logo.description}
      </span>
    </div>
  ));
};
const SkillBar = ({ name, level }: SkillBarProps) => (
  <li className="flex items-center gap-3 w-full overflow-hidden">
    {/* Skill name */}
    <span className=" ml-4 w-14 shrink-0 font-medium">{name}</span>

    {/* XP bar wrapper */}
    <div className="flex-1 min-w-0">
      {/* Bar with reserved empty space on the right */}
      <div className="max-w-[90%]">
        <div className="flex w-full overflow-hidden">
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
    <div className="element-primary font-jersey mt-18 md:mt-0 glow glow-cyan">
      <h1>Experience</h1>
      <div className="flex flex-row justify-evenly">
        {' '}
        <p>Level: {experience} years</p>{' '}
        <p>Bachelor&apos;s Degree, Business Information Technology</p>
      </div>
      <ul className="space-y-4 w-full max-w-xl ">
        <SkillBar name="UI / UX" level={10} />
        <SkillBar name="Frontend" level={8} />
        <SkillBar name="Backend" level={4} />
        <div className="ml-4">
          <i>PERKS: master of design, software architect</i>
        </div>
      </ul>
      <h1>Tools I&apos;m most familiar with</h1>
      <div className="w-full grid grid-cols-4 gap-6 justify-items-center grow pb-6 md:pb-4">
        {renderToolkitLogos(toolkits)}
      </div>
    </div>
  );
};
