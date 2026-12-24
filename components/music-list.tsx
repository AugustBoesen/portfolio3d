'use client';

import React, { useState } from 'react';

const videos = [
  { title: 'Modern', id: 'sB6h382N_a8' },
  { title: 'Classic', id: 'fsqnk1I7fLw' },
  { title: 'Latin', id: 'iMUtgreTtKI' },
  { title: 'Acapella', id: 'Q1OnFasysx8' },
  { title: 'Folk', id: '-HwajWZidos' },
  { title: 'EDM', id: 'ri-rpTDbnnU' },
] as const;

const MusicList: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<(typeof videos)[number]>(
    videos[0],
  );

  return (
    <section className='element-primary items-center justify-center gap-4 p-4 sm:p-6'>
      <div
        className='h-auto w-full max-w-3xl shrink-0 overflow-x-auto overflow-y-hidden p-2'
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
                  isSelected ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
                onClick={() => setSelectedVideo(video)}
              >
                {video.title}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id='music-video-player'
        role='tabpanel'
        aria-labelledby={`music-tab-${selectedVideo.id}`}
        className='relative aspect-video w-full max-w-3xl overflow-hidden rounded-lg'
      >
        <iframe
          className='absolute inset-0 h-full w-full'
          src={`https://www.youtube.com/embed/${selectedVideo.id}`}
          title={`${selectedVideo.title} — YouTube video player`}
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
          referrerPolicy='strict-origin-when-cross-origin'
          allowFullScreen
        />
      </div>
    </section>
  );
};

export default MusicList;
