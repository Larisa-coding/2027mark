import { useCallback, useEffect, useState } from 'react';
import { HOUSE_IDS, type HouseId, type ProgressState } from '../types';

const STORAGE_KEY = 'mark-new-year-mission-v1';

const defaultState = (): ProgressState => ({
  started: false,
  completed: {
    minecraft: false,
    hockey: false,
    school: false,
    secret: false,
  },
});

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const readState = (): ProgressState => {
  const fallback = defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return fallback;
    const completed = isRecord(parsed.completed) ? parsed.completed : {};
    return {
      started: parsed.started === true,
      completed: {
        minecraft: completed.minecraft === true,
        hockey: completed.hockey === true,
        school: completed.school === true,
        secret: completed.secret === true,
      },
    };
  } catch {
    return fallback;
  }
};

const writeState = (state: ProgressState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage can be unavailable */
  }
};

export const useGameProgress = () => {
  const [state, setState] = useState<ProgressState>(defaultState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(readState());
    setReady(true);
  }, []);

  const update = useCallback((recipe: (prev: ProgressState) => ProgressState) => {
    setState((prev) => {
      const next = recipe(prev);
      writeState(next);
      return next;
    });
  }, []);

  const markStarted = useCallback(() => {
    update((prev) => ({ ...prev, started: true }));
  }, [update]);

  const markCompleted = useCallback(
    (id: HouseId) => {
      update((prev) => ({
        ...prev,
        completed: { ...prev.completed, [id]: true },
      }));
    },
    [update],
  );

  const completedCount = HOUSE_IDS.filter((id) => state.completed[id]).length;
  const secretUnlocked = state.completed.minecraft && state.completed.hockey && state.completed.school;

  return {
    ready,
    started: state.started,
    completed: state.completed,
    completedCount,
    secretUnlocked,
    markStarted,
    markCompleted,
  };
};
