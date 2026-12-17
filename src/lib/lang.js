// src/lib/lang.js — language choice shared by the catalog and the game.
import { LANGS } from '../i18n/dict.js';

const KEY = 'king:lang';

export function loadLang() {
  try {
    if (typeof localStorage !== 'undefined') {
      const v = localStorage.getItem(KEY);
      if (LANGS.includes(v)) return v;
    }
  } catch { /* private mode / blocked storage */ }
  return 'ar';
}

export function storeLang(lang) {
  if (!LANGS.includes(lang)) return;
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, lang);
  } catch { /* ignore */ }
}

export function applyDocumentLang(lang) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}
