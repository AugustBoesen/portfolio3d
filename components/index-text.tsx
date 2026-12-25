/* eslint-disable react-hooks/set-state-in-effect */
'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getTimeGreeting } from './timeGreeting';
import getAge from './age';
import Image from 'next/image';

interface IndexTextProps {
  onLearnMore?: () => void;
  showLearnMore?: boolean;
}

export const IndexText = ({
  onLearnMore,
  showLearnMore = false,
}: IndexTextProps) => {
  const [greeting, setGreeting] = useState<string>('');

  useEffect(() => {
    setGreeting(getTimeGreeting());
  }, []);

  // Parent container variant for staggering children
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2, // each child animates 0.3s after the previous
      },
    },
  };

  // Child variant
  const childVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      className='relative z-0 mb-4 flex h-auto w-[min(88vw,72rem)] flex-col items-center gap-4 overflow-visible px-2 py-20 sm:px-4 md:h-[80vh] md:w-[min(80vw,72rem)] md:overflow-y-auto md:py-0'
      variants={containerVariants}
      initial='hidden'
      animate='visible'
    >
      <motion.h1
        variants={childVariants}
        className='home-title z-50 m-0! w-full max-w-none! border-none p-0! text-center!'
      >
        {greeting || 'Hello'}
      </motion.h1>
      <div className='flex w-full flex-col-reverse items-center justify-center gap-3 md:flex-row md:gap-8'>
        <div className='w-full max-w-2xl text-center md:w-1/2 md:text-left'>
          <motion.p variants={childVariants} className='text-lg sm:text-xl'>
            I am <b>Severi</b>, a {getAge()}-year-old savonian with a
            <b> passion to create.</b>
          </motion.p>
          <motion.p variants={childVariants}>
            <b>Welcome to my portfolio website</b>. Use the buttons or arrow
            keys to navigate around categorized sections. Music and coding
            introduce my professional qualifications while projects showcase
            things I&apos;ve done.
          </motion.p>
          <motion.p variants={childVariants}>
            <b>You can find my contacts</b> from the bottom right. I will gladly
            provide further details and am actively looking for new
            opportunities.
          </motion.p>
          {showLearnMore && (
            <button
              className='mt-4 h-min w-48 rounded-full border border-fuchsia-200 bg-black p-4 font-bold text-white transition-all hover:w-54 hover:bg-slate-900 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fuchsia-200 md:mt-8'
              style={
                {
                  '--glow-rgb': '0, 140, 153',
                  '--glow-rgb-light': '0, 77, 153',
                } as React.CSSProperties & Record<string, string>
              }
              onClick={onLearnMore}
            >
              Learn more
            </button>
          )}
        </div>
        <div className='md:h-100 md:w-72 mb-6 w-36 h-54 relative'>
          <Image
            src='/portrait-better.png'
            alt=''
            aria-hidden='true'
            width={500}
            height={500}
            className='absolute inset-0 w-full h-full rounded-br-full rounded-t-full object-cover object-[49%_center] blur-2xl z-10'
          />
          <Image
            src='/portrait-better.png'
            alt='profile'
            width={500}
            height={500}
            className='absolute inset-0 w-full h-full rounded-br-full rounded-t-full object-cover object-[49%_center] z-20'
          />
        </div>
      </div>
    </motion.div>
  );
};
