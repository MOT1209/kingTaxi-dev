// src/site.js — catalog entries + accent colours for the King Arcade hub.
// Only live games are listed here; the taxi entry is the single live game.

export const BASE = (import.meta.env && import.meta.env.BASE_URL) || '/';

export function asset(path) {
  const root = BASE.endsWith('/') ? BASE : `${BASE}/`;
  return `${root}${String(path).replace(/^\/+/, '')}`;
}

export const SITE = {
  titleKey: 'site.title',
  taglineKey: 'site.tagline',
  defaultRoute: '/',
  games: [
    {
      id: 'taxi',
      route: '/play/taxi',
      status: 'live',
      titleKey: 'game.taxi.title',
      subKey: 'game.taxi.sub',
      tagKey: 'game.taxi.tag',
      hintKey: 'game.taxi.hint',
      coverKey: 'game.taxi.cover',
      cover: 'games/taxi.webp',
      accent: '#F6C21B',
      accentSoft: 'rgba(246, 194, 27, 0.18)',
      accent2: '#FF8A3D',
      ink: '#1b1303',
    },
  ],
};

export function liveGames() {
  return SITE.games.filter((g) => g.status === 'live');
}

export function gameAccent() {
  return SITE.games[0].accent;
}
