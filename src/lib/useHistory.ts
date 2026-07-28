"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Hist<T> = { past: T[]; present: T; future: T[] };

/**
 * Undo/redo state container.
 *
 * `update(fn)` records a history entry. `update(fn, true)` is transient — used
 * during drags so a whole gesture collapses into a single undo step; the entry
 * is recorded when `commit()` runs at gesture end.
 */
export function useHistory<T>(initial: T) {
  const [hist, setHist] = useState<Hist<T>>({
    past: [],
    present: initial,
    future: [],
  });
  const presentRef = useRef(initial);
  const pendingRef = useRef<T | null>(null);

  useEffect(() => {
    presentRef.current = hist.present;
  }, [hist.present]);

  const update = useCallback((fn: (prev: T) => T, transient = false) => {
    const prev = presentRef.current;
    const next = fn(prev);
    if (next === prev) return;
    presentRef.current = next;
    if (transient) {
      if (pendingRef.current === null) pendingRef.current = prev;
      setHist((h) => ({ ...h, present: next }));
    } else {
      const base = pendingRef.current ?? prev;
      pendingRef.current = null;
      setHist((h) => ({ past: [...h.past, base], present: next, future: [] }));
    }
  }, []);

  const commit = useCallback(() => {
    const base = pendingRef.current;
    if (base === null) return;
    pendingRef.current = null;
    setHist((h) => ({ past: [...h.past, base], present: h.present, future: [] }));
  }, []);

  const undo = useCallback(() => {
    commit();
    setHist((h) => {
      if (h.past.length === 0) return h;
      const prev = h.past[h.past.length - 1];
      return {
        past: h.past.slice(0, -1),
        present: prev,
        future: [...h.future, h.present],
      };
    });
  }, [commit]);

  const redo = useCallback(() => {
    setHist((h) => {
      if (h.future.length === 0) return h;
      const next = h.future[h.future.length - 1];
      return {
        past: [...h.past, h.present],
        present: next,
        future: h.future.slice(0, -1),
      };
    });
  }, []);

  /** Replace state without recording history (e.g. restoring a saved draft). */
  const reset = useCallback((value: T) => {
    pendingRef.current = null;
    presentRef.current = value;
    setHist({ past: [], present: value, future: [] });
  }, []);

  return {
    state: hist.present,
    update,
    commit,
    undo,
    redo,
    reset,
    canUndo: hist.past.length > 0,
    canRedo: hist.future.length > 0,
  };
}
