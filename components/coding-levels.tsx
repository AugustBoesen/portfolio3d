import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { CodingToolId } from './coding-tools';
import { codingProjects } from './coding-projects';

type CodingLevelsProps = {
  selectedTool: CodingToolId;
};

export const CodingLevels = ({ selectedTool }: CodingLevelsProps) => {
  const reduceMotion = useReducedMotion();
  const relatedProjects = codingProjects.filter((project) =>
    project.tools.includes(selectedTool),
  );

  return (
    <div className='element-secondary coding-panel font-jersey p-3 sm:p-4 md:overflow-y-auto'>
      <h1 className='section-title mx-auto text-center'>Showcase</h1>

      <div
        aria-live='polite'
        className='mx-auto w-full max-w-xl flex-1 p-4 font-mono text-sm leading-relaxed sm:p-5 md:min-h-0 md:overflow-y-auto'
      >
        <AnimatePresence mode='wait' initial={false}>
          <motion.div
            key={selectedTool}
            initial={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduceMotion ? 0 : 12 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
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
                Click on an icon to see example projects.
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
