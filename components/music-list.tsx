import React from 'react';

type CompositionType = 'cover' | 'original';

type Genre =
  | 'EDM'
  | 'Rock'
  | 'Pop'
  | 'Jazz'
  | 'Classical'
  | 'Hip Hop'
  | 'Ambient'
  | 'Folk'
  | 'Punk'
  | 'Metal'
  | 'Cinematic'
  | 'Game OST'
  | 'Other';

interface Song {
  name: string;
  composition: CompositionType;
  genre: Genre;
  url?: string; // Optional link
}

interface MusicListProps {
  songs?: Song[];
}

const compositionClasses: Record<CompositionType, string> = {
  original: 'bg-cyan-400 text-black',
  cover: 'bg-orange-400 text-black',
};

const genreClasses: Record<Genre, string> = {
  EDM: 'bg-violet-500 text-black',
  Rock: 'bg-red-500 text-black',
  Pop: 'bg-fuchsia-500 text-black',
  Jazz: 'bg-emerald-400 text-black',
  Classical: 'bg-yellow-400 text-black',
  'Hip Hop': 'bg-sky-400 text-black',
  Ambient: 'bg-teal-400 text-black',
  Folk: 'bg-green-400 text-black',
  Punk: 'bg-rose-400 text-black',
  Metal: 'bg-amber-400 text-black',
  Cinematic: 'bg-indigo-400 text-black',
  'Game OST': 'bg-lime-400 text-black',
  Other: 'bg-gray-400 text-black',
};

const MusicList: React.FC<MusicListProps> = ({
  songs = [
    {
      name: '[Album] - Among us',
      composition: 'original',
      genre: 'EDM',
      url: 'https://example.com/song1',
    },
    {
      name: '[Album] - Time after time',
      composition: 'original',
      genre: 'Game OST',
      url: 'https://example.com/song2',
    },
    {
      name: 'Vapauta',
      composition: 'original',
      genre: 'Ambient',
      url: 'https://example.com/song1',
    },
    {
      name: 'Kun tiden vil vise',
      composition: 'original',
      genre: 'Classical',
      url: 'https://example.com/song2',
    },
    {
      name: 'Jupinaräp 2025',
      composition: 'original',
      genre: 'Hip Hop',
      url: 'https://example.com/song1',
    },
    {
      name: 'Meillä on tää JAMKO',
      composition: 'original',
      genre: 'Punk',
      url: 'https://example.com/song2',
    },
    {
      name: 'Me ei tulla olemaan',
      composition: 'original',
      genre: 'Pop',
      url: 'https://example.com/song1',
    },
    {
      name: 'Nestorin joulu',
      composition: 'original',
      genre: 'Pop',
      url: 'https://example.com/song2',
    },
    {
      name: 'RE.WIND',
      composition: 'original',
      genre: 'EDM',
      url: 'https://example.com/song1',
    },
    {
      name: 'One Shot',
      composition: 'original',
      genre: 'EDM',
      url: 'https://example.com/song2',
    },
    {
      name: 'Clamor Victoriae',
      composition: 'original',
      genre: 'Cinematic',
      url: 'https://example.com/song1',
    },
    {
      name: 'Turvallista matkaa',
      composition: 'original',
      genre: 'Jazz',
      url: 'https://example.com/song2',
    },
    {
      name: 'Cold',
      composition: 'cover',
      genre: 'EDM',
      url: 'https://example.com/song1',
    },
    {
      name: 'Knockout',
      composition: 'cover',
      genre: 'EDM',
      url: 'https://example.com/song2',
    },
    {
      name: 'In my arms',
      composition: 'cover',
      genre: 'EDM',
      url: 'https://example.com/song1',
    },
    {
      name: 'CICAPO',
      composition: 'cover',
      genre: 'EDM',
      url: 'https://example.com/song1',
    },
    {
      name: 'Vot I Kaalina',
      composition: 'cover',
      genre: 'Metal',
      url: 'https://example.com/song2',
    },
    {
      name: 'Mies ulos sinusta',
      composition: 'cover',
      genre: 'Metal',
      url: 'https://example.com/song1',
    },
    {
      name: 'Metsäkansa',
      composition: 'cover',
      genre: 'Folk',
      url: 'https://example.com/song1',
    },
    {
      name: 'Kannella',
      composition: 'cover',
      genre: 'Folk',
      url: 'https://example.com/song2',
    },
    {
      name: 'Oksat',
      composition: 'cover',
      genre: 'Folk',
      url: 'https://example.com/song1',
    },
    {
      name: 'Tuulenherättäjä',
      composition: 'cover',
      genre: 'Folk',
      url: 'https://example.com/song2',
    },
    {
      name: 'Laaksotanssi',
      composition: 'cover',
      genre: 'Folk',
      url: 'https://example.com/song1',
    },
    {
      name: 'Käärmekoto',
      composition: 'cover',
      genre: 'Folk',
      url: 'https://example.com/song2',
    },
    {
      name: 'Hiekkavalaat',
      composition: 'cover',
      genre: 'Folk',
      url: 'https://example.com/song1',
    },
    {
      name: 'Myrskyntuoja',
      composition: 'cover',
      genre: 'Folk',
      url: 'https://example.com/song2',
    },
  ],
}) => {
  return (
    <section className='element-primary'>
      <div className='rounded-xl flex flex-col gap-4'>
        <h2 className='text-white text-lg font-semibold'>Discography</h2>

        <ul className='h-[50vh] overflow-y-scroll divide-y divide-neutral-800'>
          {songs.map((song, index) => (
            <li key={index}>
              <a
                href={song.url ?? '#'} // Default to # if no URL
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center justify-between py-2 px-2 rounded-lg hover:bg-neutral-900 transition-colors'
              >
                <span className='text-white text-sm'>{song.name}</span>

                <div className='flex gap-2 shrink-0'>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      compositionClasses[song.composition]
                    }`}
                  >
                    {song.composition === 'original' ? 'Original' : 'Cover'}
                  </span>

                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      genreClasses[song.genre]
                    }`}
                  >
                    {song.genre}
                  </span>
                </div>
              </a>
            </li>
          ))}

          {songs.length === 0 && (
            <li className='py-4 text-center text-neutral-500 text-sm'>
              No tracks yet
            </li>
          )}
        </ul>
      </div>
    </section>
  );
};

export default MusicList;
