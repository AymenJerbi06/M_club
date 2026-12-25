/** How wide a word is in capitals, counted in ordinary letters: an M takes more room than an I. */
export const wide = (s: string) => [...s].reduce((n, c) => n + (/[mw]/i.test(c) ? 1.45 : /[il .'’]/i.test(c) ? 0.55 : 1), 0);
