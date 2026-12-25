import Image from 'next/image';
import { motion } from 'framer-motion';
import { useRef, type TouchEvent } from 'react';
import { Project, projects } from './projects';

type ProjectsCarouselProps = {
  activeProject: Project;
  onProjectChange: (project: Project) => void;
};

export const ProjectsCarousel = ({
  activeProject,
  onProjectChange,
}: ProjectsCarouselProps) => {
  const touchStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const currentIndex = Math.max(
    0,
    projects.findIndex((project) => project.id === activeProject.id),
  );

  const handleNext = () => {
    onProjectChange(projects[(currentIndex + 1) % projects.length]);
  };

  const handlePrev = () => {
    onProjectChange(
      projects[(currentIndex - 1 + projects.length) % projects.length],
    );
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    swiped.current = false;
    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }

    const touch = event.touches[0];
    touchStart.current = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.touches.length !== 0) return;

    const touch = Array.from(event.changedTouches).find(
      (item) => item.identifier === start.id,
    );
    if (!touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

    swiped.current = true;
    if (deltaX < 0) handleNext();
    else handlePrev();
  };

  const getRelativeOffset = (cardIndex: number) => {
    let offset = cardIndex - currentIndex;
    if (offset > projects.length / 2) offset -= projects.length;
    if (offset < -projects.length / 2) offset += projects.length;
    return offset;
  };

  const visibleCards = projects
    .map((project, index) => ({
      ...project,
      index,
      offset: getRelativeOffset(index),
    }))
    .filter((project) => Math.abs(project.offset) <= 1)
    .sort((a, b) => a.offset - b.offset);

  return (
    <div className='relative mx-0 flex h-auto min-h-0 w-full flex-col overflow-hidden pb-2 pt-2 sm:pt-3 md:h-full md:min-h-0 md:pb-4 lg:mx-10'>
      <div className='absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.12),rgba(0,0,0,0)_66%)]' />

      <div className='relative z-10 flex items-center justify-between px-3 md:px-5 pt-3 md:pt-4'>
        <button
          className='h-9 w-9 md:h-10 md:w-10 rounded-full border border-teal-300/70 bg-black/50 text-teal-100 hover:bg-teal-400/20 transition-colors'
          onClick={handlePrev}
          aria-label='Previous project'
        >
          &lt;
        </button>
        <p className='text-teal-100/85 text-xs md:text-sm tracking-[0.2em] uppercase px-2 text-center'>
          Project focus
        </p>
        <button
          className='h-9 w-9 md:h-10 md:w-10 rounded-full border border-teal-300/70 bg-black/50 text-teal-100 hover:bg-teal-400/20 transition-colors'
          onClick={handleNext}
          aria-label='Next project'
        >
          &gt;
        </button>
      </div>

      <div
        className='relative z-10 flex h-48 w-full touch-pan-y touch-pinch-zoom items-center justify-center overflow-visible px-0 sm:h-52 md:h-[68%] md:px-6'
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => { touchStart.current = null; }}
        onClickCapture={(event) => {
          if (swiped.current && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();
            swiped.current = false;
          }
        }}
        onPointerDown={(event) => {
          if (event.pointerType !== 'touch') swiped.current = false;
        }}
      >
        <div className='w-full max-w-6xl flex items-center justify-center gap-3 sm:gap-4 md:gap-5 overflow-visible'>
          {visibleCards.map((card) => {
            const isActive = card.index === currentIndex;

            return (
              <motion.button
                key={card.title}
                layout
                onClick={() => onProjectChange(projects[card.index])}
                animate={{
                  scale: isActive ? 1 : 0.84,
                  y: isActive ? 0 : 18,
                  opacity: isActive ? 1 : 0.62,
                }}
                transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                className={`relative overflow-hidden rounded-2xl border text-left shrink-0 h-44 sm:h-52 md:h-60 w-[68vw] sm:w-[48vw] md:w-[31.5%] ${
                  isActive
                    ? 'border-teal-200/90 shadow-[0_0_28px_rgba(20,184,166,0.28)]'
                    : 'hidden border-teal-500/40 shadow-[0_0_18px_rgba(20,184,166,0.14)] md:block'
                }`}
                aria-label={`Show ${card.title}`}
                aria-pressed={isActive}
              >
                <Image
                  src={card.imageUrl}
                  alt={card.title}
                  fill
                  sizes='(min-width: 768px) 32vw, 68vw'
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

      <div className='relative z-10 mt-1 flex flex-wrap justify-center gap-2 px-4 pb-2 md:mt-2 md:pb-4'>
        {projects.map((project, index) => (
          <button
            key={project.title}
            onClick={() => onProjectChange(projects[index])}
            aria-label={`Go to ${project.title}`}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'w-8 bg-teal-200'
                : 'w-2 bg-teal-500/50 hover:bg-teal-300/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
