// src/App.jsx — shell: owns the language (ar/en/de), applies document lang/dir and routes.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { applyDocumentLang, loadLang, storeLang } from './lib/lang.js';
import { makeT } from './i18n/dict.js';
import Home from './pages/Home.jsx';
import GameTaxi from './pages/GameTaxi.jsx';

export default function App() {
  const [lang, setLang] = useState(() => loadLang());
  const t = useMemo(() => makeT(lang), [lang]);

  useEffect(() => {
    applyDocumentLang(lang);
    document.title = `${t('game.taxi.title')} — ${t('site.title')}`;
  }, [lang, t]);

  const onLang = useCallback((next) => {
    storeLang(next);
    setLang((prev) => (prev === next ? prev : next));
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home lang={lang} onLang={onLang} t={t} />} />
        <Route path="/play/taxi" element={<GameTaxi lang={lang} onLang={onLang} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
