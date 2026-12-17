// src/game/taxiUi.js — layout/performance constants and device helpers for the UI layer.

export const BADGE_CLEAR = 62; // px kept clear below the top edge / notch (build manual p.12)
export const TOUCH_MIN = 70; // minimum primary touch target in px
export const TOUCH_GAP = 10; // minimum gap between primary touch targets in px
export const PHONE_TRAFFIC = 12;
export const DESKTOP_TRAFFIC = 25;
export const MAP_PHONE = 84; // px (manual: minimap <= 90 px on phones)
export const MAP_DESKTOP = 150;
export const TILT_RANGE = 25; // degrees mapped to full steering

export function trafficCount(quality = 'auto', coarse = false) {
  if (quality === 'low') return PHONE_TRAFFIC;
  if (quality === 'high') return DESKTOP_TRAFFIC;
  return coarse ? PHONE_TRAFFIC : DESKTOP_TRAFFIC;
}

export function mapSize(coarse = false) {
  return coarse ? MAP_PHONE : MAP_DESKTOP;
}

export function isCoarsePointer() {
  try {
    if (typeof matchMedia !== 'function') return false;
    return matchMedia('(pointer: coarse)').matches;
  } catch {
    return false;
  }
}

export function isTouchDevice(force = false) {
  if (force) return true;
  if (typeof navigator === 'undefined') return false;
  return (navigator.maxTouchPoints || 0) > 0 || isCoarsePointer();
}

export function isPortraitViewport() {
  if (typeof window === 'undefined') return false;
  return window.innerHeight > window.innerWidth;
}

export function isSmallViewport() {
  if (typeof window === 'undefined') return false;
  return Math.min(window.innerWidth, window.innerHeight) < 540;
}

export function screenQuality(quality, coarse) {
  if (quality === 'low') return 'low';
  if (quality === 'high') return 'high';
  return coarse ? 'low' : 'high';
}
