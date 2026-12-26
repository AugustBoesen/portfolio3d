'use client';

import React, { useEffect, useRef, useState } from 'react';

const videos = [
  { title: 'Modern', id: 'sB6h382N_a8' },
  { title: 'Classic', id: 'fsqnk1I7fLw' },
  { title: 'Latin', id: 'iMUtgreTtKI' },
  { title: 'Acapella', id: 'Q1OnFasysx8' },
  { title: 'Cinematic', id: 'KW-KKvmCBh0?si=rF0_W7biVyt1ioJQ' },
  { title: 'Folk', id: '-HwajWZidos' },
  { title: 'EDM', id: 'ri-rpTDbnnU' },
] as const;

const MusicList: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<(typeof videos)[number]>(
    videos[0],
  );
  const [loadedVideoId, setLoadedVideoId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const isVideoLoading = loadedVideoId !== selectedVideo.id;

  useEffect(() => {
    const container = scrollContainerRef.current;

    if (!container) {
      return;
    }

    const updateScrollControls = () => {
      const maxScrollLeft = container.scrollWidth - container.clientWidth;

      setCanScrollLeft(container.scrollLeft > 1);
      setCanScrollRight(container.scrollLeft < maxScrollLeft - 1);
    };

    const resizeObserver = new ResizeObserver(updateScrollControls);
    resizeObserver.observe(container);
    container.addEventListener('scroll', updateScrollControls, { passive: true });
    updateScrollControls();

    return () => {
      resizeObserver.disconnect();
      container.removeEventListener('scroll', updateScrollControls);
    };
  }, []);

  const selectVideo = (video: (typeof videos)[number]) => {
    if (video.id !== selectedVideo.id) {
      setSelectedVideo(video);
    }
  };

  const scrollVideos = (direction: 'left' | 'right') => {
    scrollContainerRef.current?.scrollBy({
      left: direction === 'left' ? -240 : 240,
      behavior: 'smooth',
    });
  };

  return (
    <section className='element-primary items-center justify-center gap-4 p-4 sm:p-6'>
      <div className='w-full max-w-3xl shrink-0'>
        <div className='flex items-center gap-2'>
          {canScrollLeft && (
            <button
              type='button'
              className='music-scroll-button'
              aria-label='Scroll videos left'
              onClick={() => scrollVideos('left')}
            >
              <span aria-hidden='true'>&larr;</span>
            </button>
          )}

          <div
            ref={scrollContainerRef}
            className='music-video-scroll h-auto min-w-0 flex-1 overflow-x-auto overflow-y-hidden px-2 pb-3 pt-2'
            role='tablist'
            aria-label='Choose a video'
          >
            <div className='flex w-max min-w-full justify-center gap-2'>
              {videos.map((video) => {
                const isSelected = video.id === selectedVideo.id;

                return (
                  <button
                    key={video.id}
                    id={`music-tab-${video.id}`}
                    type='button'
                    role='tab'
                    aria-selected={isSelected}
                    aria-controls='music-video-player'
                    className={`shrink-0 rounded-md px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
                      isSelected
                        ? 'bg-blue-500/25 text-white'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                    onClick={() => selectVideo(video)}
                  >
                    {video.title}
                  </button>
                );
              })}
            </div>
          </div>

          {canScrollRight && (
            <button
              type='button'
              className='music-scroll-button'
              aria-label='Scroll videos right'
              onClick={() => scrollVideos('right')}
            >
              <span aria-hidden='true'>&rarr;</span>
            </button>
          )}
        </div>
      </div>

      <div
        id='music-video-player'
        role='tabpanel'
        aria-labelledby={`music-tab-${selectedVideo.id}`}
        aria-busy={isVideoLoading}
        className='relative aspect-video w-full max-w-3xl overflow-hidden rounded-lg'
      >
        {isVideoLoading && (
          <div
            className='absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-neutral-950'
            role='status'
            aria-live='polite'
          >
            <div
              className='h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-blue-400'
              aria-hidden='true'
            />
            <span className='text-sm font-medium tracking-wide text-white/80'>
              Loading YouTube embed...
            </span>
          </div>
        )}

        <iframe
          key={selectedVideo.id}
          className='absolute inset-0 h-full w-full'
          src={`https://www.youtube.com/embed/${selectedVideo.id}`}
          title={`${selectedVideo.title} — YouTube video player`}
          onLoad={() => setLoadedVideoId(selectedVideo.id)}
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
          referrerPolicy='strict-origin-when-cross-origin'
          allowFullScreen
        />
      </div>
    </section>
  );
};

export default MusicList;
