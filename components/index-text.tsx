/* eslint-disable react-hooks/set-state-in-effect */
'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getTimeGreeting } from './timeGreeting';
import getAge from './age';
import Image from 'next/image';

export const IndexText = () => {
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
      className='flex flex-col items-center h-[80vh] w-[80vw] gap-4'
      variants={containerVariants}
      initial='hidden'
      animate='visible'
    >
      <motion.h1
        variants={childVariants}
        className='z-50 border-none text-center!'
      >
        {greeting || 'Hello'}
      </motion.h1>
      <div className='flex md:flex-row flex-col-reverse justify-center items-center'>
        <div className='md:w-1/2 w-full items-start justify-start text-center'>
          <motion.p variants={childVariants}>
            I am <b>Severi</b>, a {getAge()} years old savonian fellow with a
            <b> passion to create.</b>
          </motion.p>
          <motion.p variants={childVariants}>
            <b>Welcome to my portfolio website</b>. Use the buttons or arrow
            keys to navigate around categorized sections: music, coding &
            projects.
          </motion.p>
          <motion.p variants={childVariants}>
            <b>You can find my contacts</b> from the bottom right. I will gladly
            provide further details but am currently not looking for work.
          </motion.p>
        </div>
        <div className='md:h-100 md:w-72 mb-6 w-36 h-54 relative'>
          <Image
            src='/profile.jpg'
            alt='profile-blur'
            width={500}
            height={500}
            className='absolute inset-0 w-full h-full rounded-bl-full rounded-t-full object-cover blur-2xl z-10'
          />
          <Image
            src='/profile.jpg'
            alt='profile'
            width={500}
            height={500}
            className='absolute inset-0 w-full h-full rounded-bl-full rounded-t-full object-cover z-20'
          />
        </div>
      </div>
    </motion.div>
  );
};
