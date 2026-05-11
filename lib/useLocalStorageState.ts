"use client";

import { useEffect, useRef, useState } from "react";

/**
 * useLocalStorageState — versão segura SSR.
 * - Inicia com defaultValue (server e client batem na primeira render)
 * - Hidrata o valor real do localStorage no useEffect
 * - Persiste mudanças automaticamente
 */
export function useLocalStorageState<T>(
  key: string,
  defaultValue: T
): [T, (v: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(defaultValue);
  const hydrated = useRef(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hidrata
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored !== null) {
        setValue(JSON.parse(stored) as T);
      }
    } catch {
      // ignore
    }
    hydrated.current = true;
    setIsHydrated(true);
  }, [key]);

  // Persiste
  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore
    }
  }, [key, value]);

  return [value, setValue, isHydrated];
}
