import { useCallback, useMemo, useSyncExternalStore } from "react";

const CHANGE_EVENT = "stored-list-change";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function parseList<T>(raw: string | null): T[] {
  try {
    const value = JSON.parse(raw ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

/** Lista guardada en localStorage y sincronizada entre componentes y pestañas. */
export function useStoredList<T>(key: string) {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key),
    () => null
  );
  const list = useMemo(() => parseList<T>(raw), [raw]);

  const update = useCallback(
    (change: (prev: T[]) => T[]) => {
      const next = change(parseList<T>(localStorage.getItem(key)));
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    },
    [key]
  );

  return [list, update] as const;
}
