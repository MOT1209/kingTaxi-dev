// src/game/taxiControls.js — pure input helpers shared by keyboard, gamepad and phone.
// Kept free of DOM/three.js so tests/taxi.test.js can exercise them in Node.

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

// Tilt steering: gamma -25° .. +25° maps to -1 .. +1 (right = positive).
// `zero` is the calibration angle captured when the shift starts.
export function steerFromGamma(gamma, zero = 0, sens = 1, range = 25) {
  if (!Number.isFinite(gamma)) return 0;
  const s = Number.isFinite(sens) ? sens : 1;
  return clamp(((gamma - zero) / range) * s, -1, 1);
}

// Digital keyboard steering is smoothed in the caller (input.steer += (target - input.steer) * 0.25).
export function smoothSteer(prev, target, rate = 0.25) {
  const p = Number.isFinite(prev) ? prev : 0;
  const t = Number.isFinite(target) ? target : 0;
  return p + (t - p) * rate;
}

export function readKeyboardKeys(has) {
  return {
    gas: has('KeyW') || has('ArrowUp') ? 1 : 0,
    brake: has('KeyS') || has('ArrowDown') ? 1 : 0,
    steer: (has('KeyD') || has('ArrowRight') ? 1 : 0) - (has('KeyA') || has('ArrowLeft') ? 1 : 0),
    handbrake: has('Space'),
    nitro: has('ShiftLeft') || has('ShiftRight'),
  };
}

// Standard gamepad: RT gas (button 7), LT brake (button 6), left stick X steer,
// A handbrake (button 0), B nitro (button 1).
export function gamepadInput(pad) {
  const empty = { gas: 0, brake: 0, steer: 0, handbrake: false, nitro: false, connected: false };
  if (!pad) return empty;
  const buttons = pad.buttons || [];
  const value = (i) => {
    const b = buttons[i];
    if (!b) return 0;
    if (typeof b.value === 'number' && b.value > 0) return b.value;
    return b.pressed ? 1 : 0;
  };
  const axes = pad.axes || [];
  return {
    gas: clamp(value(7), 0, 1),
    brake: clamp(value(6), 0, 1),
    steer: clamp(Number.isFinite(axes[0]) ? axes[0] : 0, -1, 1),
    handbrake: value(0) > 0.5,
    nitro: value(1) > 0.5,
    connected: true,
  };
}

export function nextCamera(mode) {
  if (mode === 'chase') return 'top';
  if (mode === 'top') return 'hood';
  return 'chase';
}
