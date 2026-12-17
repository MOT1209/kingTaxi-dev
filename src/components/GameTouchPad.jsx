// src/components/GameTouchPad.jsx — multi-touch phone controls: steering buttons / joystick / tilt chip
// and a 2×2 pedal cluster (brake, gas, drift, nitro). Every primary target is >= 70 px with >= 10 px gaps.
import { useCallback, useRef, useState } from 'react';
import { BADGE_CLEAR, TOUCH_GAP, TOUCH_MIN } from '../game/taxiUi.js';
import { clamp } from '../game/taxiControls.js';
import {
  IconArrowLeft, IconArrowRight, IconBrake, IconDrift, IconGas, IconNitro, IconTilt, IconWheel,
} from './TaxiIcons.jsx';

export { BADGE_CLEAR };

export function createPad() {
  return { left: false, right: false, gas: false, brake: false, drift: false, nitro: false, axisX: 0 };
}

export function resetPad(pad) {
  if (!pad) return pad;
  pad.left = false;
  pad.right = false;
  pad.gas = false;
  pad.brake = false;
  pad.drift = false;
  pad.nitro = false;
  pad.axisX = 0;
  return pad;
}

function PadButton({ pad, field, label, icon, className = '', onPress }) {
  const [on, setOn] = useState(false);
  const activePointer = useRef(null);

  const press = useCallback((e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    activePointer.current = e.pointerId;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* not supported */ }
    if (pad) pad[field] = true;
    setOn(true);
    if (onPress) onPress();
  }, [pad, field, onPress]);

  const release = useCallback((e) => {
    if (e && activePointer.current != null && e.pointerId !== activePointer.current) return;
    activePointer.current = null;
    if (pad) pad[field] = false;
    setOn(false);
    if (e && e.currentTarget && e.pointerId != null) {
      try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* already released */ }
    }
  }, [pad, field]);

  return (
    <button
      type="button"
      className={`tp-btn ${className} ${on ? 'is-on' : ''}`}
      data-tp={field}
      aria-label={label}
      title={label}
      onPointerDown={press}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span className="tp-btn-icon" aria-hidden="true">{icon}</span>
      <span className="tp-btn-label">{label}</span>
    </button>
  );
}

function Joystick({ pad, label }) {
  const baseRef = useRef(null);
  const knobRef = useRef(null);
  const pointer = useRef(null);
  const [active, setActive] = useState(false);

  const move = useCallback((e) => {
    const base = baseRef.current;
    if (!base || pointer.current !== e.pointerId) return;
    e.preventDefault();
    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.max(1, rect.width / 2 - 18);
    const dx = clamp((e.clientX - cx) / radius, -1, 1);
    const dy = clamp((e.clientY - cy) / radius, -1, 1);
    const len = Math.hypot(dx, dy);
    const nx = len > 1 ? dx / len : dx;
    const ny = len > 1 ? dy / len : dy;
    const knob = knobRef.current;
    if (knob) knob.style.transform = `translate(${nx * radius}px, ${ny * radius}px)`;
    if (pad) {
      const dead = 0.14;
      pad.axisX = Math.abs(nx) < dead ? 0 : clamp((nx - Math.sign(nx) * dead) / (1 - dead), -1, 1);
      // Pulling the stick down also brakes; pushing up adds throttle.
      if (ny > 0.55) { pad.brake = true; pad.gas = false; }
      else { pad.brake = false; pad.gas = ny < -0.35; }
    }
  }, [pad]);

  const start = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    pointer.current = e.pointerId;
    setActive(true);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    move(e);
  }, [move]);

  const end = useCallback((e) => {
    if (pointer.current == null || (e && e.pointerId !== pointer.current)) return;
    pointer.current = null;
    setActive(false);
    const knob = knobRef.current;
    if (knob) knob.style.transform = 'translate(0px, 0px)';
    if (pad) {
      pad.axisX = 0;
      pad.gas = false;
      pad.brake = false;
    }
  }, [pad]);

  return (
    <div
      ref={baseRef}
      className={`tp-joystick ${active ? 'is-active' : ''}`}
      data-tp="joystick"
      role="slider"
      aria-label={label}
      aria-valuemin={-1}
      aria-valuemax={1}
      aria-valuenow={0}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onLostPointerCapture={end}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span ref={knobRef} className="tp-joystick-knob" aria-hidden="true">
        <IconWheel />
      </span>
    </div>
  );
}

function TiltChip({ t, tiltStatus, onRequestTilt, onCalibrate }) {
  const granted = tiltStatus === 'granted';
  const denied = tiltStatus === 'denied';
  return (
    <div className={`tp-tilt ${granted ? 'is-granted' : ''} ${denied ? 'is-denied' : ''}`} data-tp="tilt">
      <div className="tp-tilt-status">
        <IconTilt />
        <span>{granted ? t('taxi.settings.tiltGranted') : denied ? t('taxi.settings.tiltDenied') : t('taxi.settings.tiltIOSHint')}</span>
      </div>
      <div className="tp-tilt-actions">
        <button type="button" className="tp-mini" onClick={onRequestTilt} disabled={granted}>
          {t('taxi.settings.tiltRequest')}
        </button>
        <button type="button" className="tp-mini" onClick={onCalibrate}>
          {t('taxi.settings.calibrate')}
        </button>
      </div>
    </div>
  );
}

export default function GameTouchPad({
  pad, control = 'buttons', autoGas = false, t, tiltStatus = 'idle', onRequestTilt, onCalibrate,
}) {
  const showSteer = control === 'buttons';
  return (
    <div
      className={`tp ${showSteer ? 'tp--buttons' : control === 'joystick' ? 'tp--joystick' : 'tp--tilt'}`}
      style={{ '--badge-clear': `${BADGE_CLEAR}px`, '--tp-gap': `${TOUCH_GAP}px`, '--tp-min': `${TOUCH_MIN}px` }}
      dir="ltr"
    >
      <div className="tp-left">
        {showSteer ? (
          <div className="tp-steer">
            <PadButton pad={pad} field="left" label={t('taxi.touch.left')} icon={<IconArrowLeft />} className="tp-btn--steer" />
            <PadButton pad={pad} field="right" label={t('taxi.touch.right')} icon={<IconArrowRight />} className="tp-btn--steer" />
          </div>
        ) : control === 'joystick' ? (
          <Joystick pad={pad} label={t('taxi.touch.left')} />
        ) : (
          <TiltChip t={t} tiltStatus={tiltStatus} onRequestTilt={onRequestTilt} onCalibrate={onCalibrate} />
        )}
      </div>

      <div className="tp-right">
        <div className="tp-pedals">
          <PadButton pad={pad} field="brake" label={t('taxi.touch.brakeReverse')} icon={<IconBrake />} className="tp-btn--brake" />
          <PadButton pad={pad} field="gas" label={t('taxi.touch.gas')} icon={<IconGas />} className="tp-btn--gas" />
          <PadButton pad={pad} field="drift" label={t('taxi.touch.drift')} icon={<IconDrift />} className="tp-btn--drift" />
          <PadButton pad={pad} field="nitro" label={t('taxi.touch.nitro')} icon={<IconNitro />} className="tp-btn--nitro" />
        </div>
        {autoGas ? <span className="tp-autogas">{t('taxi.settings.autoGas')}</span> : null}
      </div>
    </div>
  );
}
