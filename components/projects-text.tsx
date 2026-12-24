import { motion } from 'framer-motion';
import { Project } from './projects';

type ProjectsTextProps = {
  project: Project;
};

export const ProjectsText = ({ project }: ProjectsTextProps) => {
  return (
    <div className='element-secondary h-auto! min-h-0 overflow-visible md:h-full! md:overflow-y-auto'>
      <motion.div
        key={project.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className='flex min-h-0 flex-1 flex-col'
      >
        <h1 className='section-title'>{project.title}</h1>
        {project.description.map((paragraph) => (
          <p key={paragraph} className='max-w-prose'>
            {paragraph}
          </p>
        ))}
        <a
          href={project.learnMoreUrl}
          className='mx-4 mb-4 w-fit font-semibold text-teal-300 transition-colors hover:text-teal-100'
        >
          Learn more →
        </a>
        <div
          className='mt-auto flex flex-wrap gap-2 px-4 pb-4'
          aria-label={`${project.title} highlights`}
        >
          {project.highlights.map((highlight) => (
            <span
              key={highlight}
              className='rounded-full border border-teal-300/35 bg-teal-950/35 px-3 py-1 text-xs font-medium text-teal-100'
            >
              {highlight}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
