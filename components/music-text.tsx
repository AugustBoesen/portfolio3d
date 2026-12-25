const experience = new Date().getFullYear() - 2013;

export const MusicText = () => {
  return (
    <div className='element-secondary md:overflow-y-auto'>
      <h1 className='section-title'>Music production</h1>
      <p className='max-w-prose'>
        <b>I have been doing</b> music production and sound design for{' '}
        {experience} years. I specialize in adaptive soundscapes and precise
        virtual instrumentation.
      </p>
      <p>
        <b>I can work on anything</b> from singular tracks to hand-crafting a
        sound library for games, video or physical installations. I have
        equipment and access to a wide variety of audiotechnical solutions to
        your needs.
      </p>
      <p>
        <b>Salary is based on</b> amount of required feedback sessions before
        the final product. Larger projects include more feedback sessions, but
        even smaller commissions will have at least 2. Feedback sessions ensure
        satisfactory end products.
      </p>
    </div>
  );
};
