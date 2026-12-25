const musicExamples = [
  {
    label: 'Orchestral sheet music writing',
    href: '/Valse%20di%20Koi%20No%20Yokan%20-%20Full.pdf',
  },
  { label: 'Choral sheet music writing', href: '#' },
  {
    label: 'Video game music production',
    href: 'https://store.steampowered.com/app/3286090/Exsanguination/',
  },
  {
    label: 'Video game concept album',
    href: 'https://soundcloud.com/scionicmusicproductions/sets/time-after-time-an-oot-soundfont-project?si=03330070cce346b88fcc681b4af45fb3&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
  },
];

export const MusicQuote = () => {
  return (
    <div className='element-secondary md:overflow-y-auto'>
      <h1 className='section-title'>Other examples</h1>
      <ul className='w-full h-full max-w-2xl border-none bg-none'>
        {musicExamples.map(({ label, href }) => (
          <li
            key={label}
            className='border-blue-300/60 bg-blue-950/35 p-0 font-semibold leading-snug text-blue-100 transition-colors hover:bg-blue-900/50'
          >
            <a className='block rounded-lg px-3 py-2' href={href}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
