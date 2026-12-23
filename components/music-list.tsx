import React from 'react';

const channels = [
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@scionicmusic',
    description:
      'More personal works and my nintendo folk cover project VELARIUM.',
    bg: 'bg-[#FF0000]',
    hoverBg: 'hover:bg-[#cc0000]',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='currentColor'
        className='w-8 h-8 shrink-0'
        aria-hidden='true'
      >
        <path d='M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' />
      </svg>
    ),
  },
  {
    name: 'Spotify',
    url: 'https://open.spotify.com/artist/4BEObZRvZaxe6kZxeEDPMl?si=h6vrzc1DS76X1zYt4oPF2w',
    description:
      'Original EDM EP released back in 2020 and a few named collaborations.',
    bg: 'bg-[#1DB954]',
    hoverBg: 'hover:bg-[#17a349]',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='currentColor'
        className='w-8 h-8 shrink-0'
        aria-hidden='true'
      >
        <path d='M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z' />
      </svg>
    ),
  },
  {
    name: 'SoundCloud',
    url: 'https://soundcloud.com/scionicmusicproductions',
    description:
      'Concept albums, lighthearted works and demos. Partly synced with YouTube.',
    bg: 'bg-[#FF5500]',
    hoverBg: 'hover:bg-[#e04a00]',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='currentColor'
        className='w-8 h-8 shrink-0'
        aria-hidden='true'
      >
        <path d='M1.175 12.225c-.016 0-.094.007-.111.019l-.063 1.056.063 1.009c.017.012.095.019.111.019.264 0 .48-.217.48-.481v-.12c.001-.264-.216-.502-.48-.502zm1.81-.8c-.023 0-.046.002-.068.005l-.06 1.851.06.932c.022.003.045.005.068.005.38 0 .687-.308.687-.688v-.417c0-.38-.307-.688-.687-.688zm2.428.562c-.028 0-.055.003-.082.007l-.056 1.289.056.864c.027.004.054.007.082.007.454 0 .821-.368.821-.822v-.523c0-.454-.367-.822-.821-.822zm2.428-.282c-.033 0-.066.004-.098.01l-.052 1.571.052.818c.032.006.065.01.098.01.544 0 .985-.441.985-.985v-.439c0-.544-.441-.985-.985-.985zm2.43-.11c-.038 0-.077.004-.115.012l-.048 1.681.048.773c.038.008.077.012.115.012.635 0 1.149-.514 1.149-1.149v-.18c0-.635-.514-1.149-1.149-1.149zm2.43.063c-.044 0-.088.005-.131.014l-.044 1.618.044.728c.043.009.087.014.131.014.726 0 1.314-.588 1.314-1.314v-.042c0-.558-.348-1.033-.84-1.225a1.315 1.315 0 0 0-.474-.793zm2.015-.374c.015.234.024.473.024.714v.055c0 .157-.01.312-.027.464A1.973 1.973 0 0 0 16.65 14c1.089 0 1.972-.882 1.972-1.972 0-.936-.652-1.717-1.526-1.917a4.508 4.508 0 0 0-4.355-3.357 4.51 4.51 0 0 0-3.067 1.197v7.022H20.4c.882 0 1.6-.717 1.6-1.6 0-.882-.718-1.6-1.6-1.6a1.6 1.6 0 0 0-.583.109z' />
      </svg>
    ),
  },
];

const MusicList: React.FC = () => {
  return (
    <section className='element-primary min-h-0 h-full glow glow-white'>
      <div className='rounded-xl flex flex-col gap-4 h-full min-h-0'>
        <h2 className='section-title text-white'>Find my works</h2>

        <div className='flex flex-1 min-h-0 flex-col gap-3 overflow-y-auto overscroll-y-contain md:gap-4'>
          {channels.map((channel) => (
            <a
              key={channel.name}
              href={channel.url}
              target='_blank'
              rel='noopener noreferrer'
              className={`flex shrink-0 items-center gap-4 p-3 md:p-8 ${channel.bg} ${channel.hoverBg} text-white transition-colors`}
            >
              {channel.icon}
              <div>
                <p className='font-bold text-sm'>{channel.name}</p>
                <p className='text-xs opacity-80'>{channel.description}</p>
              </div>
            </a>
          ))}

          <div className='shrink-0 rounded-xl border border-white/15 bg-white/5 p-4 text-white'>
            <p className='text-xs opacity-85'>
              In addition to these accounts, I have a plethora of showcase works
              on personal storage. These include ghost producer work,
              project-related tracks and unreleased audio for demoing purposes.
              Ask if I have done it - odds may be in your favor!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MusicList;
