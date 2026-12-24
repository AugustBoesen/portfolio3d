const experience = new Date().getFullYear() - 2022;

type SkillBarProps = {
  name: string;
  level: number;
};

const SkillBar = ({ name, level }: SkillBarProps) => (
  <li className='flex w-full min-w-0 items-center gap-2 overflow-hidden sm:gap-3'>
    <span className='w-20 shrink-0 text-sm font-medium sm:w-24'>{name}</span>
    <div className='min-w-0 flex-1'>
      <div className='flex w-full overflow-hidden'>
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className={`h-4 min-w-0 flex-1 -skew-x-50 border border-zinc-700 ${
              index > 0 ? '-ml-px' : ''
            } ${
              index < level
                ? 'z-10 border-emerald-600 bg-emerald-500'
                : 'bg-zinc-800'
            }`}
          />
        ))}
      </div>
    </div>
  </li>
);

export const CodingLevels = () => {
  return (
    <div className='element-secondary coding-panel font-jersey min-h-0 overflow-y-auto p-3 sm:p-4'>
      <h1 className='section-title mx-auto text-center'>Skill levels</h1>
      <ul className='mx-auto w-full max-w-xl space-y-4'>
        <p className='p-0 m-0'>Level: {experience} years</p>
        <p className='p-0 m-0'>
          Bachelor&apos;s Degree, Business Information Technology
        </p>
        <SkillBar name='UI / UX' level={10} />
        <SkillBar name='Frontend' level={8} />
        <SkillBar name='Backend' level={4} />
      </ul>
    </div>
  );
};
