import { useCallback, useEffect, useState } from "react";
/** A small thing the visitor should not have to say twice (a name, a filter). It stays on their own device. */
export function useKept(key: string, first: string): [string, (v: string) => void] {
  const [v, set] = useState(first);
  useEffect(() => { try { const s = localStorage.getItem(`mclub_${key}`); if (s) set(s); } catch {} }, [key]);
  return [v, useCallback((x: string) => { set(x); try { localStorage.setItem(`mclub_${key}`, x); } catch {} }, [key])];
}

/** Someone quick can type before the page has finished waking up: what they wrote is taken into account, not lost. */
export function useTyped(id: string, set: (v: string) => void) {
  useEffect(() => { const v = (document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null)?.value; if (v) set(v); }, [id, set]);
}
