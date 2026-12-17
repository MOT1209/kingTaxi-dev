// src/components/TaxiScreens.jsx — loading/error overlays, menu, garage, settings, leaderboard,
// pause and shift-over screens for King Taxi. Every visible string comes from the ar/en/de dictionary.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDate, formatDec, formatNum, LANGS, LANG_NAMES } from '../i18n/dict.js';
import {
  PAINTS, PAINT_PRICE, UPGRADES, UPGRADE_KEYS, levelForSave, upgradeCost,
} from '../game/taxiLogic.js';
import {
  IconArrowLeft, IconCheck, IconCoin, IconEngine, IconFlagCheckered, IconGarage, IconGlobe, IconHandling,
  IconLock, IconNitro, IconPause, IconPlay, IconSettings, IconShare, IconStar, IconTrophy,
} from './TaxiIcons.jsx';

function dirOf(lang) {
  return lang === 'ar' ? 'rtl' : 'ltr';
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

export function LoadingScreen({ t, lang = 'ar', progress, error, onRetry }) {
  return (
    <div className="screen screen-loading" dir={dirOf(lang)}>
      <div className="loading-box">
        <div className="loading-emblem" aria-hidden="true"><IconFlagCheckered size={40} /></div>
        <h1>{t('taxi.menu.showcase')}</h1>
        <p className="loading-sub">{t('taxi.menu.showcaseSub')}</p>
        {error ? (
          <>
            <p className="loading-error">{t('common.loadingFailed')}</p>
            <button type="button" className="btn btn-primary" onClick={onRetry}>{t('common.retry')}</button>
          </>
        ) : (
          <>
            <div className="loading-bar"><span style={{ width: `${progress.total ? (progress.done / progress.total) * 100 : 0}%` }} /></div>
            <p className="loading-text">
              {t('common.loadingModels', { done: formatNum(progress.done, lang), total: formatNum(progress.total, lang) })}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export function MenuScreen({
  t, lang, save, onStart, onDaily, onGarage, onBoard, onSettings, onLang, dailyNote,
}) {
  const dir = dirOf(lang);
  const level = levelForSave(save);
  return (
    <div className="screen screen-menu" dir="ltr">
      <div className="menu-backdrop" aria-hidden="true" />
      <div className="menu-panel" dir={dir}>
        <div className="menu-top">
          <Link to="/" className="btn btn-ghost btn-sm">
            <IconArrowLeft size={18} className="icon-flip-rtl" /> {t('site.back')}
          </Link>
          <LangSwitch lang={lang} onLang={onLang} label={t('taxi.settings.language')} />
        </div>

        <div className="menu-hero">
          <span className="menu-kicker">{t('taxi.menu.showcaseSub')}</span>
          <h1 className="menu-title">{t('taxi.menu.showcase')}</h1>
          <p className="menu-tag">{t('game.taxi.tag')}</p>
          <p className="menu-hint">{t('taxi.menu.hint', {
            best: formatNum(save.best, lang), level: formatNum(level, lang), coins: formatNum(save.coins, lang),
          })}</p>
        </div>

        <div className="menu-actions">
          <button type="button" className="btn btn-primary btn-xl" data-menu="start" onClick={onStart}>
            <IconPlay size={24} /> <span>{t('taxi.menu.start')}</span>
          </button>
          <button type="button" className="btn btn-gold" data-menu="daily" onClick={onDaily}>
            <IconStar size={20} /> <span>{t('taxi.menu.daily')}</span>
          </button>
          <button type="button" className="btn btn-dark" data-menu="garage" onClick={onGarage}>
            <IconGarage size={20} /> <span>{t('taxi.menu.garage')}</span>
          </button>
          <button type="button" className="btn btn-dark" data-menu="leaderboard" onClick={onBoard}>
            <IconTrophy size={20} /> <span>{t('taxi.menu.leaderboard')}</span>
          </button>
          <button type="button" className="btn btn-dark" data-menu="settings" onClick={onSettings}>
            <IconSettings size={20} /> <span>{t('taxi.menu.settings')}</span>
          </button>
        </div>

        {dailyNote ? <p className="menu-daily-note">{dailyNote}</p> : null}
      </div>
      <div className="menu-credit" dir={dir}>{t('game.taxi.hint')}</div>
    </div>
  );
}

export function GarageScreen({
  t, lang, save, onUpgrade, onPaint, onBack, onStart,
}) {
  const dir = dirOf(lang);
  const [notice, setNotice] = useState(null);
  const noticeTimer = useRef(0);
  useEffect(() => () => clearTimeout(noticeTimer.current), []);

  const say = (text) => {
    setNotice(text);
    clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 2200);
  };

  const handleUpgrade = (kind) => {
    const res = onUpgrade(kind);
    if (res && res.ok) say(t('taxi.garage.bought'));
    else say(t('taxi.garage.notEnough'));
  };
  const handlePaint = (colorId) => {
    const res = onPaint(colorId);
    if (res && res.ok) say(res.cost > 0 ? t('taxi.garage.paintBought') : t('taxi.garage.paintSelected'));
    else if (res && res.reason === 'coins') say(t('taxi.garage.notEnough'));
  };

  const level = levelForSave(save);
  const icons = {
    engine: <IconEngine size={22} />,
    brakes: <IconPause size={22} />,
    handling: <IconHandling size={22} />,
    nitro: <IconNitro size={22} />,
  };

  return (
    <div className="screen screen-sheet" dir="ltr">
      <div className="sheet sheet-side" dir={dir}>
        <header className="sheet-head">
          <div>
            <span className="sheet-kicker">{t('taxi.garage.level', { n: formatNum(level, lang) })}</span>
            <h2><IconGarage size={24} /> {t('taxi.garage.title')}</h2>
          </div>
          <div className="sheet-head-right">
            <span className="coin-chip"><IconCoin size={18} /> {t('taxi.garage.coins', { coins: formatNum(save.coins, lang) })}</span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}>
              <IconArrowLeft size={18} className="icon-flip-rtl" /> {t('taxi.garage.back')}
            </button>
          </div>
        </header>

        <div className="sheet-scroll">
          <h3 className="sheet-section-title">{t('taxi.garage.upgrades')}</h3>
          <div className="upgrade-grid">
            {UPGRADE_KEYS.map((kind) => {
              const def = UPGRADES[kind];
              const lv = save.upgrades[kind] || 0;
              const cost = upgradeCost(kind, lv);
              const maxed = lv >= def.levels;
              const afford = cost != null && save.coins >= cost;
              return (
                <article key={kind} className={`upgrade-card ${maxed ? 'is-max' : ''}`} data-upgrade={kind}>
                  <div className="upgrade-head">
                    <span className="upgrade-icon">{icons[kind]}</span>
                    <div>
                      <strong>{t(`taxi.garage.${kind}`)}</strong>
                      <span className="upgrade-level">{t('taxi.garage.levelOf', { n: formatNum(lv, lang), max: formatNum(def.levels, lang) })}</span>
                    </div>
                  </div>
                  <div className="pips" aria-hidden="true">
                    {Array.from({ length: def.levels }, (_, i) => (
                      <span key={i} className={`pip ${i < lv ? 'is-on' : ''}`} />
                    ))}
                  </div>
                  <p className="upgrade-fx">{t(`taxi.garage.${kind}Fx`)}</p>
                  <button
                    type="button"
                    className={`btn btn-sm ${maxed ? 'btn-done' : afford ? 'btn-gold' : 'btn-dark'}`}
                    disabled={maxed}
                    onClick={() => handleUpgrade(kind)}
                  >
                    {maxed ? t('taxi.garage.max') : t('taxi.garage.upgradeCost', { cost: formatNum(cost, lang) })}
                  </button>
                </article>
              );
            })}
          </div>

          <h3 className="sheet-section-title">{t('taxi.garage.paints')}</h3>
          <div className="paint-grid">
            {PAINTS.map((p) => {
              const owned = save.owned.includes(p.id);
              const active = save.paint === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`paint-card ${active ? 'is-active' : ''}`}
                  data-paint={p.key}
                  onClick={() => handlePaint(p.id)}
                >
                  <span className="paint-swatch" style={{ background: p.id }} />
                  <span className="paint-name">{t(`taxi.garage.paint_${p.key}`)}</span>
                  <span className={`paint-state ${owned ? 'is-owned' : ''}`}>
                    {active ? <IconCheck size={14} /> : owned ? null : <IconLock size={14} />}
                    {active ? t('taxi.garage.owned') : owned ? t('taxi.garage.select') : t('taxi.garage.buy', { cost: formatNum(PAINT_PRICE, lang) })}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <footer className="sheet-foot">
          {notice ? <span className="sheet-notice" role="status">{notice}</span> : <span />}
          <button type="button" className="btn btn-primary" onClick={onStart}>
            <IconPlay size={20} /> {t('taxi.garage.testDrive')}
          </button>
        </footer>
      </div>
      <p className="sheet-tip" dir={dir}>{t('game.taxi.hint')}</p>
    </div>
  );
}

function Toggle({ label, hint, checked, onChange, t }) {
  return (
    <div className="set-row">
      <div className="set-row-text">
        <strong>{label}</strong>
        {hint ? <span>{hint}</span> : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={`toggle ${checked ? 'is-on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle-dot" />
        <span className="toggle-text">{checked ? t('common.on') : t('common.off')}</span>
      </button>
    </div>
  );
}

function Segmented({ label, value, options, onChange }) {
  return (
    <div className="set-block">
      <span className="set-label">{label}</span>
      <div className="segmented" role="group" aria-label={label}>
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className={`seg-btn ${value === opt.value ? 'is-active' : ''}`}
            aria-pressed={value === opt.value}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SettingsScreen({
  t, lang, save, onChange, onBack, onLang, tiltStatus, onRequestTilt, onCalibrate,
}) {
  const dir = dirOf(lang);
  const s = save.settings;
  const sens = Number.isFinite(+s.tiltSens) ? +s.tiltSens : 1;
  const tiltGranted = tiltStatus === 'granted';
  const tiltDenied = tiltStatus === 'denied';
  const statusText = tiltGranted
    ? t('taxi.settings.tiltGranted')
    : tiltDenied ? t('taxi.settings.tiltDenied') : t('taxi.settings.tiltIOSHint');

  return (
    <div className="screen screen-sheet" dir="ltr">
      <div className="sheet sheet-wide" dir={dir}>
        <header className="sheet-head">
          <div>
            <span className="sheet-kicker">{t('taxi.menu.showcase')}</span>
            <h2><IconSettings size={24} /> {t('taxi.settings.title')}</h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}>
            <IconArrowLeft size={18} className="icon-flip-rtl" /> {t('taxi.settings.back')}
          </button>
        </header>

        <div className="sheet-scroll settings-grid">
          <section className="set-card">
            <h3>{t('taxi.settings.controls')}</h3>
            <div className="control-cards">
              {['buttons', 'joystick', 'tilt'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`control-card ${s.control === mode ? 'is-active' : ''}`}
                  aria-pressed={s.control === mode}
                  data-control={mode}
                  onClick={() => onChange({ control: mode })}
                >
                  <strong>{t(`taxi.settings.control_${mode}`)}</strong>
                  <span>{t(`taxi.settings.control_${mode}_hint`)}</span>
                </button>
              ))}
            </div>
            <div className="set-block">
              <div className="set-range-head">
                <span className="set-label">{t('taxi.settings.tiltSens')}</span>
                <span className="range-value">{formatDec(sens, lang, 1)}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={sens}
                aria-label={t('taxi.settings.tiltSens')}
                onChange={(e) => onChange({ tiltSens: Number(e.target.value) })}
              />
            </div>
            <div className={`tilt-box ${tiltGranted ? 'is-granted' : ''} ${tiltDenied ? 'is-denied' : ''}`}>
              <span className="tilt-status">{statusText}</span>
              <div className="tilt-actions">
                <button type="button" className="btn btn-gold btn-sm" disabled={tiltGranted} onClick={onRequestTilt}>
                  {t('taxi.settings.tiltRequest')}
                </button>
                <button type="button" className="btn btn-dark btn-sm" onClick={onCalibrate}>
                  {t('taxi.settings.calibrate')}
                </button>
              </div>
              <span className="tilt-hint">{t('taxi.settings.calibrateHint')}</span>
            </div>
            <Toggle
              label={t('taxi.settings.autoGas')}
              hint={t('taxi.settings.autoGasHint')}
              checked={!!s.autoGas}
              onChange={(v) => onChange({ autoGas: v })}
              t={t}
            />
          </section>

          <section className="set-card">
            <h3>{t('taxi.settings.camera')} · {t('taxi.settings.quality')}</h3>
            <Segmented
              label={t('taxi.settings.camera')}
              value={s.camera}
              onChange={(v) => onChange({ camera: v })}
              options={['chase', 'top', 'hood'].map((v) => ({ value: v, label: t(`taxi.settings.camera_${v}`) }))}
            />
            <Segmented
              label={t('taxi.settings.quality')}
              value={s.quality}
              onChange={(v) => onChange({ quality: v })}
              options={['auto', 'low', 'high'].map((v) => ({ value: v, label: t(`taxi.settings.quality_${v}`) }))}
            />
            <Toggle label={t('taxi.settings.sound')} checked={!!s.sound} onChange={(v) => onChange({ sound: v })} t={t} />
            <Toggle label={t('taxi.settings.music')} checked={!!s.music} onChange={(v) => onChange({ music: v })} t={t} />
            <Toggle label={t('taxi.settings.vibrate')} checked={!!s.vibrate} onChange={(v) => onChange({ vibrate: v })} t={t} />
            <div className="set-block">
              <span className="set-label">{t('taxi.settings.language')}</span>
              <div className="segmented" role="group" aria-label={t('taxi.settings.language')}>
                {LANGS.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`seg-btn ${lang === code ? 'is-active' : ''}`}
                    aria-pressed={lang === code}
                    onClick={() => onLang(code)}
                  >
                    {LANG_NAMES[code]}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="set-card set-help">
            <h3>{t('taxi.settings.keyboard')}</h3>
            <p>{t('taxi.settings.keys')}</p>
            <p>{t('taxi.settings.gamepad')}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function LeaderboardScreen({ t, lang, board, todayKey, onBack }) {
  const dir = dirOf(lang);
  const [tab, setTab] = useState('all');
  const list = useMemo(() => {
    const filtered = tab === 'today' ? board.filter((e) => e.daily && e.day === todayKey) : board;
    return filtered.slice(0, 20);
  }, [board, tab, todayKey]);
  const bestAll = board.reduce((m, e) => Math.max(m, e.total), 0);
  const bestDaily = board.filter((e) => e.daily && e.day === todayKey).reduce((m, e) => Math.max(m, e.total), 0);

  return (
    <div className="screen screen-sheet" dir="ltr">
      <div className="sheet sheet-mid" dir={dir}>
        <header className="sheet-head">
          <div>
            <span className="sheet-kicker">{t('taxi.menu.showcase')}</span>
            <h2><IconTrophy size={24} /> {t('taxi.board.title')}</h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}>
            <IconArrowLeft size={18} className="icon-flip-rtl" /> {t('taxi.board.back')}
          </button>
        </header>

        <div className="board-bests">
          <div className="best-card">
            <span>{t('taxi.board.best')}</span>
            <strong>{formatNum(bestAll, lang)}</strong>
          </div>
          <div className="best-card is-gold">
            <span>{t('taxi.board.dailyBest')}</span>
            <strong>{formatNum(bestDaily, lang)}</strong>
          </div>
        </div>

        <div className="board-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === 'today'} className={`seg-btn ${tab === 'today' ? 'is-active' : ''}`} onClick={() => setTab('today')}>
            {t('taxi.board.today')}
          </button>
          <button type="button" role="tab" aria-selected={tab === 'all'} className={`seg-btn ${tab === 'all' ? 'is-active' : ''}`} onClick={() => setTab('all')}>
            {t('taxi.board.allTime')}
          </button>
        </div>

        <div className="sheet-scroll board-scroll">
          {list.length === 0 ? (
            <p className="board-empty">{t('taxi.board.empty')}</p>
          ) : (
            <ol className="board-list">
              {list.map((e, i) => (
                <li key={e.id || `${e.ts}-${i}`} className={`board-row ${i === 0 ? 'is-first' : ''}`} data-board-row>
                  <span className="board-rank">{formatNum(i + 1, lang)}</span>
                  <span className="board-who">{t('taxi.board.you')}</span>
                  <span className="board-day">{formatDate(e.ts || e.day, lang)}</span>
                  <strong className="board-score">{formatNum(e.total, lang)}</strong>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}

export function PauseScreen({ t, lang, onResume, onRestart, onGarage, onSettings, onMenu }) {
  const dir = dirOf(lang);
  return (
    <div className="screen screen-modal" dir="ltr">
      <div className="modal-card" dir={dir} role="dialog" aria-modal="true" aria-label={t('taxi.pause.title')}>
        <div className="modal-icon"><IconPause size={30} /></div>
        <h2>{t('taxi.pause.title')}</h2>
        <div className="modal-actions">
          <button type="button" className="btn btn-primary" data-pause="resume" onClick={onResume} autoFocus>
            <IconPlay size={20} /> {t('taxi.pause.resume')}
          </button>
          <button type="button" className="btn btn-dark" onClick={onRestart}>{t('taxi.pause.restart')}</button>
          <button type="button" className="btn btn-dark" onClick={onGarage}><IconGarage size={18} /> {t('taxi.pause.garage')}</button>
          <button type="button" className="btn btn-dark" onClick={onSettings}><IconSettings size={18} /> {t('taxi.pause.settings')}</button>
          <button type="button" className="btn btn-ghost" onClick={onMenu}>{t('taxi.pause.menu')}</button>
        </div>
      </div>
    </div>
  );
}

export function ShiftOverScreen({
  t, lang, summary, result, date, onNewShift, onGarage, onMenu,
}) {
  const dir = dirOf(lang);
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const share = async () => {
    const text = t('taxi.shiftOver.shareText', { total: formatNum(summary.total, lang) });
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({ text });
      } else if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setCopied(true);
    } catch {
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          setCopied(true);
        }
      } catch { setCopied(false); }
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2400);
  };

  const record = summary.daily ? result && result.dailyRecord : result && result.isRecord;
  const rows = [
    [t('taxi.shiftOver.deliveries'), formatNum(summary.deliveries, lang)],
    [t('taxi.shiftOver.fares'), formatNum(summary.fares, lang)],
    [t('taxi.shiftOver.tips'), formatNum(summary.tips, lang)],
    [t('taxi.shiftOver.maxCombo'), t('taxi.shiftOver.comboValue', { n: formatDec(summary.maxCombo, lang, 1) })],
    [t('taxi.shiftOver.damages'), formatNum(summary.damages, lang)],
  ];

  return (
    <div className="screen screen-modal screen-results" dir="ltr">
      <div className="modal-card results-card" dir={dir} role="dialog" aria-modal="true" aria-label={t('taxi.shiftOver.title')}>
        <div className="results-head">
          <div className="modal-icon is-gold"><IconFlagCheckered size={30} /></div>
          <div>
            <h2>{t('taxi.shiftOver.title')}</h2>
            {summary.daily ? <p className="results-daily">{t('taxi.shiftOver.daily', { date: formatDate(date, lang) })}</p> : null}
          </div>
          {record ? <span className="record-badge"><IconStar size={16} /> {t('taxi.shiftOver.newRecord')}</span> : null}
        </div>

        <div className="results-total">
          <span>{t('taxi.shiftOver.total')}</span>
          <strong data-result="total">{formatNum(summary.total, lang)}</strong>
          <span className="results-coins"><IconCoin size={18} /> {t('taxi.shiftOver.coins', { n: formatNum(summary.coins, lang) })}</span>
        </div>

        <dl className="results-rows">
          {rows.map(([label, value]) => (
            <div key={label} className="results-row">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="results-meta">
          {result ? (
            <>
              <span>{t('taxi.shiftOver.best', { best: formatNum(summary.daily ? result.dailyBest : result.best, lang) })}</span>
              <span>{t('taxi.shiftOver.rank', { rank: formatNum(summary.daily ? result.dailyRank : result.rank, lang) })}</span>
            </>
          ) : null}
        </div>

        <div className="results-actions">
          <button type="button" className="btn btn-primary" data-results="again" onClick={onNewShift}>
            <IconPlay size={20} /> {t('taxi.shiftOver.newShift')}
          </button>
          <button type="button" className="btn btn-gold" onClick={onGarage}>
            <IconGarage size={18} /> {t('taxi.shiftOver.garage')}
          </button>
          <button type="button" className="btn btn-dark" onClick={share}>
            <IconShare size={18} /> {copied ? t('taxi.shiftOver.copied') : t('taxi.shiftOver.share')}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onMenu}>{t('taxi.shiftOver.menu')}</button>
        </div>
      </div>
    </div>
  );
}
