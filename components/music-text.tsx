const experience = new Date().getFullYear() - 2013;

export const MusicText = () => {
  return (
    <div className='element-secondary bg-teal-900 glow glow-cyan'>
      <h1 className='section-title'>Music production</h1>
      <p className='max-w-prose'>
        I have been doing music production and sound design for {experience}{' '}
        years. My specialization in music production is instrumentative sound
        design and adaptive soundscapes. In addition to my discography, I have
        experience doing custom-made sound packs and soundscapes for games,
        pre-recorded radio shows, podcasts, live animations and performative
        event tracks.
      </p>
    </div>
  );
};
