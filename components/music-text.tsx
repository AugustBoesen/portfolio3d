const experience = new Date().getFullYear() - 2013;

export const MusicText = () => {
  return (
    <div className='element-secondary md:overflow-y-auto'>
      <h1 className='section-title'>Music production</h1>
      <p className='max-w-prose'>
        I have been doing music production and sound design for {experience}{' '}
        years. I specialize in adaptive soundscapes and precise virtual
        instrumentation.
      </p>
    </div>
  );
};
