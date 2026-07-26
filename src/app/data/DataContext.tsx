import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { buildDataset, type Dataset } from './build';
import type { RawDataset } from './schema';

/**
 * The dataset is ~630 KB of JSON. Inlining it into the JS bundle would block
 * first paint on parsing all of it, so it is served as a static asset and
 * fetched in parallel with the app shell.
 */

type State =
  | { status: 'loading' }
  | { status: 'ready'; data: Dataset }
  | { status: 'error'; message: string; retry: () => void };

const DataContext = createContext<State | undefined>(undefined);

/** Exposed so the smoke test can inject a prebuilt dataset without a network. */
export const __ctx = DataContext;

/**
 * Resolves relative to the deployed base path, so the app works when served
 * from a subpath. Guarded because import.meta.env only exists under Vite —
 * the smoke test imports this module in plain Node.
 */
const BASE =
  typeof import.meta !== 'undefined' && (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL
    ? (import.meta as unknown as { env: { BASE_URL: string } }).env.BASE_URL
    : '/';
const DATA_URL = `${BASE}data/linkedin.json`;

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });

    fetch(DATA_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
        return r.json() as Promise<RawDataset>;
      })
      .then((raw) => {
        if (cancelled) return;
        if (!raw?.alumni?.length) throw new Error('dataset is empty');
        setState({ status: 'ready', data: buildDataset(raw) });
      })
      .catch((e: unknown) => {
        if (cancelled) return;
        setState({
          status: 'error',
          message: e instanceof Error ? e.message : 'Unknown error',
          retry: () => setAttempt((n) => n + 1),
        });
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return <DataContext.Provider value={state}>{children}</DataContext.Provider>;
};

/** Raw state — use this only where loading/error need handling (the shell). */
export const useDataState = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useDataState must be used within DataProvider');
  return ctx;
};

/**
 * Dataset accessor for components that only ever render once data is ready.
 * The shell guarantees this, so throwing here surfaces a genuine bug rather
 * than silently rendering an empty dashboard.
 */
export const useData = (): Dataset => {
  const ctx = useDataState();
  if (ctx.status !== 'ready') {
    throw new Error('useData called before the dataset was ready');
  }
  return ctx.data;
};

export const useMemoData = <T,>(fn: (d: Dataset) => T, deps: unknown[] = []): T => {
  const d = useData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => fn(d), [d, ...deps]);
};
