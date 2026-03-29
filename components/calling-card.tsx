/* eslint-disable @next/next/no-img-element */
import { FC, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CallingCardProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const CallingCard: FC<CallingCardProps> = ({
  open: controlledOpen,
  onOpenChange,
}) => {
  const [internalOpen, setInternalOpen] = useState<boolean>(false);
  const open = controlledOpen ?? internalOpen;

  const setOpen = (nextOpen: boolean | ((prev: boolean) => boolean)) => {
    const resolvedOpen =
      typeof nextOpen === 'function' ? nextOpen(open) : nextOpen;

    if (controlledOpen === undefined) {
      setInternalOpen(resolvedOpen);
    }

    onOpenChange?.(resolvedOpen);
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="
              fixed
              inset-0
              bg-black/40
              backdrop-blur-sm
              z-60
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
          >
            <div className="w- flex flex-col -mt-48 h-screen text-center justify-center items-center">
              <p className="text-2xl! font-bold">Email me.</p>
              <p className="">Click outside the card to return</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card */}
      <motion.div
        onClick={() => setOpen((prev) => !prev)}
        role="button"
        aria-expanded={open}
        className="fixed bottom-0 right-0 cursor-pointer bg-[#f6f2e8] border-2 border-dashed border-black/30 rounded-xl shadow-2xl w-96 h-42 max-w-screen z-60 overflow-hidden"
        animate={
          open
            ? {
                x: 'calc(-50vw + 50%)',
                y: 'calc(-50vh + 50%)',
                rotate: 0,
                opacity: 1,
              }
            : {
                x: 150,
                y: 270,
                rotate: 45,
                opacity: 1,
                transformOrigin: '100% 100%',
              }
        }
        initial={{
          x: 0,
          y: 0,
          rotate: 45,
          opacity: 0,
          transformOrigin: '-100% 0%',
        }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 20,
          mass: 0.8,
        }}
      >
        {/* Prevent overlay click-through */}
        <div
          className="flex gap-5 p-6"
          onClick={(e) => {
            if (open) e.stopPropagation();
          }}
        >
          <img
            src="/sb-logo.png"
            alt="Profile"
            className="
              ml-6
              w-18
              h-18
              rounded-full
              object-cover
              border-2
              border-black/20
              shrink-0
            "
          />

          <div className="text-sm text-neutral-800">
            <h4 className="mb-2 text-lg font-semibold">Severi Boesen</h4>
            <p className="-rotate-90 text-xl! -left-9 top-16 absolute opacity-50">
              Contact
            </p>
            <p className="mb-2 text-xs! leading-relaxed p-0!">
              Producer | Designer | Developer
            </p>

            <p className="leading-relaxed text-xl! p-0! w-full absolute left-14 top-26 opacity-80">
              augustboesen(at)gmail.com
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default CallingCard;
