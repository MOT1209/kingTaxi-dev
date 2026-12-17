// src/pages/Home.jsx — King Arcade catalog: hero, live games grid and feature strip.
// All copy comes from the ar/en/de dictionary; the cover comes from the rendered 3D models.
import { Link } from 'react-router-dom';
import { LANGS, LANG_NAMES, isRtl } from '../i18n/dict.js';
import { asset, liveGames } from '../site.js';
import {
  IconArrowLeft, IconGamepad, IconGarage, IconGlobe, IconKeyboard, IconMap, IconPlay, IconTime, IconTilt,
} from '../components/TaxiIcons.jsx';

const FEATURES = [
  { key: '1', icon: <IconMap size={22} />, title: 'game.taxi.feat1Title', text: 'game.taxi.feat1' },
  { key: '2', icon: <IconTime size={22} />, title: 'game.taxi.feat2Title', text: 'game.taxi.feat2' },
  { key: '3', icon: <IconGarage size={22} />, title: 'game.taxi.feat3Title', text: 'game.taxi.feat3' },
  { key: '4', icon: <IconGamepad size={22} />, title: 'game.taxi.feat4Title', text: 'game.taxi.feat4' },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="30" height="30" focusable="false">
        <defs>
          <linearGradient id="bm-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe27a" />
            <stop offset="1" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <path d="M8 18.5 15 25l9-13 9 13 7-6.5-2.6 13.5H10.6L8 18.5Z" fill="url(#bm-gold)" />
        <circle cx="24" cy="10.5" r="2.2" fill="#ffe27a" />
        <g transform="translate(11 34)">
          <rect width="6.5" height="4.5" rx="1" fill="#f6c21b" />
          <rect x="6.5" width="6.5" height="4.5" fill="#f8fafc" />
          <rect x="13" width="6.5" height="4.5" fill="#f6c21b" />
          <rect x="19.5" width="6.5" height="4.5" rx="1" fill="#f8fafc" />
          <rect x="6.5" y="4.5" width="6.5" height="4.5" fill="#f6c21b" />
          <rect x="13" y="4.5" width="6.5" height="4.5" fill="#f8fafc" />
        </g>
      </svg>
    </span>
  );
}

function LangSwitch({ lang, onLang, label }) {
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      <IconGlobe size={16} />
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className={`lang-btn ${code === lang ? 'is-active' : ''}`}
          aria-pressed={code === lang}
          onClick={() => onLang(code)}
        >
          {LANG_NAMES[code]}
        </button>
      ))}
    </div>
  );
}

export default function Home({ lang, onLang, t }) {
  const dir = isRtl(lang) ? 'rtl' : 'ltr';
  const games = liveGames();
  const words = t('game.taxi.title').split(' ');
  const head = words[0];
  const tail = words.slice(1).join(' ');
  const tags = t('game.taxi.tag').split('·').map((s) => s.trim()).filter(Boolean);

  return (
    <div className="home" dir={dir} lang={lang}>
      <div className="home-bg" aria-hidden="true" />

      <header className="home-header">
        <Link to="/" className="brand">
          <BrandMark />
          <span className="brand-text">
            <strong>{t('site.title')}</strong>
            <span>{t('site.tagline')}</span>
          </span>
        </Link>
        <div className="home-header-actions">
          <LangSwitch lang={lang} onLang={onLang} label={t('taxi.settings.language')} />
          <Link to="/play/taxi" className="btn btn-primary btn-sm home-header-play">
            <IconPlay size={16} /> {t('site.play')}
          </Link>
        </div>
      </header>

      <main className="home-main">
        <section className="hero">
          <div className="hero-copy">
            <span className="kicker">
              <span className="kicker-dot" aria-hidden="true" />
              {t('site.kicker')}
            </span>
            <h1 className="hero-title">
              <span className="hero-title-top">{head}</span>
              {tail ? <span className="hero-title-accent">{tail}</span> : null}
            </h1>
            <p className="hero-sub">{t('game.taxi.sub')}</p>
            <ul className="hero-tags" aria-label={t('game.taxi.tag')}>
              {tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <p className="hero-hint">{t('game.taxi.hint')}</p>
            <div className="hero-actions">
              <Link to="/play/taxi" className="btn btn-primary btn-xl hero-cta">
                <IconPlay size={22} />
                <span>{t('game.taxi.cta')}</span>
                <IconArrowLeft size={20} className="icon-forward" />
              </Link>
              <a className="btn btn-ghost hero-secondary" href="#games">{t('site.games')}</a>
            </div>
            <div className="hero-ways">
              <span className="hero-ways-label">{t('site.controls')}</span>
              <span className="way-pill"><IconKeyboard size={16} /> {t('game.taxi.howKb')}</span>
              <span className="way-pill"><IconTilt size={16} /> {t('game.taxi.howTouch')}</span>
            </div>
          </div>

          <div className="hero-art">
            <span className="hero-orbit" aria-hidden="true" />
            <Link to="/play/taxi" className="hero-cover" aria-label={`${t('game.taxi.title')} — ${t('game.taxi.cta')}`}>
              <img src={asset('games/taxi.webp')} alt={t('game.taxi.cover')} width="1200" height="675" fetchPriority="high" />
              <span className="hero-cover-shade" aria-hidden="true" />
              <span className="hero-cover-play" aria-hidden="true"><IconPlay size={30} /></span>
              <span className="hero-cover-tag">{t('game.taxi.cta')}</span>
              <span className="hero-cover-strip" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <div className="checker-strip" aria-hidden="true" />

        <section id="games" className="catalog">
          <header className="section-head">
            <h2>{t('site.games')}</h2>
            <p>{t('site.catalogNote')}</p>
          </header>
          <div className="catalog-grid">
            {games.map((g) => (
              <article key={g.id} className="game-card">
                <Link to={g.route} className="game-card-cover" aria-label={`${t(g.titleKey)} — ${t('site.play')}`}>
                  <img src={asset(g.cover)} alt={t(g.coverKey)} width="1200" height="675" loading="lazy" />
                  <span className="game-card-live"><span className="live-dot" aria-hidden="true" /> {t('site.live')}</span>
                </Link>
                <div className="game-card-body">
                  <div className="game-card-head">
                    <h3>{t(g.titleKey)}</h3>
                    <span className="game-card-sub">{t(g.subKey)}</span>
                  </div>
                  <p className="game-card-hint">{t(g.hintKey)}</p>
                  <div className="game-card-tags">
                    {tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="game-card-foot">
                    <Link to={g.route} className="btn btn-primary">
                      <IconPlay size={18} /> {t('site.play')}
                    </Link>
                    <span className="game-card-keys"><IconKeyboard size={16} /> {t('game.taxi.howKb')}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="features">
          <header className="section-head">
            <h2>{t('site.features')}</h2>
          </header>
          <div className="feature-grid">
            {FEATURES.map((f, i) => (
              <article key={f.key} className="feature-card">
                <div className="feature-top">
                  <span className="feature-icon">{f.icon}</span>
                  <span className="feature-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{t(f.title)}</h3>
                <p>{t(f.text)}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <div className="home-footer-brand">
          <BrandMark />
          <strong>{t('site.title')}</strong>
        </div>
        <p>{t('site.footer')}</p>
      </footer>
    </div>
  );
}
