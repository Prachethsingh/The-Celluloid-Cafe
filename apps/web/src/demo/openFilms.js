// Public-domain / open films playable in the demo, streamed directly from
// Internet Archive. Every URL was HEAD-verified (200, video/mp4) on
// 2026-12-14 before inclusion. These are the ONLY playable titles in demo
// mode; everything else keeps the honest "source unavailable" state.
const ia = (identifier, file) =>
  `https://archive.org/download/${identifier}/${file.split('/').map(encodeURIComponent).join('/')}`;
const thumb = identifier => `https://archive.org/services/img/${identifier}`;

function openFilm({ id, title, year, rating, genres, runtime, description, identifier, file }) {
  return {
    id,
    title,
    type: 'movie',
    year,
    rating,
    genres,
    runtime,
    description,
    language: 'English',
    poster_url: thumb(identifier),
    backdrop_url: thumb(identifier),
    availability: {},
    availability_verified: false,
    open_film: { url: ia(identifier, file), host: 'Internet Archive', license: 'Public domain' },
  };
}

export const OPEN_FILMS = [
  openFilm({
    id: 'open-night-of-the-living-dead', title: 'Night of the Living Dead', year: 1968, rating: 7.8,
    genres: ['Horror', 'Thriller'], runtime: '1h 36m',
    description: 'Strangers barricade themselves in a farmhouse while the dead rise outside. George A. Romero\'s landmark independent horror film entered the public domain on release.',
    identifier: 'night-of-the-living-dead_1968', file: 'Night of the Living Dead - (1968).mp4',
  }),
  openFilm({
    id: 'open-charade', title: 'Charade', year: 1963, rating: 7.9,
    genres: ['Romance', 'Mystery', 'Comedy'], runtime: '1h 53m',
    description: 'A widow in Paris is pursued by strangers hunting her late husband\'s stolen fortune, with Cary Grant as her charmingly unreliable ally.',
    identifier: 'charade-1963-cary-grant-audrey-hepburn-comedy-mystery-romance-thriller-full-movie', file: 'Charade_READY.mp4',
  }),
  openFilm({
    id: 'open-his-girl-friday', title: 'His Girl Friday', year: 1940, rating: 7.8,
    genres: ['Comedy', 'Romance'], runtime: '1h 32m',
    description: 'A newspaper editor schemes to keep his star reporter — and ex-wife — from leaving the paper and remarrying. Howard Hawks\' rapid-fire screwball classic.',
    identifier: 'HisGirlFriday-1940', file: 'CaryGrant-1940-HisGirlFriday.mp4',
  }),
  openFilm({
    id: 'open-the-general', title: 'The General', year: 1926, rating: 8.1,
    genres: ['Comedy', 'Action', 'War'], runtime: '1h 18m',
    description: 'Buster Keaton chases his stolen locomotive through enemy lines in the Civil War. Widely regarded as one of the greatest silent films ever made.',
    identifier: 'the-general-1926_202505', file: 'The General (1926).mp4',
  }),
  openFilm({
    id: 'open-nosferatu', title: 'Nosferatu', year: 1922, rating: 7.9,
    genres: ['Horror', 'Fantasy'], runtime: '1h 34m',
    description: 'F. W. Murnau\'s unauthorized Dracula adaptation: Count Orlok brings plague and shadow to a German town. The defining film of German Expressionism.',
    identifier: 'nosferatu-rescored-1922', file: 'Nosferatu Rescored 1922.mp4',
  }),
  openFilm({
    id: 'open-plan-9', title: 'Plan 9 from Outer Space', year: 1959, rating: 3.9,
    genres: ['Science Fiction', 'Horror'], runtime: '1h 19m',
    description: 'Ed Wood\'s gloriously inept alien-invasion epic: flying saucers, resurrected corpses, and cardboard tombstones. A beloved cult classic.',
    identifier: 'plan.-9.-from.-outer.-space.-1957', file: 'Plan 9 From Outer Space (1957)/mp4/Plan.9.From.Outer.Space.1957.mp4',
  }),
  openFilm({
    id: 'open-detour', title: 'Detour', year: 1945, rating: 7.3,
    genres: ['Crime', 'Drama', 'Film Noir'], runtime: '1h 08m',
    description: 'A hitchhiking pianist takes a dead man\'s identity and falls into the grip of a femme fatale. Edgar G. Ulmer\'s lean, fatalistic noir masterpiece.',
    identifier: 'detour-1945_202502', file: 'Detour 1945.mp4',
  }),
  openFilm({
    id: 'open-carnival-of-souls', title: 'Carnival of Souls', year: 1962, rating: 7.0,
    genres: ['Horror', 'Mystery'], runtime: '1h 18m',
    description: 'After surviving a car crash, a church organist is haunted by a pale figure and drawn to an abandoned carnival pavilion. Eerie, dreamlike low-budget horror.',
    identifier: 'carnival_of_souls', file: 'carnival_of_souls_512kb.mp4',
  }),
];
