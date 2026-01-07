/* eslint-disable @next/next/no-img-element */
import { FC, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CallingCard: FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className='
              fixed
              inset-0
              bg-black/40
              backdrop-blur-sm
              z-60
            '
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Card */}
      <motion.div
        onClick={() => setOpen((prev) => !prev)}
        role='button'
        aria-expanded={open}
        className='
          fixed
          bottom-0
          right-0
          cursor-pointer
          bg-[#f6f2e8]
          border-2
          border-dashed
          border-black/30
          rounded-xl
          shadow-2xl
          w-96
          h-42
          max-w-screen
          z-60
        '
        animate={open ? 'open' : 'closed'}
        initial='closed'
        variants={{
          closed: {
            x: '72%',
            y: '95%',
            rotate: 45,
            scale: 0.95,
          },
          open: {
            x: '-0vw',
            y: '-0vh',
            rotate: 0,
            scale: 1,
          },
        }}
        transition={{
          type: 'spring',
          stiffness: 140,
          damping: 18,
          mass: 0.8,
        }}
      >
        {/* Prevent overlay click-through */}
        <div
          className='flex gap-5 p-6'
          onClick={(e) => {
            if (open) e.stopPropagation();
          }}
        >
          <img
            src='/sb-logo.png'
            alt='Profile'
            className='
              ml-6
              w-18
              h-18
              rounded-full
              object-cover
              border-2
              border-black/20
              shrink-0
            '
          />

          <div className='text-sm text-neutral-800'>
            <h4 className='mb-2 text-lg font-semibold'>Severi Boesen</h4>
            <p className='-rotate-90 -left-13 top-18 absolute opacity-50'>
              Contact me
            </p>
            <p className='mb-2 text-xs! leading-relaxed p-0!'>
              Producer | Designer | Developer
            </p>

            <p className='leading-relaxed text-xl! p-0! w-full absolute left-14 top-26 opacity-80'>
              augustboesen(at)gmail.com
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default CallingCard;
