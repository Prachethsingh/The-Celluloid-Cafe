// Demo-mode playback resolution: open/public-domain films only, streamed
// from Internet Archive. Any other title resolves to an honest unavailable
// state — the demo never looks up third-party stream sources.
import { OPEN_FILMS } from './openFilms';

function openFilmFor(content) {
  if (content?.open_film?.url) return content;
  return OPEN_FILMS.find(film => film.id === content?.id
    || film.title.toLowerCase() === String(content?.title || '').toLowerCase()) || null;
}

export async function resolvePlayback(content) {
  const film = openFilmFor(content);
  if (film?.open_film?.url) {
    return {
      sources: [{
        url: film.open_film.url,
        provider: 'Internet Archive (public domain)',
        quality: 'Archive',
        format: 'mp4',
      }],
      diagnostics: [],
    };
  }
  return {
    sources: [],
    diagnostics: ['Demo mode plays open/public-domain films only. This title has no open-film source, so playback is unavailable in the demo.'],
  };
}

export async function getNextPlayable(content, signal, onStatus) {
  const index = OPEN_FILMS.findIndex(film => film.id === content?.id
    || film.title.toLowerCase() === String(content?.title || '').toLowerCase());
  const next = OPEN_FILMS[index + 1];
  if (!next || signal?.aborted) return null;
  onStatus?.(`Next open film: ${next.title}`);
  return next;
}
