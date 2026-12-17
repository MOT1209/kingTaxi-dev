// src/lib/save.js — localStorage persistence for the King Taxi garage save and the leaderboard.
// Everything falls back to an in-memory map so private mode, blocked storage and Node tests keep working.
import { mergeSave, defaultSave, dailyKey } from '../game/taxiLogic.js';

export const SAVE_KEY = 'king:taxi:save';
export const BOARD_KEY = 'king:leaderboard';
export const BOARD_LIMIT = 50;

const memory = new Map();

function notify(key) {
  if (typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') return;
  try {
    window.dispatchEvent(new CustomEvent('king:storage', { detail: { key } }));
  } catch { /* older browsers without CustomEvent constructor */ }
}

export function readStore(key, fallback = null) {
  if (memory.has(key)) return memory.get(key);
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(key);
      if (raw != null) {
        memory.set(key, raw);
        return raw;
      }
    }
  } catch { /* storage blocked */ }
  return fallback;
}

export function writeStore(key, raw) {
  memory.set(key, raw);
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, raw);
  } catch { /* quota / private mode: memory copy still works */ }
  notify(key);
}

export function removeStore(key) {
  memory.delete(key);
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
  } catch { /* ignore */ }
  notify(key);
}

// Test hook: forget every in-memory value (localStorage is untouched).
export function resetMemoryStore() {
  memory.clear();
}

export function loadSave() {
  const raw = readStore(SAVE_KEY);
  if (!raw) return defaultSave();
  try {
    return mergeSave(JSON.parse(raw));
  } catch {
    return defaultSave();
  }
}

export function persistSave(save) {
  const clean = mergeSave(save);
  writeStore(SAVE_KEY, JSON.stringify(clean));
  return clean;
}

export function updateSave(fn) {
  const next = fn(loadSave());
  return persistSave(next || loadSave());
}

export function addCoins(save, amount) {
  const n = Math.max(0, Math.floor(Number(amount) || 0));
  return { ...save, coins: Math.max(0, (save.coins || 0) + n) };
}

export function recordBest(save, total) {
  const t = Math.max(0, Math.floor(Number(total) || 0));
  return { ...save, best: Math.max(save.best || 0, t) };
}

// ---------------------------------------------------------------------------
// Leaderboard
// ---------------------------------------------------------------------------
function readBoards() {
  const raw = readStore(BOARD_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function cleanList(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((e) => e && Number.isFinite(+e.total) && +e.total >= 0)
    .map((e) => ({
      id: String(e.id || ''),
      total: Math.max(0, Math.floor(+e.total)),
      day: typeof e.day === 'string' ? e.day : '',
      daily: !!e.daily,
      ts: Number.isFinite(+e.ts) ? +e.ts : 0,
      name: typeof e.name === 'string' ? e.name : '',
    }))
    .sort((a, b) => b.total - a.total || a.ts - b.ts)
    .slice(0, BOARD_LIMIT);
}

export function loadBoard(game = 'taxi') {
  const boards = readBoards();
  return cleanList(boards[game]);
}

function writeBoard(game, list) {
  const boards = readBoards();
  boards[game] = cleanList(list);
  writeStore(BOARD_KEY, JSON.stringify(boards));
}

let scoreCounter = 0;

function scoreId(ts) {
  scoreCounter = (scoreCounter + 1) % 1296;
  return `${ts.toString(36)}-${scoreCounter.toString(36)}`;
}

// Add one finished shift to the leaderboard.
// Returns { entry, rank, best, prevBest, isRecord, dailyBest, dailyRank, board }.
export function submitScore(game, total, opts = {}) {
  const date = opts.date instanceof Date ? opts.date : (opts.date ? new Date(opts.date) : new Date());
  const ts = Number.isFinite(date.getTime()) ? date.getTime() : Date.now();
  const day = opts.day || dailyKey(date);
  const daily = !!opts.daily;
  const value = Math.max(0, Math.floor(Number(total) || 0));
  const before = loadBoard(game);
  const prevBest = before.reduce((m, e) => Math.max(m, e.total), 0);
  const prevDaily = before.filter((e) => e.daily && e.day === day).reduce((m, e) => Math.max(m, e.total), 0);
  const entry = {
    id: scoreId(ts),
    total: value,
    day,
    daily,
    ts,
    name: typeof opts.name === 'string' ? opts.name : '',
  };
  const board = cleanList([...before, entry]);
  writeBoard(game, board);
  const rank = board.findIndex((e) => e.id === entry.id) + 1;
  const dailyList = board.filter((e) => e.daily && e.day === day);
  const dailyRank = daily ? dailyList.findIndex((e) => e.id === entry.id) + 1 : 0;
  const dailyBest = dailyList.reduce((m, e) => Math.max(m, e.total), 0);
  return {
    entry,
    rank,
    best: Math.max(prevBest, value),
    prevBest,
    isRecord: value > prevBest && value > 0,
    dailyBest,
    dailyRank,
    dailyRecord: daily && value > prevDaily && value > 0,
    board,
  };
}

export function clearBoard(game = 'taxi') {
  const boards = readBoards();
  delete boards[game];
  writeStore(BOARD_KEY, JSON.stringify(boards));
}
