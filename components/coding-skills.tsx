import Image from 'next/image';

const experience = new Date().getFullYear() - 2022;

type SkillBarProps = {
  name: string;
  level: number; // 0–10
};

const SkillBar = ({ name, level }: SkillBarProps) => (
  <li className='flex items-center gap-3 w-full overflow-hidden'>
    {/* Skill name */}
    <span className=' ml-4 w-14 shrink-0 font-medium'>{name}</span>

    {/* XP bar wrapper */}
    <div className='flex-1 min-w-0'>
      {/* Bar with reserved empty space on the right */}
      <div className='max-w-[90%]'>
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
    <div className='element-primary font-jersey mt-18 md:mt-0'>
      <h1>Experience</h1>
      <div className='flex flex-row justify-evenly'>
        {' '}
        <p>Level: {experience} years</p>{' '}
        <p>Bachelor&apos;s Degree, Business Information Technology</p>
      </div>

      <ul className='space-y-4 w-full max-w-xl '>
        <SkillBar name='UI / UX' level={10} />
        <SkillBar name='Frontend' level={8} />
        <SkillBar name='Backend' level={4} />
      </ul>
      <h1>Toolkit</h1>
      <div className='w-full grid grid-cols-4 gap-6 justify-items-center grow'>
        <Image
          src='/toolkit-icons/html.png'
          alt='HTML'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/css.png'
          alt='CSS'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/javascript.png'
          alt='JavaScript'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/typescript.png'
          alt='TypeScript'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/svelte.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/vscode.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/angular.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/react.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/nextjs.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/figma.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/canva.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/netlify.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/aws.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/framermotion.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/godot.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
        <Image
          src='/toolkit-icons/wordpress.png'
          alt='Angular'
          className='toolkitlogo'
          width={100}
          height={100}
        />
      </div>
    </div>
  );
};
