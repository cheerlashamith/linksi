import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/* --------------------------------------------------------------- storage */

/** State mirrored into localStorage, so user actions survive a reload. */
export function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof localStorage === 'undefined') return initial;
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? initial : (JSON.parse(raw) as T);
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* quota or private mode — non-fatal */
    }
  }, [key, value]);

  return [value, setValue] as const;
}

/** A persisted Set with a toggle helper — used for tracked/saved items. */
export function usePersistentSet(key: string) {
  const [ids, setIds] = usePersistentState<string[]>(key, []);
  const set = useMemo(() => new Set(ids), [ids]);

  /**
   * Returns whether the id is present *after* the toggle. Callers need this to
   * show the right message — reading `has()` straight after calling `toggle()`
   * would see the pre-update state and report the opposite.
   */
  const toggle = useCallback(
    (id: string) => {
      const nowOn = !set.has(id);
      setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
      return nowOn;
    },
    [set, setIds]
  );

  const clear = useCallback(() => setIds([]), [setIds]);
  return { set, has: (id: string) => set.has(id), toggle, clear, size: set.size };
}

/* ----------------------------------------------------------------- input */

/**
 * Debounced mirror of a fast-changing value. Filtering 1,563 records on every
 * keystroke makes typing stutter; the input stays instant while the expensive
 * list re-renders at most every `delay` ms.
 */
export function useDebounced<T>(value: T, delay = 180) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

/* ----------------------------------------------------------------- modal */

/**
 * Escape-to-close, background scroll lock, and focus restoration.
 * Without this a modal traps the user on touch devices and the page behind it
 * scrolls under the overlay.
 */
export function useModal(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement | null>(null);
  const restoreTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreTo.current = document.activeElement as HTMLElement;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !ref.current) return;
      const focusables = ref.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey, true);

    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;

    // move focus into the dialog
    const t = setTimeout(() => {
      const target = ref.current?.querySelector<HTMLElement>(
        'button, a[href], input, [tabindex]:not([tabindex="-1"])'
      );
      target?.focus();
    }, 20);

    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      clearTimeout(t);
      restoreTo.current?.focus?.();
    };
  }, [open, onClose]);

  return ref;
}

/* --------------------------------------------------------------- routing */

export interface Route {
  role: string;
  tab: string;
}

const parseHash = (): Partial<Route> => {
  if (typeof window === 'undefined') return {};
  const h = window.location.hash.replace(/^#\/?/, '');
  if (!h) return {};
  const [role, tab] = h.split('/');
  return { role: role || undefined, tab: tab || undefined };
};

/**
 * Hash routing. Without it, refreshing or hitting Back drops the user to the
 * default tab and no view in the app is linkable.
 */
export function useHashRoute() {
  const [route, setRoute] = useState<Partial<Route>>(parseHash);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((role: string, tab: string, replace = false) => {
    const next = `#/${role}/${tab}`;
    if (window.location.hash === next) return;
    if (replace) window.history.replaceState(null, '', next);
    else window.history.pushState(null, '', next);
    setRoute({ role, tab });
  }, []);

  return { route, navigate };
}

/* ------------------------------------------------------------ pagination */

/** "Load more" windowing so long lists don't mount thousands of nodes at once. */
export function usePaged<T>(items: T[], step = 24) {
  const [count, setCount] = useState(step);
  useEffect(() => {
    setCount(step);
  }, [items, step]);
  return {
    visible: items.slice(0, count),
    hasMore: count < items.length,
    remaining: items.length - count,
    more: () => setCount((c) => c + step),
    total: items.length,
  };
}

/* --------------------------------------------------------------- counter */

/** Counts up to `value` once, respecting reduced-motion. */
export function useCountUp(value: number, duration = 700) {
  const [n, setN] = useState(value);
  const prev = useRef(value);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || prev.current === value) {
      setN(value);
      prev.current = value;
      return;
    }
    const from = prev.current;
    prev.current = value;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(from + (value - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return n;
}
