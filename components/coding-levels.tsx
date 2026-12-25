import { toolkits } from './coding-tools';
import type { CodingToolId } from './coding-tools';
import { codingProjects } from './coding-projects';

type CodingLevelsProps = {
  selectedTool: CodingToolId;
};

export const CodingLevels = ({ selectedTool }: CodingLevelsProps) => {
  const tool = toolkits.find((item) => item.id === selectedTool);
  const relatedProjects = codingProjects.filter((project) =>
    project.tools.includes(selectedTool),
  );

  return (
    <div className='element-secondary coding-panel font-jersey min-h-0 overflow-y-auto p-3 sm:p-4'>
      <h1 className='section-title mx-auto text-center'>Skill levels</h1>

      <div
        aria-live='polite'
        className='mx-auto min-h-0 w-full max-w-xl flex-1 overflow-y-auto p-4 font-mono text-sm leading-relaxed sm:p-5'
      >
        <p className='m-0! p-0! font-mono! text-emerald-300'>
          visitor@portfolio:~${' '}
          <span className='text-zinc-200'>
            ls ./projects --tool={tool?.description}
          </span>
        </p>

        {relatedProjects.length > 0 ? (
          <div className='mt-4 flex flex-col items-start gap-2'>
            {relatedProjects.map((project) => (
              <a
                key={project.url}
                href={project.url}
                target='_blank'
                rel='noreferrer'
                className='text-emerald-200 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-100 hover:decoration-emerald-300'
              >
                {project.title}
              </a>
            ))}
          </div>
        ) : (
          <p className='m-0! p-0! pt-4! font-mono! text-zinc-400'>
            No links have been added for {tool?.description} yet.
          </p>
        )}
      </div>
    </div>
  );
};
