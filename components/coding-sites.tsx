const sites = [
  { host: 'This website', url: 'https://boesen.fi' },
  {
    host: 'SPML official website',
    url: 'https://boffaus.fi',
  },
  { host: 'Sotahuuto event website', url: 'https://sotahuuto.fi' },
  { host: 'a calling card website', url: 'https://mattimuhonen.fi' },
  { host: 'BLUSH2024 event website', url: 'https://blush2024.netlify.app' },
  { host: 'Personnel introductory website', url: 'https://aaroviitanen.com' },
  { host: 'A simulated terminal UI', url: 'https://tosui.netlify.app/index' },
  {
    host: 'PACKY -  a school group project',
    url: 'https://jamk-packy.netlify.app',
  },
];

const itemColors = [
  'border-violet-400 text-violet-200 bg-violet-900/40',
  'border-pink-400 text-pink-200 bg-pink-900/40',
  'border-cyan-400 text-cyan-200 bg-cyan-900/40',
  'border-emerald-400 text-emerald-200 bg-emerald-900/40',
  'border-amber-400 text-amber-200 bg-amber-900/40',
  'border-rose-400 text-rose-200 bg-rose-900/40',
  'border-sky-400 text-sky-200 bg-sky-900/40',
  'border-fuchsia-400 text-fuchsia-200 bg-fuchsia-900/40',
];

export const CodingSites = () => {
  return (
    <div className="element-secondary bg-indigo-900 glow glow-purple p-4">
      <h1>Site showcase</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 space-y-0 p-0 bg-transparent border-none [&>li+li]:mt-0">
        {sites.map((site, i) => (
          <li key={site.host} className={`rounded-lg p-2 ${itemColors[i]}`}>
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center hover:brightness-125 transition-all"
            >
              {site.host}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
