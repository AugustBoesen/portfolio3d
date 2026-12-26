'use client';
import Image from 'next/image';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import BackgroundVisual from './backgroundvisual';

import { CodingLevels } from '@/components/coding-levels';
import { CodingText } from '@/components/coding-text';
import { CodingSkills } from '@/components/coding-skills';
import type { CodingToolId } from '@/components/coding-tools';
import { ProjectsText } from '@/components/projects-text';
import { ProjectsTitles } from '@/components/projects-titles';
import { ProjectsCarousel } from '@/components/projects-carousel';
import { projects } from '@/components/projects';
import { MusicText } from '@/components/music-text';
import MusicList from '@/components/music-list';
import { MusicQuote } from '@/components/music-quote';
import { IndexText } from '@/components/index-text';

import CallingCard from '@/components/calling-card';

interface AnimatedElementProps {
  component: React.ReactNode;
  direction?: 'left' | 'right' | 'top' | 'bottom';
  delay?: number; // new
  className?: string;
}

const AnimatedElement: React.FC<AnimatedElementProps> = ({
  component,
  direction = 'left',
  delay = 0,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const offset = shouldReduceMotion ? 0 : 48;

  const variants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      x: direction === 'left' ? -offset : direction === 'right' ? offset : 0,
      y: direction === 'top' ? -offset : direction === 'bottom' ? offset : 0,
      scale: shouldReduceMotion ? 1 : 0.97,
    },
    visible: { opacity: 1, x: 0, y: 0, scale: 1 },
    exit: {
      opacity: shouldReduceMotion ? 1 : 0,
      x: direction === 'left' ? -offset : direction === 'right' ? offset : 0,
      y: direction === 'top' ? -offset : direction === 'bottom' ? offset : 0,
      scale: shouldReduceMotion ? 1 : 0.97,
    },
  };

  return (
    <motion.div
      variants={variants}
      initial='hidden'
      whileInView='visible'
      exit='exit'
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`h-auto w-full min-w-0 md:h-full ${className}`}
    >
      {component}
    </motion.div>
  );
};

type NavTarget = 'index' | 1 | 2 | 3;

const navMap: Record<
  NavTarget,
  Partial<
    Record<'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight', NavTarget>
  >
> = {
  index: { ArrowLeft: 1, ArrowUp: 2, ArrowRight: 3 },
  1: { ArrowUp: 2, ArrowRight: 'index' },
  2: { ArrowDown: 'index', ArrowLeft: 1, ArrowRight: 3 },
  3: { ArrowUp: 2, ArrowLeft: 'index' },
};

const getSetLayout = (setId: number) => {
  switch (setId) {
    case 1:
      return 'section-music flex h-auto w-[min(92vw,76rem)] flex-col overflow-visible md:grid md:h-[calc(100dvh-10rem)] md:min-h-[34rem] md:grid-cols-2 md:overflow-hidden';
    case 2:
      return 'section-projects flex h-auto w-[min(92vw,76rem)] flex-col overflow-visible md:grid md:h-[calc(100dvh-10rem)] md:min-h-[34rem] md:grid-rows-[1.2fr_1fr] md:overflow-hidden';
    case 3:
      return 'section-coding flex h-auto w-[min(92vw,76rem)] flex-col overflow-visible md:grid md:h-[calc(100dvh-10rem)] md:min-h-[34rem] md:grid-cols-2 md:overflow-hidden';
    default:
      return 'flex flex-col w-4/5 h-1/5 max-w-full max-h-full';
  }
};

const getChildClasses = (setId: number, index: number) => {
  switch (setId) {
    case 1:
      return index === 0
        ? 'h-auto w-full md:h-full'
        : 'w-full lg:h-1/2 h-auto flex flex-col gap-2';
    case 2:
      return 'h-auto w-full min-h-0 md:h-full';
    case 3:
      return index === 0
        ? 'h-auto w-full min-h-0 min-w-0 md:h-full lg:flex-1'
        : 'flex h-auto w-full min-w-0 flex-col gap-2 md:h-full lg:min-h-0 lg:w-auto lg:flex-1 lg:overflow-hidden';
    default:
      return 'w-full h-min';
  }
};

const Home: React.FC = () => {
  const [activeSet, setActiveSet] = useState<number | null>(null);
  const [firstLoad, setFirstLoad] = useState(true);
  const [isCallingCardOpen, setIsCallingCardOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(projects[0]);
  const [activeCodingTool, setActiveCodingTool] =
    useState<CodingToolId>('html');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        const next =
          navMap[activeSet === null ? 'index' : (activeSet as 1 | 2 | 3)]?.[
            e.key as 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight'
          ];
        if (next !== undefined) {
          if (next !== 'index') setFirstLoad(false);
          setActiveSet(next === 'index' ? null : next);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSet]);

  // Use navTarget for background 3D movement
  const navTarget: NavTarget =
    activeSet === null ? 'index' : (activeSet as 1 | 2 | 3);

  const elementsData = useMemo<
    Record<
      number,
      {
        component: React.ReactNode;
        direction: 'left' | 'right' | 'top' | 'bottom';
      }[]
    >
  >(
    () => ({
      1: [
        { component: <MusicList />, direction: 'left' },
        { component: <MusicText />, direction: 'left' },
        { component: <MusicQuote />, direction: 'left' },
      ],
      2: [
        {
          component: (
            <ProjectsCarousel
              activeProject={activeProject}
              onProjectChange={setActiveProject}
            />
          ),
          direction: 'top',
        },

        {
          component: <ProjectsTitles project={activeProject} />,
          direction: 'top',
        },
        {
          component: <ProjectsText project={activeProject} />,
          direction: 'top',
        },
      ],
      3: [
        {
          component: (
            <CodingSkills
              selectedTool={activeCodingTool}
              onToolSelect={setActiveCodingTool}
            />
          ),
          direction: 'right',
        },
        {
          component: <CodingLevels selectedTool={activeCodingTool} />,
          direction: 'right',
        },
        { component: <CodingText />, direction: 'right' },
      ],
    }),
    [activeCodingTool, activeProject],
  );

  const handleButtonClick = (id: number) => {
    setFirstLoad(false);
    setActiveSet((prev) => (prev === id ? null : id));
  };

  return (
    <div className='relative min-h-dvh w-screen overflow-x-hidden md:h-screen'>
      {/* Background */}
      <Image
        src={'/starsky.jpg'}
        alt='starsky'
        fill
        className=' -z-50 opacity-12 blur'
      />
      <CallingCard
        open={isCallingCardOpen}
        onOpenChange={setIsCallingCardOpen}
      />
      <div className='-top-[50%] -left-[50%] w-[200%] h-[200%] scale[2.75] fixed inset-0 blur-md scale-50'>
        <BackgroundVisual navTarget={navTarget} />
      </div>
      <div className='-top-[50%] -left-[50%] w-[200%] h-[200%] scale-[2.75] fixed inset-0 blur-xs'>
        <BackgroundVisual navTarget={navTarget} />
      </div>

      {/* Buttons */}
      <div className='fixed inset-0 z-40 pointer-events-none'>
        {/* Music Button — right-pointing arrow, anchored left */}
        <AnimatePresence>
          {activeSet !== 1 && (
            <motion.button
              key='music'
              onClick={() => handleButtonClick(1)}
              className='pointer-events-auto absolute top-5 left-5 sm:top-1/2 sm:left-5 sm:transform sm:-translate-y-1/2 bg-black/5 text-white font-semibold tracking-wide text-xs sm:text-base pl-6 pr-2 py-1.5 sm:pl-9 sm:pr-4 sm:py-3 whitespace-nowrap outline-none [clip-path:polygon(0%_50%,20%_0%,100%_0%,100%_100%,20%_100%)] [filter:drop-shadow(0_0_1px_rgb(59,130,246))_drop-shadow(0_0_1px_rgb(59,130,246))_drop-shadow(0_0_8px_rgba(59,130,246,0.8))] hover:[filter:drop-shadow(0_0_2px_rgb(59,130,246))_drop-shadow(0_0_2px_rgb(59,130,246))_drop-shadow(0_0_16px_rgb(59,130,246))] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer'
              initial={{ x: -100, y: 0, scale: 0.3 }}
              animate={{ x: 0, y: 0, scale: 1 }}
              exit={{ x: -150, scale: 0.3, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              ◄ Music
            </motion.button>
          )}
        </AnimatePresence>

        {/* Projects Button — down-pointing arrow, anchored top */}
        <AnimatePresence>
          {activeSet !== 2 && (
            <motion.button
              key='projects'
              onClick={() => handleButtonClick(2)}
              className='pointer-events-auto absolute top-3 left-1/2 transform -translate-x-1/2 bg-black/5 text-white font-semibold tracking-wide text-xs sm:text-base px-4 py-[10.5px] sm:px-6 sm:py-3 whitespace-nowrap outline-none [clip-path:polygon(50%_0%,100%_35%,100%_100%,0%_100%,0%_35%)] [filter:drop-shadow(0_0_1px_rgb(20,184,166))_drop-shadow(0_0_1px_rgb(20,184,166))_drop-shadow(0_0_8px_rgba(20,184,166,0.8))] hover:[filter:drop-shadow(0_0_2px_rgb(20,184,166))_drop-shadow(0_0_2px_rgb(20,184,166))_drop-shadow(0_0_16px_rgb(20,184,166))] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer'
              initial={{ y: -100, scale: 0.3 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -150, scale: 0.3, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              ▲ Projects
            </motion.button>
          )}
        </AnimatePresence>

        {/* Coding Button — left-pointing arrow, anchored right */}
        <AnimatePresence>
          {activeSet !== 3 && (
            <motion.button
              key='coding'
              onClick={() => handleButtonClick(3)}
              className='pointer-events-auto absolute top-5 right-5 sm:top-1/2 sm:right-5 sm:transform sm:-translate-y-1/2 bg-black/5 text-white font-semibold tracking-wide text-xs sm:text-base pl-2 pr-6 py-1.5 sm:pl-4 sm:pr-9 sm:py-3 whitespace-nowrap outline-none [clip-path:polygon(0%_0%,80%_0%,100%_50%,80%_100%,0%_100%)] [filter:drop-shadow(0_0_1px_rgb(34,197,94))_drop-shadow(0_0_1px_rgb(34,197,94))_drop-shadow(0_0_8px_rgba(34,197,94,0.8))] hover:[filter:drop-shadow(0_0_2px_rgb(34,197,94))_drop-shadow(0_0_2px_rgb(34,197,94))_drop-shadow(0_0_16px_rgb(34,197,94))] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer'
              initial={{ x: 100, y: 0, scale: 0.3 }}
              animate={{ x: 0, y: 0, scale: 1 }}
              exit={{ x: 150, scale: 0.3, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              Coding ►
            </motion.button>
          )}
        </AnimatePresence>

        {/* Return Button — up-pointing arrow, anchored bottom */}
        <AnimatePresence>
          {activeSet !== null && (
            <motion.button
              key='return'
              onClick={() => setActiveSet(null)}
              className='pointer-events-auto absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-black/50 text-white font-semibold tracking-wide text-xs sm:text-base px-4 py-1.5 sm:px-6 sm:py-3 rounded whitespace-nowrap outline-none [filter:drop-shadow(0_0_1px_rgb(148,163,184))_drop-shadow(0_0_1px_rgb(148,163,184))_drop-shadow(0_0_8px_rgba(148,163,184,0.5))] hover:[filter:drop-shadow(0_0_2px_rgb(148,163,184))_drop-shadow(0_0_2px_rgb(148,163,184))_drop-shadow(0_0_16px_rgb(148,163,184))] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer'
              initial={{ y: 100, scale: 0.3 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 150, scale: 0.3, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              Return to index
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Animated Elements Container */}
      <div
        className={`relative flex min-h-dvh justify-center md:absolute md:inset-0 md:overflow-y-auto ${
          activeSet !== null
            ? 'items-start py-20 md:items-center md:py-8'
            : 'items-center'
        }`}
      >
        <AnimatePresence mode='wait'>
          {activeSet === null && (
            <motion.div
              key='index'
              initial={
                firstLoad
                  ? { scale: 0.9, opacity: 0 } // first-time animation
                  : { scale: 0.9, opacity: 0 } // returning animation
              }
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: firstLoad ? 1 : 0.2 }}
              className='flex min-h-dvh w-full items-center justify-center md:h-full md:min-h-0'
            >
              <IndexText
                onLearnMore={() => setIsCallingCardOpen(true)}
                showLearnMore={!firstLoad}
              />
            </motion.div>
          )}

          {activeSet !== null && (
            <motion.div
              key={activeSet}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className={`${getSetLayout(activeSet)} section-shell`}
            >
              {/* Top element */}
              <AnimatedElement
                className={
                  activeSet === 3
                    ? 'section-region md:min-h-0 md:flex-1'
                    : activeSet === 2
                      ? 'section-region h-auto! shrink-0 md:h-full! md:min-h-0 md:flex-[1.2] md:basis-0 md:shrink'
                      : 'section-region md:min-h-0 md:flex-1'
                }
                component={
                  <div
                    className={`${getChildClasses(activeSet, 0)} ${
                      activeSet === 2 ? 'h-auto! md:h-full!' : ''
                    } flex lg:min-h-0`}
                  >
                    {elementsData[activeSet][0].component}
                  </div>
                }
                direction={elementsData[activeSet][0].direction}
              />

              {/* Bottom row (Set 2) */}
              {activeSet === 2 && (
                <div className='section-region flex min-h-0 w-full shrink-0 flex-col md:flex-1 md:basis-0 md:flex-row md:shrink md:overflow-hidden'>
                  {elementsData[2].slice(1).map((el, idx) => (
                    <AnimatedElement
                      key={idx + 1}
                      className='h-auto! min-h-0 shrink-0 md:h-full! md:flex-1 md:basis-0 md:shrink'
                      component={
                        <div className='flex h-auto min-h-0 w-full md:h-full'>
                          {el.component}
                        </div>
                      }
                      direction={el.direction}
                      delay={(idx + 1) * 0.1}
                    />
                  ))}
                </div>
              )}

              {/* For Sets 1 and 3 */}
              {activeSet !== 2 && (
                <div
                  className={
                    activeSet === 3
                      ? 'section-region flex w-full min-w-0 flex-col md:h-full md:min-h-0 md:flex-1 md:overflow-hidden'
                      : 'section-region flex w-full flex-col'
                  }
                >
                  {elementsData[activeSet as 1 | 3].slice(1).map((el, idx) => (
                    <AnimatedElement
                      key={idx + 1}
                      className='md:min-h-0 md:flex-1'
                      component={
                        <div
                          className={
                            activeSet === 3
                              ? 'flex w-full min-w-0 md:h-full md:min-h-0 md:flex-1'
                              : 'w-full h-full flex'
                          }
                        >
                          {el.component}
                        </div>
                      }
                      direction={el.direction}
                      delay={(idx + 1) * 0.1}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Home;
