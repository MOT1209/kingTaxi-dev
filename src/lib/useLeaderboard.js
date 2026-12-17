// src/lib/useLeaderboard.js — re-reads the leaderboard whenever a score is written.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BOARD_KEY, loadBoard } from './save.js';

export function useLeaderboard(game = 'taxi') {
  const [version, setVersion] = useState(0);
  const refresh = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onCustom = (e) => {
      if (!e || !e.detail || e.detail.key === BOARD_KEY) refresh();
    };
    const onStorage = (e) => {
      if (!e || !e.key || e.key === BOARD_KEY) refresh();
    };
    window.addEventListener('king:storage', onCustom);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('king:storage', onCustom);
      window.removeEventListener('storage', onStorage);
    };
  }, [refresh]);

  // `version` is intentionally part of the dependency list: it is the cache-buster.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const board = useMemo(() => loadBoard(game), [game, version]);
  return { board, refresh, version };
}
