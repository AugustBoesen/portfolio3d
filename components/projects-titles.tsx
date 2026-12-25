import { motion } from 'framer-motion';
import { Project } from './projects';

type ProjectsTitlesProps = {
  project: Project;
};

export const ProjectsTitles = ({ project }: ProjectsTitlesProps) => {
  return (
    <div className='element-secondary h-auto! min-h-0 overflow-visible md:h-full! md:overflow-y-auto'>
      <motion.div
        key={project.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <h1 className='section-title'>{project.title}</h1>
        <dl className='mx-4 mb-4 grid gap-2'>
          {project.details.map((detail) => (
            <div
              key={detail.label}
              className='grid gap-1 rounded-lg border border-teal-300/30 bg-teal-950/25 px-3 py-2 sm:grid-cols-[6rem_1fr]'
            >
              <dt className='text-xs font-semibold uppercase tracking-[0.14em] text-teal-300'>
                {detail.label}
              </dt>
              <dd className='m-0 text-sm font-medium leading-relaxed text-teal-50'>
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </div>
  );
};
