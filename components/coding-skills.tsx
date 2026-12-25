import Image from 'next/image';
import { toolkits } from './coding-tools';
import type { CodingToolId, ToolkitLogo } from './coding-tools';

type CodingSkillsProps = {
  selectedTool: CodingToolId;
  onToolSelect: (tool: CodingToolId) => void;
};

const renderToolkitLogos = (
  logos: ToolkitLogo[],
  selectedTool: CodingToolId,
  onToolSelect: (tool: CodingToolId) => void,
) => {
  return logos.map((logo) => {
    const isSelected = logo.id === selectedTool;

    return (
      <button
        key={logo.id}
        type='button'
        onClick={() => onToolSelect(logo.id)}
        aria-pressed={isSelected}
        aria-label={`Show projects related to ${logo.alt}`}
        className='group flex min-w-0 cursor-pointer flex-col items-center justify-center rounded-full px-1 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300'
      >
        <span
          className={`mb-1 grid size-[3.25rem] shrink-0 place-items-center overflow-hidden rounded-full border-2 sm:mb-2 sm:size-[4.25rem] md:size-[4.75rem] transition-all duration-200 ${
            isSelected
              ? 'border-emerald-400 bg-emerald-400/10 shadow-[0_0_18px_rgba(34,197,94,0.45)]'
              : 'border-transparent group-hover:border-emerald-400/35'
          }`}
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            className={`toolkitlogo block transition-transform duration-200 ${
              isSelected ? 'scale-100' : 'group-hover:scale-110'
            }`}
            width={100}
            height={100}
          />
        </span>

        <span className='w-full shrink-0 text-center text-xs font-medium sm:text-sm'>
          {logo.description}
        </span>
      </button>
    );
  });
};

export const CodingSkills = ({
  selectedTool,
  onToolSelect,
}: CodingSkillsProps) => {
  return (
    <div className='element-primary coding-panel font-jersey box-border items-center gap-2 p-3 sm:gap-3 sm:p-5 md:overflow-y-auto'>
      <h1 className='section-title mx-auto text-center'>
        Tools I&apos;m most familiar with
      </h1>
      <div className='grid w-full grow grid-cols-3 justify-items-center gap-2 pb-4 sm:grid-cols-4 sm:gap-4 sm:pb-6'>
        {renderToolkitLogos(toolkits, selectedTool, onToolSelect)}
      </div>
    </div>
  );
};
