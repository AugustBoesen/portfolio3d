import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';

type ProjectCard = {
  title: string;
  imageUrl: string;
  summary: string;
};

const projects: ProjectCard[] = [
  {
    title: 'Event production',
    imageUrl: '/sotahuuto.jpg',
    summary:
      'Building memorable experiences from concept to stage-ready delivery.',
  },
  {
    title: 'Project management',
    imageUrl: '/projectmanagement.jpg',
    summary:
      'Coordinating people, timelines, and scope so ideas are executed with clarity.',
  },
  {
    title: 'Technical production',
    imageUrl: '/technicalproduction.jpg',
    summary:
      'Turning creative plans into stable, scalable technical execution.',
  },
];

export const ProjectsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const getRelativeOffset = (cardIndex: number) => {
    const rawOffset = cardIndex - currentIndex;
    if (rawOffset > 1) return rawOffset - projects.length;
    if (rawOffset < -1) return rawOffset + projects.length;
    return rawOffset;
  };

  const orderedCards = projects
    .map((project, index) => ({
      ...project,
      index,
      offset: getRelativeOffset(index),
    }))
    .sort((a, b) => a.offset - b.offset);

  return (
    <div className='relative mx-0 flex h-full min-h-[54vh] w-full flex-col overflow-y-auto pt-2 pb-3 sm:pt-3 sm:pb-4 md:min-h-[48vh] lg:mx-10 lg:min-h-0'>
      <div className='absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.14),rgba(0,0,0,0)_66%)]' />

      <div className='relative z-10 flex items-center justify-between px-3 md:px-5 pt-3 md:pt-4'>
        <button
          className='h-9 w-9 md:h-10 md:w-10 rounded-full border border-cyan-300/70 bg-black/50 text-cyan-100 hover:bg-cyan-400/20 transition-colors'
          onClick={handlePrev}
          aria-label='Previous project'
        >
          &lt;
        </button>
        <p className='text-cyan-100/85 text-xs md:text-sm tracking-[0.2em] uppercase px-2 text-center'>
          Project focus
        </p>
        <button
          className='h-9 w-9 md:h-10 md:w-10 rounded-full border border-cyan-300/70 bg-black/50 text-cyan-100 hover:bg-cyan-400/20 transition-colors'
          onClick={handleNext}
          aria-label='Next project'
        >
          &gt;
        </button>
      </div>

      <div className='relative z-10 h-[58%] sm:h-[62%] md:h-[68%] w-full flex items-center justify-center px-0 md:px-6 overflow-visible'>
        <div className='w-full max-w-6xl flex items-center justify-center gap-3 sm:gap-4 md:gap-5 overflow-visible'>
          {orderedCards.map((card) => {
            const isActive = card.index === currentIndex;

            return (
              <motion.button
                key={card.title}
                layout
                onClick={() => setCurrentIndex(card.index)}
                animate={{
                  scale: isActive ? 1 : 0.84,
                  y: isActive ? 0 : 18,
                  opacity: isActive ? 1 : 0.62,
                }}
                transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                className={`relative overflow-hidden rounded-2xl border text-left shrink-0 h-44 sm:h-52 md:h-60 w-[68vw] sm:w-[48vw] md:w-[31.5%] glow glow-cyan ${
                  isActive
                    ? 'border-cyan-200/90 shadow-[0_0_34px_rgba(34,211,238,0.42)]'
                    : 'hidden border-cyan-500/40 shadow-[0_0_22px_rgba(34,211,238,0.2)] md:block'
                }`}
                aria-label={`Show ${card.title}`}
                aria-pressed={isActive}
              >
                <Image
                  src={card.imageUrl}
                  alt={card.title}
                  fill
                  className={`object-cover object-center transition-transform duration-500 ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />
                <div className='absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-black/10' />
                <div className='absolute left-0 right-0 bottom-0 p-2 md:p-4'>
                  <h3 className='m-0! p-0! border-none! text-sm md:text-base text-white font-semibold max-w-full!'>
                    {card.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={projects[currentIndex].title}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className='relative z-10 px-4 md:px-6 pb-2 md:pb-4 min-h-27 sm:min-h-23'
      >
        <p className='text-center text-sm md:text-base text-cyan-50/95 leading-relaxed'>
          {projects[currentIndex].summary}
        </p>
        <div className='mt-2 flex justify-center gap-2'>
          {projects.map((project, index) => (
            <button
              key={project.title}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to ${project.title}`}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'w-8 bg-cyan-200'
                  : 'w-2 bg-cyan-500/50 hover:bg-cyan-300/80'
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};
